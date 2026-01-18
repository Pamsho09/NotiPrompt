"use client";

import { Item } from "../types/item";
import { TeleprompterControls } from "../components/TeleprompterControls";
import { FiltersSidebar } from "../components/FiltersSidebar";
import { TeleprompterStage } from "../components/TeleprompterStage";
import { useFilters } from "../hooks/useFilters";
import { useItemsQuery } from "../hooks/useItemsQuery";
import { useTeleprompter } from "../hooks/useTeleprompter";
import { useBlockContent } from "../hooks/useBlockContent";

export default function Page() {
  const filters = useFilters();

  const { items, loading, selected, setSelected } = useItemsQuery({
    q: filters.q,
    tag: filters.tag,
    status: filters.status,
    type: filters.type,
    ready: filters.ready,
  });

  const teleprompter = useTeleprompter();

  const { fetchingContent, fetchBlockContent } = useBlockContent();

  const content = selected?.content || "";

  const handleSelectItem = async (item: Item) => {
    setSelected(item);
    teleprompter.handleSelect(item);
    
    await fetchBlockContent(item, (updatedItem) => {
      setSelected(updatedItem);
    });
  };

  return (
    <div style={{ height: "100vh", background: "#0b0d12", color: "#e8ecff", display: "grid", gridTemplateRows: teleprompter.fullscreen ? "1fr" : "auto 1fr" }}>
      {!teleprompter.fullscreen && (
        <TeleprompterControls
          playing={teleprompter.playing}
          onTogglePlay={() => teleprompter.setPlaying(!teleprompter.playing)}
          onReset={teleprompter.handleReset}
          mirror={teleprompter.mirror}
          onToggleMirror={() => teleprompter.setMirror(!teleprompter.mirror)}
          speed={teleprompter.speed}
          onSpeedChange={teleprompter.setSpeed}
          font={teleprompter.font}
          onFontChange={teleprompter.setFont}
          lineHeight={teleprompter.lineHeight}
          onLineHeightChange={teleprompter.setLineHeight}
          marginX={teleprompter.marginX}
          onMarginXChange={teleprompter.setMarginX}
          fullscreen={teleprompter.fullscreen}
          onToggleFullscreen={teleprompter.toggleFullscreen}
        />
      )}

      <div style={{ display: "grid", gridTemplateColumns: teleprompter.fullscreen ? "1fr" : "360px 1fr", height: "100%", overflow: "hidden" }}>
        {!teleprompter.fullscreen && (
          <FiltersSidebar
            items={items}
            loading={loading}
            selected={selected}
            onSelect={handleSelectItem}
            q={filters.q}
            onQChange={filters.setQ}
            tag={filters.tag}
            onTagChange={filters.setTag}
            status={filters.status}
            onStatusChange={filters.setStatus}
            type={filters.type}
            onTypeChange={filters.setType}
            ready={filters.ready}
            onReadyChange={filters.setReady}
          />
        )}

        <TeleprompterStage 
          content={content} 
          font={teleprompter.font} 
          lineHeight={teleprompter.lineHeight} 
          mirror={teleprompter.mirror} 
          loading={loading || fetchingContent}
          marginX={teleprompter.marginX}
        />
      </div>

      {teleprompter.fullscreen && teleprompter.controlsVisible && (
        <TeleprompterControls
          playing={teleprompter.playing}
          onTogglePlay={() => teleprompter.setPlaying(!teleprompter.playing)}
          onReset={teleprompter.handleReset}
          mirror={teleprompter.mirror}
          onToggleMirror={() => teleprompter.setMirror(!teleprompter.mirror)}
          speed={teleprompter.speed}
          onSpeedChange={teleprompter.setSpeed}
          font={teleprompter.font}
          onFontChange={teleprompter.setFont}
          onToggleControls={teleprompter.toggleControls}
          lineHeight={teleprompter.lineHeight}
          onLineHeightChange={teleprompter.setLineHeight}
          marginX={teleprompter.marginX}
          onMarginXChange={teleprompter.setMarginX}
          fullscreen={teleprompter.fullscreen}
          onToggleFullscreen={teleprompter.toggleFullscreen}
        />
      )}

      {teleprompter.fullscreen && !teleprompter.controlsVisible && (
        <button
          onClick={teleprompter.toggleControls}
          style={{
            position: "fixed",
            bottom: 20,
            right: 20,
            width: 56,
            height: 56,
            borderRadius: "50%",
            border: "1px solid rgba(255,255,255,.2)",
            background: "rgba(18,23,38,.9)",
            backdropFilter: "blur(10px)",
            color: "#e8ecff",
            fontSize: 24,
            cursor: "pointer",
            zIndex: 100,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 4px 20px rgba(0,0,0,.5)",
          }}
        >
          ⬆
        </button>
      )}
    </div>
  );
}

