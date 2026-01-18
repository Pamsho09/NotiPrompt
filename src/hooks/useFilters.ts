"use client";

import { useState } from "react";

type UseFiltersReturn = {
  q: string;
  setQ: (v: string) => void;
  tag: string;
  setTag: (v: string) => void;
  status: string;
  setStatus: (v: string) => void;
  type: string;
  setType: (v: string) => void;
  ready: boolean;
  setReady: (v: boolean) => void;
};

export function useFilters(): UseFiltersReturn {
  const [q, setQ] = useState("");
  const [tag, setTag] = useState("");
  const [status, setStatus] = useState("To Shoot");
  const [type, setType] = useState("");
  const [ready, setReady] = useState(false);

  return {
    q,
    setQ,
    tag,
    setTag,
    status,
    setStatus,
    type,
    setType,
    ready,
    setReady,
  };
}
