import { NextResponse } from "next/server";

const NOTION_TOKEN = process.env.NOTION_TOKEN;
const NOTION_VERSION = "2022-06-28";

// Database property names (override if your DB uses different names)
const TITLE_PROP = "Title";
const CONTENT_PROP = "Content";
const TAGS_PROP = "Tags";
const STATUS_PROP = "Status";
const TYPE_PROP = "Type";
const READY_PROP = "Ready";
const DATE_PROP = "Publish Date";

const DEBUG = process.env.DEBUG_NOTION === "1";
const debug = (...args: unknown[]) => {
  if (DEBUG) console.log(...args);
};

type PropertyFilter =
  | { property: string; title: { contains: string } }
  | { property: string; rich_text: { contains: string } }
  | { property: string; multi_select: { contains: string } }
  | { property: string; select: { equals: string } }
  | { property: string; status: { equals: string } }
  | { property: string; checkbox: { equals: boolean } };

type NotionFilter = PropertyFilter | { and: NotionFilter[] } | { or: NotionFilter[] };

type PageResult = {
  id: string;
  title: string;
  content: string;
  raw: {
    tags: string[];
    status: string | null;
    type: string | null;
    date: string | null;
  };
};

function ensureEnv(value: string | undefined, name: string) {
  if (!value) {
    throw new Error(`${name} is missing`);
  }
  return value;
}

function buildFilters(params: URLSearchParams): NotionFilter | undefined {
  const and: NotionFilter[] = [];

  const q = params.get("q")?.trim();
  const tag = params.get("tag")?.trim();
  const status = params.get("status")?.trim();
  const type = params.get("type")?.trim();
  const onlyReady = params.get("ready") === "1";

  if (q) {
    and.push({
      or: [
        { property: TITLE_PROP, title: { contains: q } },
        { property: CONTENT_PROP, rich_text: { contains: q } },
      ],
    });
  }

  if (tag) {
    and.push({ property: TAGS_PROP, multi_select: { contains: tag } });
  }

  if (status) {
    and.push({ property: STATUS_PROP, status: { equals: status } });
  }

  if (type) {
    and.push({ property: TYPE_PROP, select: { equals: type } });
  }

  if (onlyReady) {
    and.push({ property: READY_PROP, checkbox: { equals: true } });
  }

  return and.length ? { and } : undefined;
}

type NotionTextProperty =
  | { type: "title"; title: { plain_text: string }[] }
  | { type: "rich_text"; rich_text: { plain_text: string }[] };

function plainTextFromProperty(prop: NotionTextProperty | undefined): string {
  if (!prop) return "";
  if (prop.type === "title") return (prop.title || []).map((t) => t.plain_text).join("");
  if (prop.type === "rich_text") return (prop.rich_text || []).map((t) => t.plain_text).join("");
  return "";
}

function resolveTitleProperty(props: Record<string, unknown>): NotionTextProperty | undefined {

  return (props[TITLE_PROP] as NotionTextProperty | undefined)
    ?? (props["Name"] as NotionTextProperty | undefined)
    ?? (props["Post"] as NotionTextProperty | undefined);
}

function mapPage(page: { id: string; properties?: Record<string, unknown> }): PageResult {
  const props = page.properties || {};
  const tagsProp = props[TAGS_PROP] as { multi_select?: { name: string }[] } | undefined;
  const statusProp = props[STATUS_PROP] as { status?: { name: string }; select?: { name: string } } | undefined;
  const typeProp = props[TYPE_PROP] as { select?: { name: string } } | undefined;
  const dateProp = props[DATE_PROP] as { date?: { start: string | null } } | undefined;
  return {
    id: page.id,
    title: plainTextFromProperty(resolveTitleProperty(props)),
    content: plainTextFromProperty(props[CONTENT_PROP] as NotionTextProperty | undefined),
    raw: {
      tags: tagsProp?.multi_select?.map((x) => x.name) ?? [],
      status: statusProp?.status?.name ?? statusProp?.select?.name ?? null,
      type: typeProp?.select?.name ?? null,
      date: dateProp?.date?.start ?? null,
    },
  };
}

type NotionQueryBody = {
  page_size: number;
  sorts: { property: string; direction: "ascending" | "descending" }[];
  filter?: NotionFilter;
  start_cursor?: string;
};

function buildQueryBody(params: URLSearchParams, filter: NotionFilter | undefined): NotionQueryBody {
  const pageSizeParam = params.get("pageSize");
  const startCursor = params.get("start_cursor");
  const page_size = pageSizeParam ? Math.max(1, Math.min(100, Number(pageSizeParam))) : 50;
  const body: NotionQueryBody = {
    page_size,
    sorts: [{ property: DATE_PROP, direction: "ascending" }],
  };
  if (filter) body.filter = filter;
  if (startCursor) body.start_cursor = startCursor;
  return body;
}

export async function GET(req: Request) {
  try {
    debug("[Notion Query] Request received");
    const url = new URL(req.url);
    debug("[Notion Query] URL:", url.toString());
    debug("[Notion Query] Search params:", Object.fromEntries(url.searchParams));

    const notionToken = ensureEnv(NOTION_TOKEN, "NOTION_TOKEN");
    const databaseId = ensureEnv(url.searchParams.get("databaseId") || process.env.NOTION_DATABASE_ID, "NOTION_DATABASE_ID / databaseId");
    debug("[Notion Query] Database ID:", databaseId);

    const filter = buildFilters(url.searchParams);
    debug("[Notion Query] Built filters:", JSON.stringify(filter, null, 2));

    const body = buildQueryBody(url.searchParams, filter);
    debug("[Notion Query] Request body:", JSON.stringify(body, null, 2));

    debug("[Notion Query] Calling Notion API...");
    const notionRes = await fetch(`https://api.notion.com/v1/databases/${databaseId}/query`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${notionToken}`,
        "Notion-Version": NOTION_VERSION,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    debug("[Notion Query] Notion API response status:", notionRes.status);
    if (!notionRes.ok) {
      const errText = await notionRes.text();
      console.error("[Notion Query] Notion API error:", errText);
      return NextResponse.json({ error: "Notion query failed", detail: errText }, { status: 500 });
    }

    const data = await notionRes.json();
    debug("[Notion Query] Notion API returned", data.results?.length || 0, "results");

    const items = (data.results || []).map(mapPage);
    debug("[Notion Query] Returning", items.length, "items");
    return NextResponse.json({ items, next_cursor: data.next_cursor ?? null, has_more: !!data.has_more });
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : String(e);
    const stack = e instanceof Error ? e.stack : undefined;
    console.error("[Notion Query] Error:", msg);
    if (stack) console.error("[Notion Query] Stack trace:", stack);
    return NextResponse.json({ error: "Server error", detail: msg }, { status: 500 });
  }
}
