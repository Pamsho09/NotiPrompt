export type Item = {
  id: string;
  title: string;
  content: string;
  raw: { tags: string[]; status: string | null; type: string | null; date: string | null };
};
