"use client";

import { useState, useCallback } from "react";
import { Item } from "../types/item";

type UseBlockContentReturn = {
  fetchingContent: boolean;
  fetchBlockContent: (item: Item, onUpdate: (item: Item) => void) => Promise<void>;
};

export function useBlockContent(): UseBlockContentReturn {
  const [fetchingContent, setFetchingContent] = useState(false);

  const fetchBlockContent = useCallback(async (item: Item, onUpdate: (item: Item) => void) => {
    setFetchingContent(true);
    try {
      const res = await fetch(`/api/notion/blocks?pageId=${item.id}`);
      const data = await res.json();
      if (res.ok && data.content) {
        onUpdate({ ...item, content: data.content });
      }
    } catch (err) {
      console.error("Failed to fetch block content", err);
    } finally {
      setFetchingContent(false);
    }
  }, []);

  return { fetchingContent, fetchBlockContent };
}
