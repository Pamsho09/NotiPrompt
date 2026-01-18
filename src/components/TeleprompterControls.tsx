"use client";

import React from "react";

type TeleprompterControlsProps = {
  playing: boolean;
  onTogglePlay: () => void;
  onReset: () => void;
  mirror: boolean;
  onToggleMirror: () => void;
  speed: number;
  onSpeedChange: (v: number) => void;
  font: number;
  onFontChange: (v: number) => void;
  lineHeight: number;
  onLineHeightChange: (v: number) => void;
  marginX: number;
  onMarginXChange: (v: number) => void;
  fullscreen: boolean;
  onToggleFullscreen: () => void;
};

export function TeleprompterControls({
  playing,
  onTogglePlay,
  onReset,
  mirror,
  onToggleMirror,
  speed,
  onSpeedChange,
  font,
  onFontChange,
  lineHeight,
  onLineHeightChange,
  marginX,
  onMarginXChange,
  fullscreen,
  onToggleFullscreen,
}: TeleprompterControlsProps) {
  return (
    <div
      style={{
        padding: 12,
        display: "flex",
        gap: 10,
        alignItems: "center",
        borderBottom: fullscreen ? "none" : "1px solid rgba(255,255,255,.08)",
        background: "rgba(18,23,38,.7)",
        backdropFilter: "blur(10px)",
        ...(fullscreen
          ? {
              position: "fixed",
              bottom: 0,
              left: 0,
              right: 0,
              zIndex: 100,
              borderTop: "1px solid rgba(255,255,255,.08)",
            }
          : {}),
      }}
    >
      <button onClick={onTogglePlay} style={btnPrimary}>
        {playing ? "⏸ Pause" : "▶ Play"}
      </button>
      <button onClick={onReset} style={btn}>
        ⟲ Reset
      </button>
      <button onClick={onToggleMirror} style={btn}>
        {`⇄ Mirror ${mirror ? "On" : "Off"}`}
      </button>
      <button onClick={onToggleFullscreen} style={btn}>
        {fullscreen ? "⛶ Exit Fullscreen" : "⛶ Fullscreen"}
      </button>

      <div style={sep} />

      <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
        <label style={pill}>
          Velocidad
          <input type="range" min={5} max={220} value={speed} onChange={(e) => onSpeedChange(Number(e.target.value))} />
          <span style={{ opacity: 0.8 }}>{speed}</span>
        </label>

        <label style={pill}>
          Texto
          <input type="range" min={22} max={84} value={font} onChange={(e) => onFontChange(Number(e.target.value))} />
          <span style={{ opacity: 0.8 }}>{font}</span>
        </label>

        <label style={pill}>
          Interlineado
          <input type="range" min={120} max={220} value={Math.round(lineHeight * 100)} onChange={(e) => onLineHeightChange(Number(e.target.value) / 100)} />
          <span style={{ opacity: 0.8 }}>{lineHeight.toFixed(2)}</span>
        </label>

        <label style={pill}>
          Margen
          <input type="range" min={0} max={200} value={marginX} onChange={(e) => onMarginXChange(Number(e.target.value))} />
          <span style={{ opacity: 0.8 }}>{marginX}</span>
        </label>
      </div>
    </div>
  );
}

const btn: React.CSSProperties = {
  border: "1px solid rgba(255,255,255,.14)",
  background: "rgba(255,255,255,.06)",
  color: "#e8ecff",
  padding: "10px 12px",
  borderRadius: 12,
  cursor: "pointer",
  fontWeight: 700,
};

const btnPrimary: React.CSSProperties = {
  ...btn,
  background: "linear-gradient(135deg, rgba(124,92,255,.9), rgba(124,92,255,.55))",
  borderColor: "rgba(124,92,255,.9)",
};

const pill: React.CSSProperties = {
  fontSize: 12,
  color: "rgba(232,236,255,.75)",
  display: "flex",
  gap: 8,
  alignItems: "center",
  padding: "0 10px",
  borderRadius: 999,
  border: "1px solid rgba(255,255,255,.10)",
  background: "rgba(255,255,255,.04)",
  height: 40,
};

const sep: React.CSSProperties = { width: 1, height: 28, background: "rgba(255,255,255,.12)", margin: "0 4px" };
