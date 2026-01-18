"use client";

import React, { useMemo } from "react";
import { Item } from "../types/item";

type FiltersSidebarProps = {
  items: Item[];
  loading: boolean;
  selected: Item | null;
  onSelect: (i: Item) => void;
  q: string;
  onQChange: (v: string) => void;
  tag: string;
  onTagChange: (v: string) => void;
  status: string;
  onStatusChange: (v: string) => void;
  type: string;
  onTypeChange: (v: string) => void;
  ready: boolean;
  onReadyChange: (v: boolean) => void;
};

export function FiltersSidebar({
  items,
  loading,
  selected,
  onSelect,
  q,
  onQChange,
  tag,
  onTagChange,
  status,
  onStatusChange,
  type,
  onTypeChange,
  ready,
  onReadyChange,
}: FiltersSidebarProps) {
  const allTags = useMemo(() => {
    const set = new Set<string>();
    items.forEach((i) => i.raw.tags.forEach((t) => set.add(t)));
    return Array.from(set).sort();
  }, [items]);

  const allStatuses = useMemo(() => {
    const set = new Set<string>();
    items.forEach((i) => i.raw.status && set.add(i.raw.status));
    return Array.from(set).sort();
  }, [items]);

  const allTypes = useMemo(() => {
    const set = new Set<string>();
    items.forEach((i) => i.raw.type && set.add(i.raw.type));
    return Array.from(set).sort();
  }, [items]);

  return (
    <div style={{ borderRight: "1px solid rgba(255,255,255,.08)", background: "rgba(18,23,38,.55)", padding: 12, overflow: "auto" }}>
      <div style={{ display: "grid", gap: 10 }}>
        <input value={q} onChange={(e) => onQChange(e.target.value)} placeholder="Buscar (title/content)..." style={inputStyle} />

        <select value={tag} onChange={(e) => onTagChange(e.target.value)} style={inputStyle}>
          <option value="">Tag (todos)</option>
          {allTags.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>

        <select value={status} onChange={(e) => onStatusChange(e.target.value)} style={inputStyle}>
          <option value="">Status (todos)</option>
          {allStatuses.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>

        <select value={type} onChange={(e) => onTypeChange(e.target.value)} style={inputStyle}>
          <option value="">Type (todos)</option>
          {allTypes.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>

        <label style={{ display: "flex", gap: 8, alignItems: "center", color: "rgba(232,236,255,.8)", fontSize: 13 }}>
          <input type="checkbox" checked={ready} onChange={(e) => onReadyChange(e.target.checked)} />
          Solo Ready
        </label>
      </div>

      <div style={{ marginTop: 12, display: "grid", gap: 8 }}>
        {loading && <div style={{ opacity: 0.8, padding: 10 }}>Cargando datos…</div>}
        {items.map((i) => (
          <button
            key={i.id}
            onClick={() => onSelect(i)}
            style={{
              textAlign: "left",
              padding: 10,
              borderRadius: 14,
              border: "1px solid rgba(255,255,255,.10)",
              background: selected?.id === i.id ? "rgba(124,92,255,.25)" : "rgba(255,255,255,.04)",
              color: "#e8ecff",
              cursor: "pointer",
            }}
          >
            <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 4 }}>{i.title || "(sin título)"}</div>
            <div style={{ fontSize: 12, opacity: 0.75 }}>
              {(i.raw.type ?? "—")} · {(i.raw.status ?? "—")}
            </div>
          </button>
        ))}
        {!loading && items.length === 0 && <div style={{ opacity: 0.7, padding: 10 }}>No hay resultados.</div>}
      </div>
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "10px 12px",
  borderRadius: 12,
  border: "1px solid rgba(255,255,255,.12)",
  background: "rgba(0,0,0,.18)",
  color: "#e8ecff",
  outline: "none",
};
