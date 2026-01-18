export type NotionRichText = {
  plain_text: string;
  annotations?: {
    bold?: boolean;
    italic?: boolean;
    code?: boolean;
    strikethrough?: boolean;
    underline?: boolean;
  };
};

export type NotionBlock = {
  type: string;
  has_children: boolean;
  [key: string]: unknown;
} & Record<string, unknown>;

export type NotionChildrenResponse = {
  results: NotionBlock[];
  has_more: boolean;
  next_cursor: string | null;
};

function richTextToString(rich: NotionRichText[] = [], preserveMarks = false): string {
  if (!preserveMarks) return rich.map((r) => r.plain_text).join("");

  return rich
    .map((r) => {
      const t = r.plain_text ?? "";
      const a = r.annotations ?? {};

      let out = t;
      if (a.code) out = `\`${out}\``;

      if (a.bold) out = `**${out}**`;
      if (a.italic) out = `*${out}*`;

      if (a.strikethrough) out = `~~${out}~~`;
      if (a.underline) out = `__${out}__`;

      return out;
    })
    .join("");
}

export function notionBlocksToPlainText(
  data: NotionChildrenResponse,
  options?: { preserveMarks?: boolean; trimExtraBlankLines?: boolean }
): string {
  const preserveMarks = options?.preserveMarks ?? false;
  const trimExtraBlankLines = options?.trimExtraBlankLines ?? true;

  let orderedNumber = 0;
  let inNumberedList = false;

  const lines: string[] = [];

  for (const block of data.results ?? []) {
    const t = block.type;

    const closeNumberedIfNeeded = () => {
      if (inNumberedList) {
        inNumberedList = false;
        orderedNumber = 0;
        lines.push("");
      }
    };

    if (t === "heading_1" || t === "heading_2" || t === "heading_3") {
      closeNumberedIfNeeded();
      const rt: NotionRichText[] = (block[t] as { rich_text?: NotionRichText[] })?.rich_text ?? [];
      const text = richTextToString(rt, preserveMarks).trim();
      if (text) {
        lines.push(text);
        lines.push(""); // espacio debajo del heading
      }
      continue;
    }

    if (t === "paragraph") {
      closeNumberedIfNeeded();
      const rt: NotionRichText[] = (block.paragraph as { rich_text?: NotionRichText[] })?.rich_text ?? [];
      const text = richTextToString(rt, preserveMarks).trim();

      if (text) lines.push(text);
      else lines.push("");
      continue;
    }

    if (t === "bulleted_list_item") {
      closeNumberedIfNeeded();
      const rt: NotionRichText[] = (block.bulleted_list_item as { rich_text?: NotionRichText[] })?.rich_text ?? [];
      const text = richTextToString(rt, preserveMarks).trim();
      if (text) lines.push(`• ${text}`);
      continue;
    }

    if (t === "numbered_list_item") {
      if (!inNumberedList) {
        inNumberedList = true;
        orderedNumber = 0;
      }
      orderedNumber += 1;

      const rt: NotionRichText[] = (block.numbered_list_item as { rich_text?: NotionRichText[] })?.rich_text ?? [];
      const text = richTextToString(rt, preserveMarks).trim();
      if (text) lines.push(`${orderedNumber}. ${text}`);
      continue;
    }

    if (t === "divider") {
      closeNumberedIfNeeded();
      lines.push("— — —");
      lines.push("");
      continue;
    }

    closeNumberedIfNeeded();
    const maybe = (block[t] as { rich_text?: NotionRichText[] })?.rich_text;
    if (Array.isArray(maybe) && maybe.length) {
      const text = richTextToString(maybe, preserveMarks).trim();
      if (text) lines.push(text);
    }
  }

  let out = lines.join("\n");

  if (trimExtraBlankLines) {
    out = out.replace(/\n{3,}/g, "\n\n").trim() + "\n";
  }

  return out;
}
