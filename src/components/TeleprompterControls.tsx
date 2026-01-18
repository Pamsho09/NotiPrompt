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
  onToggleControls?: () => void;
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
  onToggleControls,
}: TeleprompterControlsProps) {
  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

  return (
    <>
     {fullscreen && onToggleControls && (
          <button onClick={onToggleControls} style={{ ...btn, padding: fullscreen && isMobile ? "8px 10px" : "10px 12px", fontSize: fullscreen && isMobile ? 12 : 14 ,
            position: "fixed",
            top: 20,
            right: 20,
            zIndex: 101,
          }}>
            ⬇
          </button>
        )}
    <div
      style={{
        padding: fullscreen ? (isMobile ? 6 : 8) : 12,
        display: "flex",
        flexDirection: fullscreen && isMobile ? "column" : "row",
        gap: fullscreen ? (isMobile ? 4 : 6) : 10,
        alignItems: "center",
        borderBottom: fullscreen ? "none" : "1px solid rgba(255,255,255,.08)",
        background: "rgba(18,23,38,.7)",
        backdropFilter: "blur(10px)",
        overflowX: fullscreen && !isMobile ? "auto" : "visible",
        overflowY: fullscreen && isMobile ? "hidden" : "visible",
        ...(fullscreen
          ? {
              position: "fixed",
              bottom: 0,
              left: 0,
              right: 0,
              zIndex: 100,
              borderTop: "1px solid rgba(255,255,255,.08)",
              maxHeight: isMobile ? "auto" : 60,
            }
          : {}),
      }}
    >
      <div style={{ display: "flex", gap: fullscreen ? (isMobile ? 4 : 6) : 10, alignItems: "center" }}>
        <button onClick={onTogglePlay} style={{ ...btnPrimary, padding: fullscreen && isMobile ? "8px 10px" : "10px 12px", fontSize: fullscreen && isMobile ? 12 : 14 }}>
          {playing ? "⏸" : "▶"}
        </button>
        <button onClick={onReset} style={{ ...btn, padding: fullscreen && isMobile ? "8px 10px" : "10px 12px", fontSize: fullscreen && isMobile ? 12 : 14 }}>
          ⟲
        </button>
        <button onClick={onToggleMirror} style={{ ...btn, padding: fullscreen && isMobile ? "8px 10px" : "10px 12px", fontSize: fullscreen && isMobile ? 12 : 14 }}>
          ⇄
        </button>
        <button onClick={onToggleFullscreen} style={{ ...btn, padding: fullscreen && isMobile ? "8px 10px" : "10px 12px", fontSize: fullscreen && isMobile ? 12 : 14 }}>
          ⛶
        </button>
       
      </div>

      {!isMobile && <div style={sep} />}

      <div style={{ display: "flex", gap: fullscreen ? (isMobile ? 4 : 6) : 10, alignItems: "center", flexWrap: isMobile ? "wrap" : "nowrap", flex: isMobile ? 1 : "auto" }}>
        <label style={{ ...pill, padding: fullscreen && isMobile ? "0 6px" : fullscreen ? "0 8px" : "0 10px", height: fullscreen && isMobile ? 32 : 40, fontSize: fullscreen && isMobile ? 10 : 12 }}>
          V
          <input type="range" min={5} max={220} value={speed} onChange={(e) => onSpeedChange(Number(e.target.value))} style={{ ...rangeInput, minWidth: fullscreen && isMobile ? "50px" : "80px" }} />
          <span style={{ opacity: 0.8, fontSize: fullscreen && isMobile ? 9 : 11 }}>{speed}</span>
        </label>

        <label style={{ ...pill, padding: fullscreen && isMobile ? "0 6px" : fullscreen ? "0 8px" : "0 10px", height: fullscreen && isMobile ? 32 : 40, fontSize: fullscreen && isMobile ? 10 : 12 }}>
          T
          <input type="range" min={22} max={84} value={font} onChange={(e) => onFontChange(Number(e.target.value))} style={{ ...rangeInput, minWidth: fullscreen && isMobile ? "50px" : "80px" }} />
          <span style={{ opacity: 0.8, fontSize: fullscreen && isMobile ? 9 : 11 }}>{font}</span>
        </label>

        <label style={{ ...pill, padding: fullscreen && isMobile ? "0 6px" : fullscreen ? "0 8px" : "0 10px", height: fullscreen && isMobile ? 32 : 40, fontSize: fullscreen && isMobile ? 10 : 12 }}>
          L
          <input type="range" min={120} max={220} value={Math.round(lineHeight * 100)} onChange={(e) => onLineHeightChange(Number(e.target.value) / 100)} style={{ ...rangeInput, minWidth: fullscreen && isMobile ? "50px" : "80px" }} />
          <span style={{ opacity: 0.8, fontSize: fullscreen && isMobile ? 9 : 11 }}>{lineHeight.toFixed(2)}</span>
        </label>

        <label style={{ ...pill, padding: fullscreen && isMobile ? "0 6px" : fullscreen ? "0 8px" : "0 10px", height: fullscreen && isMobile ? 32 : 40, fontSize: fullscreen && isMobile ? 10 : 12 }}>
          M
          <input type="range" min={0} max={200} value={marginX} onChange={(e) => onMarginXChange(Number(e.target.value))} style={{ ...rangeInput, minWidth: fullscreen && isMobile ? "50px" : "80px" }} />
          <span style={{ opacity: 0.8, fontSize: fullscreen && isMobile ? 9 : 11 }}>{marginX}</span>
        </label>
      </div>
    </div></>
    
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

const rangeInput: React.CSSProperties = {
  minWidth: "80px",
  height: "24px",
  cursor: "pointer",
};
