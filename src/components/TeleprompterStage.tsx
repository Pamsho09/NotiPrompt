"use client";

import React from "react";

type TeleprompterStageProps = {
  content: string;
  font: number;
  lineHeight: number;
  mirror: boolean;
  loading: boolean;
  marginX: number;
};

export function TeleprompterStage({ content, font, lineHeight, mirror, loading, marginX }: TeleprompterStageProps) {
  return (
    <div
      id="stage"
      style={{
        position: "relative",
        overflowY: "auto",
        background: "#0b0d12",
      }}
    >
      <div style={{ position: "sticky", top: 0, height: 120, pointerEvents: "none", background: "linear-gradient(to bottom, #0b0d12, transparent)", zIndex: 2 }} />
      <div style={{ position: "sticky", bottom: 0, height: 160, pointerEvents: "none", background: "linear-gradient(to top, #0b0d12, transparent)", zIndex: 2 }} />

      <div
        style={{
          maxWidth: 860,
          margin: "0 auto",
          padding: `18vh ${marginX}px 35vh`,
          transform: mirror ? "scaleX(-1)" : undefined,
          transformOrigin: "center",
        }}
      >
        <div
          style={{
            fontSize: font,
            lineHeight,
            whiteSpace: "pre-wrap",
            wordBreak: "break-word",
          }}
        >
          {loading ? "Cargando contenido…" : content || "Selecciona un item…"}
        </div>
      </div>
    </div>
  );
}
