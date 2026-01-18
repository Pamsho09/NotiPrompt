import { NextResponse } from "next/server";
import { notionBlocksToPlainText, type NotionChildrenResponse } from "@/src/util/notion";

const NOTION_TOKEN = process.env.NOTION_TOKEN;
const NOTION_VERSION = "2022-06-28";

function ensureEnv(value: string | undefined, name: string): string {
  if (!value) {
    throw new Error(`${name} is missing`);
  }
  return value;
}

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const pageId = url.searchParams.get("pageId")?.trim();
    
    if (!pageId) {
      return NextResponse.json(
        { error: "Missing pageId query parameter" },
        { status: 400 }
      );
    }

    const notionToken = ensureEnv(NOTION_TOKEN, "NOTION_TOKEN");
    
    // Fetch blocks/children from Notion
    const notionRes = await fetch(
      `https://api.notion.com/v1/blocks/${pageId}/children?page_size=100`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${notionToken}`,
          "Notion-Version": NOTION_VERSION,
        },
      }
    );

    if (!notionRes.ok) {
      const errText = await notionRes.text();
      console.error("[Notion Blocks] Notion API error:", errText);
      return NextResponse.json(
        { error: "Notion API request failed", detail: errText },
        { status: notionRes.status }
      );
    }

    const data = (await notionRes.json()) as NotionChildrenResponse;

    // Convert Notion blocks to plain text
    const preserveMarks = url.searchParams.get("preserveMarks") === "true";
    const trimExtraBlankLines = url.searchParams.get("trimExtraBlankLines") !== "false";
    
    const plainText = notionBlocksToPlainText(data, {
      preserveMarks,
      trimExtraBlankLines,
    });

    return NextResponse.json({
      content: plainText,
      has_more: data.has_more,
      next_cursor: data.next_cursor,
    });
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : String(e);
    const stack = e instanceof Error ? e.stack : undefined;
    console.error("[Notion Blocks] Error:", msg);
    if (stack) console.error("[Notion Blocks] Stack trace:", stack);
    return NextResponse.json(
      { error: "Server error", detail: msg },
      { status: 500 }
    );
  }
}
