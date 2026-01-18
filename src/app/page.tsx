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
  // Filters state
  const filters = useFilters();

  // Items query
  const { items, loading, selected, setSelected } = useItemsQuery({
    q: filters.q,
    tag: filters.tag,
    status: filters.status,
    type: filters.type,
    ready: filters.ready,
  });

  // Teleprompter controls and autoscroll
  const teleprompter = useTeleprompter();

  // Block content fetching
  const { fetchingContent, fetchBlockContent } = useBlockContent();

  const content = selected?.content || "";

  const handleSelectItem = async (item: Item) => {
    setSelected(item);
    teleprompter.handleSelect(item);
    
    // Fetch block content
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

      {teleprompter.fullscreen && (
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
    </div>
  );
}

