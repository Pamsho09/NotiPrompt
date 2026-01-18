"use client";

import { useEffect, useState } from "react";
import { Item } from "../types/item";

type UseItemsQueryParams = {
  q: string;
  tag: string;
  status: string;
  type: string;
  ready: boolean;
};

type UseItemsQueryReturn = {
  items: Item[];
  loading: boolean;
  selected: Item | null;
  setSelected: (item: Item | null) => void;
};

export function useItemsQuery(params: UseItemsQueryParams): UseItemsQueryReturn {
  const [items, setItems] = useState<Item[]>([]);
  const [selected, setSelected] = useState<Item | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const ctrl = new AbortController();
    const searchParams = new URLSearchParams();
    if (params.q.trim()) searchParams.set("q", params.q.trim());
    if (params.tag.trim()) searchParams.set("tag", params.tag.trim());
    if (params.status.trim()) searchParams.set("status", params.status.trim());
    if (params.type.trim()) searchParams.set("type", params.type.trim());
    if (params.ready) searchParams.set("ready", "1");

    const fetchItems = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/notion/query?${searchParams.toString()}`, {
          signal: ctrl.signal,
        });
        const data = await res.json();
        if (!ctrl.signal.aborted) {
          setItems(data.items || []);
          if (!selected && (data.items?.length ?? 0) > 0) {
            setSelected(data.items[0]);
          }
        }
      } catch (err) {
        if (ctrl.signal.aborted) return;
        console.error("Failed to fetch items", err);
      } finally {
        if (!ctrl.signal.aborted) setLoading(false);
      }
    };

    fetchItems();

    return () => ctrl.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.q, params.tag, params.status, params.type, params.ready]);

  return { items, loading, selected, setSelected };
}
