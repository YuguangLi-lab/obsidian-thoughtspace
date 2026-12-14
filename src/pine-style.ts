/** Pine is part of the per-window interface stylesheet. Removing the rules
 * restores the original appearance without mutating card or document DOM. */
export const pineStyleRules = String.raw`
@scope (:is(.ts-root, .ts-writing, .ts-native-header, .ts-card-library-modal, .ts-writing-source-check, .ts-writing-reference-picker):not(:where(.ts-calendar-plugin, .ts-calendar-plugin *))) to (.ts-calendar-plugin) {
  :scope {
    --yp-paper: var(--ts-e-paper, var(--background-secondary));
    --yp-surface: color-mix(in srgb, var(--ts-e-overlay,var(--background-primary)) 50%, light-dark(#fff,#222426));
    --yp-soft: color-mix(in srgb, var(--ts-e-wash,var(--background-secondary)) 74%,var(--yp-paper));
    --yp-ink: var(--ts-e-ink,var(--text-normal));
    --yp-muted: color-mix(in srgb,var(--ts-e-muted,var(--text-muted)) 90%,var(--yp-ink));
    --yp-sub: color-mix(in srgb,var(--yp-ink) 55%,var(--yp-muted));
    --yp-line: color-mix(in srgb,var(--ts-e-line,var(--background-modifier-border)) 78%,var(--yp-surface));
    --yp-faint: color-mix(in srgb,var(--yp-line) 57%,transparent);
    --yp-accent: var(--ts-accent,var(--interactive-accent));
    --yp-on-accent: var(--ts-e-on-accent,var(--text-on-accent));
    --yp-tint: color-mix(in srgb,var(--yp-accent) 12%,var(--yp-surface));
    --yp-shadow: 0 1px 2px rgb(24 30 24 / 5%), 0 5px 18px -5px rgb(24 30 24 / 13%);
  }

  /* 写作台。保留原生编辑器、分栏拖动和触控按钮的尺寸。 */
  :scope.ts-writing[data-writing-mode] {
    --yp-tray: color-mix(in srgb, var(--yp-paper) 70%, var(--ts-e-wash,var(--background-secondary)));
    --yp-page: color-mix(in srgb, var(--ts-e-sheet,var(--background-primary)) 28%, var(--yp-surface));
    --yp-book-line: color-mix(in srgb, var(--yp-accent) 37%,var(--yp-line));
    background:var(--yp-tray);
    &.ts-writing.ts-writing :is(.ts-writing-header,.ts-writing-dock-head,.ts-writing-panel-head,.ts-writing-reference-heading,.ts-writing-formatbar) {
      background:var(--yp-surface) !important;
      border-color:var(--yp-line);
    }
    .ts-writing-heading .ts-writing-button {color:var(--yp-accent)}
    .ts-writing-identity strong {font-weight:650;letter-spacing:.01em}
    .ts-writing-identity > span {color:var(--yp-muted)}
    .ts-writing-switch {
      background: var(--yp-soft);
      padding:3px; gap:2px;
      border:1px solid var(--yp-faint); border-radius:11px;
    }
    .ts-writing-switch .ts-writing-button {border-radius:8px;color:var(--yp-sub)}
    .ts-writing-switch .ts-writing-button.is-active,
    .ts-writing-header-actions > .ts-writing-button.mod-cta {
      border-color:transparent;
      background:var(--yp-accent) !important;
      color:var(--yp-on-accent) !important;
      box-shadow:0 1px 3px rgb(0 0 0 / 10%);
      font-weight:600;
    }
    .ts-writing-button:is(.mod-cta,[data-article-mode].is-active):hover:not(:disabled) {
      background:color-mix(in srgb,var(--yp-accent) 90%,var(--yp-ink)) !important;
    }
    .ts-writing-dock-toggle.is-active,
    .ts-writing-filters .ts-writing-button.is-active,
    .ts-writing-reference-actions [aria-pressed=true],
    .ts-writing-reference-tab.is-active {
      background:var(--yp-tint);color:var(--yp-accent);box-shadow:none;border-radius:7px;
    }
    .ts-writing-layout {background:var(--yp-tray)}
    .ts-writing-composer,.ts-writing-dock {
      background:var(--yp-surface);
      border:1px solid var(--yp-line);
      border-radius:12px;
      box-shadow:0 1px 3px rgb(0 0 0 / 4%);
    }
    .ts-writing-dock-head .ts-writing-button {color:var(--yp-muted)}
    .ts-writing-dock-head .ts-writing-button.is-active {
      color:var(--yp-accent);
      box-shadow:inset 0 -2px var(--yp-accent);
      font-weight:650;
    }
    .ts-writing-resize:not(:hover,:focus-visible,.is-resizing)::after {background:var(--ts-e-line);height:38px;border-radius:4px;}
    .ts-writing-context,.ts-writing-status,.ts-writing-panel-foot {
      background:color-mix(in srgb,var(--yp-surface) 48%,var(--yp-paper));
      border-color:var(--yp-line);
    }
    .ts-writing-context summary {color:var(--yp-sub);font-size:12px;font-weight:500;}
    .ts-writing-context summary::marker,.ts-writing-status-text svg {color:var(--yp-accent)}
    .ts-writing-context summary:hover {color:var(--yp-accent)}
    .ts-writing-article-scroll {background:var(--yp-page);scrollbar-color:var(--yp-line) transparent;scrollbar-width:thin}
    .ts-writing-article-head {border-color:var(--yp-faint)}
    .ts-writing-eyebrow,.ts-writing-totals {color:var(--yp-muted)}
    .ts-writing-article-head > textarea {color:var(--yp-ink)}
    .ts-writing-entry {
      border-color:var(--yp-line);
      background:var(--yp-surface);
      box-shadow:0 1px 2px rgb(26 36 30 / 3%);
    }
    .ts-writing-entry:not(.is-selected):is(:hover,:focus-within) {
      background:var(--yp-surface);
      border-color:var(--yp-book-line);
      box-shadow:var(--yp-shadow);
    }
    .ts-writing-entry.is-selected {background:var(--yp-tint);border-color:var(--yp-book-line)}
    .ts-writing-entry .ts-writing-number {
      display:inline-grid;place-items:center;
      min-width:2.3em;min-height:2.3em;justify-self:center;
      font-weight:650; color:var(--yp-accent);background:var(--yp-tint); border-radius:8px;
    }
    .ts-writing-entry-name>span {font-weight:600}
    .ts-writing-search:not(:focus-within) {
      border-color:var(--yp-line);
      background:var(--yp-paper);
      border-radius:8px;
    }
    .ts-writing-search:focus-within {outline-color:var(--yp-accent)}
    .ts-writing-list {scrollbar-color:var(--yp-line) transparent;scrollbar-width:thin}
    .ts-writing-list .ts-writing-material {
      border-radius:9px;
      border-color:transparent;
      gap:10px;
      margin-block:2px;
    }
    .ts-writing-list .ts-writing-material-icon {
      background:var(--yp-soft);
      color:var(--yp-sub);
      border-radius:8px;
      flex-shrink:0;
    }
    .ts-writing-list .ts-writing-material .ts-writing-name > span {color:var(--yp-ink);font-weight:550}
    .ts-writing-list .ts-writing-material.is-used > .ts-writing-button.is-icon {color:var(--yp-accent)}
    .ts-writing-list .ts-writing-material:is(.is-current-reference,.is-selected) {
      background:var(--yp-tint);
      box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--yp-accent) 13%,transparent);
    }
    .ts-writing-list .ts-writing-material:is(.is-current-reference,.is-selected) .ts-writing-material-icon {
      background:var(--yp-accent);color:var(--yp-on-accent);
    }
    .ts-writing-list .ts-writing-material:is(.is-current-reference,.is-selected) .ts-writing-name>span {color:var(--yp-accent);font-weight:650}
    .ts-writing-reference-heading .ts-writing-reference-kind {color:var(--yp-accent)}
    .ts-writing-reference-body {background:var(--yp-page);color:var(--yp-ink)}
    /* 预览只调整 Markdown 阅读排版。 */
    .ts-writing-paper.markdown-rendered {
      color:var(--ts-e-body,var(--yp-ink));
      line-height:1.9;
      --list-marker-color:var(--yp-accent);
    }
    .ts-writing-paper.markdown-rendered :is(h1,h2,h3) {
      color:var(--yp-ink);font-weight:650;line-height:1.45;letter-spacing:.005em;
    }
    .ts-writing-paper.markdown-rendered h1 {font-size:1.86em;margin-block:.15em .7em}
    .ts-writing-paper.markdown-rendered h2 {font-size:1.28em;margin-block:1.45em .65em}
    .ts-writing-paper.markdown-rendered h3 {font-size:1.07em;margin-block:1.45em .65em}
    .ts-writing-paper.markdown-rendered p {line-height:1.9;margin-block:.8em}
    :is(.ts-writing-paper,.ts-writing-reference-body) blockquote:not(.callout) {
      margin-inline:0;
      border:0;border-inline-start:3px solid var(--yp-accent);
      padding:.65em 1.1em;background:color-mix(in srgb,var(--yp-accent) 7%,var(--yp-page));
      color:var(--yp-sub);border-radius:0 8px 8px 0;
    }
    :is(.ts-writing-paper,.ts-writing-reference-body) blockquote:not(.callout)>:is(p:first-child,p:last-child) {margin-block:0}
  }
  @container (min-width:901px) {
    :scope.ts-writing[data-writing-mode]:not([data-ts-keyboard=true],[data-writing-short=true]) .ts-writing-layout {
      padding:14px 16px max(14px,var(--ts-host-bottom-inset,0px),env(safe-area-inset-bottom,0px));
    }
    :scope.ts-writing[data-writing-mode]:not([data-writing-mode=write]) .ts-writing-article-scroll {padding-block-start:32px}
    :scope.ts-writing[data-writing-mode] .ts-writing-entry-top {gap:12px;padding-block:12px}
    :scope.ts-writing[data-writing-mode] .ts-writing-panel-foot {padding-bottom:max(22px,var(--ts-host-bottom-inset,0px))}
  }
  @container (max-width:900px) {
    :scope.ts-writing[data-writing-mode] .ts-writing-switch {padding:1px;gap:0}
    :scope.ts-writing[data-writing-mode] .ts-writing-switch .ts-writing-button {padding-inline:9px}
    :scope.ts-writing[data-writing-mode] .ts-writing-dock {box-shadow:var(--yp-shadow)}
  }
  /* 纸卡的回形针避开左上角的来源标记。 */
  :scope.ts-root .ts-main.ts-board-layout .ts-world > .ts-node:is(.ts-card,.ts-text)[data-card-style=paper]:not(.is-compact-fold) > .ts-card-paperclip {
    left:auto;right:12%;top:-16px;
  }

/* 白板 · 沿用插件的尺寸、视口、缩放比例和手势热区。 */
:scope.ts-root .ts-main.ts-board-layout {
  --ts-board-panel: var(--yp-surface);
  --ts-board-line: var(--yp-line);
  --ts-board-hover: var(--yp-soft);
  --ts-board-active: var(--yp-tint);
  --ts-board-shadow: var(--yp-shadow);
  --ts-canvas-chrome-surface: var(--yp-surface);
  --ts-canvas-chrome-line: var(--yp-line);
  --ts-canvas-chrome-shadow: var(--yp-shadow);
  --yp-card-depth: 0 1px 2px rgb(0 0 0 / .055), 0 4px 9px rgb(0 0 0 / .045);
}
:scope.ts-root .ts-main.ts-board-layout > :is(.ts-board-rail,.ts-floating-formatbar,.ts-tools-palette,.ts-minimap),
:scope.ts-root .ts-main.ts-board-layout > .ts-footer > .ts-view-dock {
  --ts-format-line: var(--yp-line);
  --ts-format-active: var(--yp-tint);
  --ts-format-wash: var(--yp-soft);
  border-color: var(--yp-line) !important;
  border-radius: 13px !important;
  background-color: var(--yp-surface) !important;
  box-shadow: var(--yp-shadow) !important;
}
:scope.ts-root .ts-main.ts-board-layout > .ts-board-rail .ts-rail-group > .ts-button {
  color: var(--yp-sub);
  border-radius: 8px !important;
}
:scope.ts-root .ts-main.ts-board-layout .ts-board-rail .ts-rail-group > .ts-button:is(.is-active,[aria-expanded=true]):not(:disabled),
:scope.ts-root .ts-main.ts-board-layout .ts-footer .ts-view-dock .ts-button:is(.is-active,[aria-pressed=true],[aria-expanded=true]):not(:disabled) {
  background: var(--yp-tint) !important;
  color: var(--yp-accent) !important;
  box-shadow: inset 0 0 0 1px color-mix(in srgb,var(--yp-accent) 25%,transparent) !important;
}
:scope.ts-root .ts-main.ts-board-layout .ts-board-rail .ts-rail-group > .ts-button.ts-primary:not(:disabled) {
  background: var(--yp-accent) !important;
  color: var(--yp-on-accent) !important;
  box-shadow: 0 2px 5px color-mix(in srgb,var(--yp-accent) 20%,transparent) !important;
}
:scope.ts-root .ts-main.ts-board-layout .ts-board-rail .ts-rail-group > .ts-button.ts-primary:focus-visible {
  outline-color: var(--yp-on-accent);
}
:scope.ts-root .ts-main.ts-board-layout .ts-floating-formatbar > .ts-format-heading {
  color: var(--yp-ink);
  background: color-mix(in srgb,var(--yp-soft) 64%,transparent);
  border-radius: 12px 12px 0 0;
}
:scope.ts-root .ts-main.ts-board-layout .ts-floating-formatbar .ts-format-heading .ts-format-mode-button {
  color: var(--yp-sub);
  border-radius: 7px !important;
}
:scope.ts-root .ts-main.ts-board-layout .ts-floating-formatbar .ts-format-heading .ts-format-mode-button.is-active {
  background: var(--yp-surface) !important;
  color: var(--yp-accent);
  box-shadow: inset 0 0 0 1px var(--yp-line), 0 1px 2px rgb(0 0 0 / .05) !important;
}
:scope.ts-root .ts-main.ts-board-layout .ts-format-context .ts-format-context-count,
:scope.ts-root .ts-main.ts-board-layout .ts-footer .ts-view-dock .ts-zoom > [role=button] {
  color: var(--yp-accent);
  background-color: var(--yp-tint);
  border-radius: 6px;
}
:scope.ts-root .ts-main.ts-board-layout > .ts-minimap .ts-map-svg {
  border-radius: 8px;
  background-color: var(--yp-paper);
}
:scope.ts-root .ts-main.ts-board-layout > .ts-minimap .ts-map-viewport {
  fill: color-mix(in srgb,var(--yp-accent) 12%,transparent);
  stroke: var(--yp-accent);
}

/* 卡片 · 保留原有材质、纸纹、色带、透明卡、内嵌编辑器和标题折叠。 */
:scope.ts-root .ts-main.ts-board-layout .ts-world > .ts-node.ts-card:not(.is-transparent,.has-custom-border,.has-card-fill,[data-card-style]) {
  --ts-card-surface-line: var(--yp-line);
  --ts-card-surface-shadow: var(--yp-card-depth);
}
:scope.ts-root .ts-main.ts-board-layout .ts-world > .ts-node.ts-card:not(.is-transparent,.has-custom-border,.has-card-fill,.is-title-source-line,[data-card-style]) > .ts-node-header {
  color: var(--yp-ink);
  background: linear-gradient(105deg,color-mix(in srgb,var(--ts-tone,var(--yp-accent)) 8%,transparent),transparent 95%);
  box-shadow: inset 0 -1px var(--yp-faint);
}
:scope.ts-root .ts-main.ts-board-layout .ts-world > .ts-node.ts-card:not(.is-transparent,.has-card-fill,[data-card-style]) > .ts-node-header > span:first-child:not(.ts-card-note-title) {
  color: color-mix(in srgb,var(--ts-tone,var(--yp-accent)) 70%,var(--yp-ink));
}
:scope.ts-root .ts-main.ts-board-layout .ts-world > .ts-node:is(.ts-card,.ts-text)[data-card-style=paper]:not(.is-transparent,.has-card-fill,.has-custom-border) {
  --ts-paper-line: color-mix(in srgb,var(--yp-sub) 40%,var(--yp-surface));
  --ts-paper-clip: color-mix(in srgb,var(--ts-tone,var(--yp-accent)) 60%,var(--yp-sub));
}
:scope.ts-root .ts-main.ts-board-layout .ts-world > .ts-node.is-selected:not(:focus-visible) {
  outline: 2px solid var(--yp-accent);
  outline-offset: 2px;
}
:scope.ts-root .ts-main.ts-board-layout .ts-world > .ts-node.is-selected::after {
  background: var(--yp-accent);
  color: var(--yp-on-accent);
  box-shadow: 0 0 0 1px var(--yp-surface);
}
:scope.ts-root .ts-main.ts-board-layout .ts-world > .ts-node.ts-card.is-selected:not(.is-transparent,.has-custom-border,.has-card-fill,[data-card-style]) {
  --ts-card-surface-shadow: 0 0 0 7px color-mix(in srgb,var(--yp-accent) 10%,transparent),var(--yp-card-depth);
}

/* 独立脑图 · 中心是实色，选中是外环；自定义配色优先。 */
:scope.ts-root.ts-brain-board .ts-brain-shell {
  --brain-chrome-line: var(--yp-line);
  --brain-chrome-shadow: var(--yp-shadow);
  --brain-surface-line: var(--yp-line);
}
:scope.ts-root.ts-brain-board .ts-brain-shell :is(.ts-brain-topbar,.ts-brain-controls,.ts-brain-footer,.ts-brain-selection,.ts-brain-search-results) {
  color: var(--yp-ink);
  border-color: var(--yp-line);
  background-color: var(--yp-surface);
}
:scope.ts-root.ts-brain-board .ts-brain-shell .ts-brain-topbar .ts-brain-search {
  border-color: var(--yp-line);
  border-radius: 10px;
  background-color: var(--yp-paper);
}
:scope.ts-root.ts-brain-board .ts-brain-shell .ts-brain-topbar .ts-brain-search:focus-within {
  outline-color: var(--yp-accent);
  background-color: var(--yp-surface);
}
:scope.ts-root.ts-brain-board .ts-brain-shell .ts-brain-search-results {
  box-shadow: var(--yp-shadow);
}
:scope.ts-root.ts-brain-board .ts-brain-shell .ts-brain-search-results .ts-brain-search-result.is-active {
  background: var(--yp-tint);
  color: var(--yp-accent);
  box-shadow: inset 0 0 0 1px color-mix(in srgb,var(--yp-accent) 20%,transparent);
}
:scope.ts-root.ts-brain-board .ts-brain-shell :is(.ts-brain-brand-icon,.ts-brain-selection-name) {
  color: var(--yp-accent);
}
:scope.ts-root.ts-brain-board .ts-brain-shell :is(.ts-brain-search-count,.ts-brain-object-count,.ts-brain-pager) {
  color: var(--yp-muted);
}
:scope.ts-root.ts-brain-board .ts-brain-shell .ts-brain-selection-actions [data-brain-action=expand]:not(:disabled),
:scope.ts-root.ts-brain-board .ts-brain-shell .ts-brain-controls [data-brain-action=zoom-reset] {
  background-color: var(--yp-tint);
  color: var(--yp-accent);
  border-radius: 8px;
}
:scope.ts-root.ts-brain-board .ts-brain-shell:not(.has-custom-node,.has-custom-border,.has-custom-background) {
  --brain-node: var(--yp-surface);
  --brain-outline: color-mix(in srgb,var(--yp-muted) 20%,var(--yp-line));
}
:scope.ts-root.ts-brain-board .ts-brain-shell:not(.has-custom-node,.has-custom-border,.has-custom-background) .ts-brain-node:not(.is-center) > .ts-brain-pill {
  box-shadow: 0 1px 2px rgb(0 0 0 / .06),0 3px 8px rgb(0 0 0 / .045);
  border-radius: 11px;
}
:scope.ts-root.ts-brain-board .ts-brain-shell:not(.has-custom-node,.has-custom-border,.has-custom-background) .ts-brain-node.is-center:not(.is-missing) > .ts-brain-pill:not(:has(> .ts-brain-node-title[style*="--brain-custom-text"])) {
  --yp-pin-color: var(--yp-on-accent);
  color: var(--yp-on-accent);
  background: var(--yp-accent);
  border-color: var(--yp-accent);
  box-shadow: 0 3px 10px color-mix(in srgb,var(--yp-accent) 22%,transparent);
}
:scope.ts-root.ts-brain-board .ts-brain-shell:not(.has-custom-node,.has-custom-border,.has-custom-background) .ts-brain-node.is-center:not(.is-missing) > .ts-brain-pill > .ts-brain-node-title:not([style*="--brain-custom-text"]) {
  color: var(--yp-on-accent);
  background: transparent;
}
:scope.ts-root.ts-brain-board .ts-brain-shell .ts-brain-node.is-pinned.is-center > .ts-brain-pill::after {
  background: var(--yp-pin-color,var(--ts-accent,var(--interactive-accent)));
}
:scope.ts-root.ts-brain-board .ts-brain-shell:not(.has-custom-node,.has-custom-border,.has-custom-background) .ts-brain-node.is-selected > .ts-brain-pill {
  outline-color: var(--yp-accent);
}
:scope.ts-root.ts-brain-board .ts-brain-shell:not(.has-custom-background) .ts-brain-labels:not([style*="--brain-custom-text"]) > span {
  background-color: var(--yp-paper);
  border-color: var(--yp-line);
  color: var(--yp-sub);
  box-shadow: none;
}
@media (hover:hover) {
  :scope.ts-root .ts-main.ts-board-layout .ts-board-rail .ts-rail-group > .ts-button:hover:not(:disabled,.is-active,.ts-primary,[aria-expanded=true]),
  :scope.ts-root .ts-main.ts-board-layout .ts-view-dock .ts-button:hover:not(:disabled,.is-active,[aria-expanded=true],[aria-pressed=true]) {
    color: var(--yp-ink);
    background: var(--yp-soft) !important;
  }
  :scope.ts-root .ts-main.ts-board-layout .ts-world > .ts-node.ts-card:hover:not(.is-selected,.is-transparent,.has-card-fill,.has-custom-border,[data-card-style]) {
    --ts-card-surface-line: color-mix(in srgb,var(--yp-accent) 36%,var(--yp-line));
  }
}
/* 卡片库 · 保留 Obsidian 字体、原滚动区域、粘性列和分栏规则。 */
:scope.ts-card-library-modal.ts-database-modal.ts-ui-modal {
  --yp-lib-pick: color-mix(in srgb, var(--yp-accent) 9%, var(--yp-surface));
  --yp-lib-edge: color-mix(in srgb, var(--yp-accent) 38%, var(--yp-line));
  --yp-lib-check: color-mix(in srgb, var(--yp-muted) 68%, var(--yp-line));
  background-color: var(--yp-paper);
  color: var(--yp-ink);
  border-color: var(--yp-line);
  border-radius: 15px;
}
:scope.ts-card-library-modal.ts-database-modal.ts-ui-modal .modal-header {
  border-bottom-color: var(--yp-line);
  padding-bottom: 12px;
  margin-bottom: 14px;
}
:scope.ts-card-library-modal.ts-database-modal.ts-ui-modal .modal-title {
  font-family: var(--font-interface);
  font-size: 1.38em;
  font-weight: 650;
  line-height: 1.35;
  color: var(--yp-ink);
}
:scope.ts-card-library-modal .ts-card-library input.ts-library-search-input {
  background-color: var(--yp-surface);
  color: var(--yp-ink);
  border: 1px solid var(--yp-line) !important;
  min-height: 38px;
  box-shadow: none;
  caret-color: var(--yp-accent);
}
:scope.ts-card-library-modal .ts-card-library input.ts-library-search-input::placeholder { color: var(--yp-muted); }
:scope.ts-card-library-modal.ts-database-modal .ts-card-library .ts-library-search-input:focus {
  outline-color: var(--yp-accent);
  border-color: var(--yp-accent) !important;
}
:scope.ts-card-library-modal.ts-database-modal .ts-card-library .ts-db-tabs {
  background: var(--yp-soft);
  border-color: var(--yp-line);
  border-radius: 9px;
}
:scope.ts-card-library-modal.ts-database-modal .ts-card-library .ts-db-tabs button {
  color: var(--yp-sub);
  font-variant-numeric: tabular-nums;
}
:scope.ts-card-library-modal.ts-database-modal.ts-ui-modal .ts-card-library .ts-db-tabs button.is-active {
  background: var(--yp-surface) !important;
  color: var(--yp-accent) !important;
  border-color: var(--yp-line) !important;
  box-shadow: 0 1px 2px rgb(0 0 0 / 6%) !important;
  font-weight: 650;
}
:scope.ts-card-library-modal .ts-card-library .ts-library-filters-summary,
:scope.ts-card-library-modal .ts-card-library .ts-library-filter-field select {
  color: var(--yp-sub);
  background-color: var(--yp-surface);
  border-color: var(--yp-line);
  box-shadow: none;
  border-radius: 7px;
}
:scope.ts-card-library-modal .ts-card-library .ts-library-filters[open] > summary,
:scope.ts-card-library-modal .ts-card-library button.ts-library-filter-chip {
  color: var(--yp-accent);
  background: var(--yp-tint);
  border-color: var(--yp-lib-edge);
  box-shadow: none;
}
:scope.ts-card-library-modal .ts-card-library button.ts-library-filter-reset { color: var(--yp-accent); }
:scope.ts-card-library-modal .ts-card-library :is(.ts-library-filter-field,.ts-library-summary-line) {
  color: var(--yp-muted);
  font-variant-numeric: tabular-nums;
}
:scope.ts-card-library-modal.ts-ui-modal .ts-card-library .ts-library-summary-line .ts-db-count {
  color: var(--yp-sub);
  font-weight: 550;
}
:scope.ts-card-library-modal.ts-ui-modal .ts-card-library .ts-library-results {
  border-color: var(--yp-line);
  border-radius: 10px;
  background: var(--yp-surface);
}

/* 所有视图的标题、复选框和操作。选中时保持勾选框与标题对齐。 */
:scope.ts-card-library-modal.ts-ui-modal .ts-card-library .ts-library-title-group button.ts-library-title {
  color: var(--yp-ink);
  font-weight: 600;
  line-height: 1.5;
}
:scope.ts-card-library-modal.ts-ui-modal .ts-card-library .ts-library-title-group button.ts-library-title:hover {
  color: var(--yp-accent);
  text-underline-offset: .22em;
}
:scope.ts-card-library-modal.ts-ui-modal .ts-card-library .ts-library-title-group button.ts-library-select {
  inset: auto;
  border-color: var(--yp-lib-check);
  border-radius: 5px;
}
:scope.ts-card-library-modal.ts-ui-modal .ts-card-library .ts-library-title-group button.ts-library-select[aria-pressed="true"] {
  color: var(--yp-on-accent);
  background: var(--yp-accent);
  border-color: var(--yp-accent);
  font-weight: 700;
}
:scope.ts-card-library-modal .ts-card-library .ts-library-card-actions button {
  color: var(--yp-sub);
  border-radius: 7px;
}
:scope.ts-card-library-modal .ts-card-library button.ts-library-main-action {
  border-color: var(--yp-line);
  background-color: var(--yp-surface);
  font-weight: 550;
}
:scope.ts-card-library-modal .ts-card-library .ts-library-card-actions button:is(:hover,[aria-expanded="true"]),
:scope.ts-card-library-modal .ts-card-library .ts-library-chip.is-interactive:is(:hover,[aria-expanded="true"]) {
  background: var(--yp-tint);
  border-color: var(--yp-lib-edge);
  color: var(--yp-accent);
}
:scope.ts-card-library-modal.ts-ui-modal .ts-card-library :is(.ts-library-card,.ts-db-table tr) {
  transition: none;
}
:scope.ts-card-library-modal.ts-ui-modal .ts-card-library :is(.ts-library-card,.ts-db-table tr).is-selected {
  outline-color: transparent;
  box-shadow: none;
}

/* 列表按行阅读，分类、来源及自定义属性分层。 */
:scope.ts-card-library-modal.ts-ui-modal .ts-card-library .ts-library-results > .ts-library-card {
  border-bottom-color: var(--yp-faint);
}
:scope.ts-card-library-modal .ts-card-library .ts-library-results > .ts-library-card:not(.is-selected):is(:hover,:focus-within) {
  background: var(--yp-soft);
}
:scope.ts-card-library-modal.ts-ui-modal .ts-card-library .ts-library-results > .ts-library-card.is-selected {
  background: var(--yp-lib-pick);
  box-shadow: inset 3px 0 var(--yp-accent);
}
:scope.ts-card-library-modal.ts-ui-modal .ts-card-library .ts-library-card-info :is(.ts-library-excerpt,.ts-library-tags,.ts-library-path) {
  color: var(--yp-muted);
  line-height: 1.56;
}
:scope.ts-card-library-modal .ts-card-library .ts-library-chip {
  border-radius: 5px;
  background: var(--yp-soft);
  color: var(--yp-sub);
  padding-inline: 7px;
}
:scope.ts-card-library-modal .ts-card-library .ts-library-status-chip[data-status="active"] {
  color: var(--yp-accent);
  background: var(--yp-tint);
}
:scope.ts-card-library-modal .ts-card-library .ts-library-status-chip[data-status="done"] {
  color: var(--yp-sub);
  background: transparent;
  box-shadow: inset 0 0 0 1px var(--yp-line);
}

/* 表格的首列需使用不透明底色，否则横向滚动时会叠字。 */
:scope.ts-card-library-modal.ts-ui-modal .ts-card-library .ts-db-table thead tr > th[scope="col"] {
  background: var(--yp-soft);
  color: var(--yp-sub);
  font-weight: 600;
  border-color: var(--yp-line);
  border-bottom: 1px solid var(--yp-line);
}
:scope.ts-card-library-modal.ts-ui-modal .ts-card-library .ts-db-table tbody tr[data-note-path] > td {
  background: var(--yp-surface);
  color: var(--yp-sub);
  border-color: var(--yp-faint);
  font-variant-numeric: tabular-nums;
}
:scope.ts-card-library-modal.ts-ui-modal .ts-card-library .ts-db-table tbody tr[data-note-path]:is(:hover,:focus-within) > td {
  background: var(--yp-soft);
}
:scope.ts-card-library-modal.ts-ui-modal.ts-database-modal .ts-card-library .ts-db-table tbody tr.is-selected[data-note-path] > td {
  background: var(--yp-lib-pick);
  box-shadow: none;
}
:scope.ts-card-library-modal.ts-ui-modal.ts-database-modal .ts-card-library .ts-db-table tbody tr.is-selected[data-note-path] > td.ts-library-title-cell {
  box-shadow: inset 3px 0 var(--yp-accent);
}

/* 看板用状态点做导航，拖放目标保留虚线框。 */
:scope.ts-card-library-modal.ts-ui-modal .ts-card-library .ts-library-results[data-library-view="kanban"] {
  border-color: transparent;
  background: transparent;
}
:scope.ts-card-library-modal.ts-ui-modal .ts-card-library .ts-db-kanban .ts-db-lane {
  background: color-mix(in srgb, var(--yp-soft) 70%, var(--yp-paper));
  box-shadow: inset 0 0 0 1px var(--yp-faint);
  border-radius: 12px;
}
:scope.ts-card-library-modal.ts-ui-modal .ts-card-library .ts-db-lane > .ts-db-lane-title {
  padding: 0 2px 2px;
}
:scope.ts-card-library-modal .ts-card-library .ts-db-lane-toggle {
  color: var(--yp-sub);
  font-size: var(--font-ui-small);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}
:scope.ts-card-library-modal .ts-card-library .ts-db-lane-dot { background: var(--yp-muted); }
:scope.ts-card-library-modal .ts-card-library .ts-db-lane-dot[data-status="active"] {
  background: var(--yp-accent);
  box-shadow: 0 0 0 3px var(--yp-tint);
}
:scope.ts-card-library-modal .ts-card-library .ts-db-lane-dot[data-status="done"] {
  background: none;
  box-shadow: inset 0 0 0 1.5px var(--yp-accent);
}
:scope.ts-card-library-modal .ts-card-library .ts-db-lane[data-drop-target="true"] {
  outline-color: var(--yp-accent);
}
:scope.ts-card-library-modal.ts-ui-modal.ts-database-modal .ts-card-library .ts-db-lane > .ts-library-card {
  color: var(--yp-ink);
  background: var(--yp-surface);
  border-color: var(--yp-line);
  border-radius: 9px;
  box-shadow: 0 1px 2px rgb(0 0 0 / 5%);
}
:scope.ts-card-library-modal.ts-ui-modal.ts-database-modal .ts-card-library .ts-db-lane > .ts-library-card:hover:not(.is-selected) {
  border-color: var(--yp-lib-edge);
  box-shadow: 0 2px 5px rgb(0 0 0 / 7%);
}
:scope.ts-card-library-modal.ts-ui-modal .ts-card-library .ts-db-lane > .ts-library-card.is-selected {
  background: var(--yp-lib-pick);
  border-color: var(--yp-accent);
  box-shadow: inset 0 0 0 1px var(--yp-accent);
}
:scope.ts-card-library-modal .ts-card-library .ts-db-lane .ts-library-card-actions {
  border-top-color: var(--yp-faint);
}
:scope.ts-card-library-modal .ts-card-library .ts-library-more-menu[popover] {
  color: var(--yp-ink);
  background: var(--yp-surface);
  border-color: var(--yp-line);
  box-shadow: var(--yp-shadow);
}
:scope.ts-card-library-modal .ts-card-library .ts-library-more-actions button.is-active {
  background: var(--yp-tint);
  color: var(--yp-accent);
  box-shadow: none;
}


  /* 默认点阵、网格与纸面同色系。保留自选材质、图片背景和吸附提示。 */
  :scope.ts-root:is([data-background=dots],[data-background=grid]) .ts-main.ts-board-layout > .ts-stage,
  :scope.ts-root.ts-brain-board .ts-brain-shell:not(.has-custom-background) .ts-brain-stage {
    background-color:light-dark(color-mix(in srgb,var(--yp-paper) 63%,var(--yp-soft)),color-mix(in srgb,var(--yp-paper) 50%,var(--ts-e-sheet))) !important;
  }
  :scope.ts-root[data-background=dots]:not([data-snap=true]) .ts-main.ts-board-layout > .ts-stage {
    background-image:radial-gradient(color-mix(in srgb,var(--yp-muted) 34%,transparent) .8px,transparent .85px);
  }
  :scope.ts-root .ts-main.ts-board-layout .ts-world > .ts-node.ts-card:not(.is-transparent,.is-compact-fold,.ts-media-card,.has-card-fill,.has-custom-border,[data-card-style]) {
    background-color:var(--yp-surface) !important;
  }
  :scope.ts-root .ts-main.ts-board-layout .ts-world > .ts-node.ts-card.is-title-source-line:not(.is-transparent,.is-compact-fold,.has-card-fill,.has-custom-border,[data-card-style]) > .ts-node-header {
    background:color-mix(in srgb,var(--ts-tone,var(--yp-accent)) 8%,var(--yp-surface)) !important;
    border-color:var(--yp-faint) !important;
    color:var(--yp-sub);
  }
  :scope.ts-root .ts-main.ts-board-layout .ts-world > .ts-card:not(.is-transparent,.has-card-fill) > .ts-card-meta > .ts-state-pill {
    color:var(--yp-muted);background:var(--yp-soft) !important;
    border-color:transparent !important;border-radius:6px;
  }
  :scope.ts-root .ts-main.ts-board-layout .ts-world > .ts-card:not(.is-transparent,.has-card-fill) > .ts-card-meta > .ts-state-active {
    color:var(--yp-accent);background:var(--yp-tint) !important;
  }
  :scope.ts-root .ts-main.ts-board-layout .ts-world > .ts-card:not(.is-transparent,.has-card-fill) > .ts-card-meta > .ts-state-done {
    color:var(--yp-sub);background:transparent !important;border-color:var(--yp-line) !important;
  }
  :scope.ts-root .ts-main.ts-board-layout .ts-card-meta > .ts-state-done::before {
    background:transparent;box-shadow:inset 0 0 0 1px currentColor;
  }
  :scope.ts-root .ts-main.ts-board-layout .ts-edge-label-bg {
    fill:var(--yp-surface);stroke:var(--yp-line);rx:7px;
  }
  :scope.ts-root .ts-main.ts-board-layout .ts-edge-label {fill:var(--yp-sub)}
  :scope.ts-root .ts-main.ts-board-layout .ts-card:not(.has-card-fill,.is-transparent) .ts-card-preview-content {
    --blockquote-border-color:var(--yp-accent);
  }
  :scope.ts-root.ts-brain-board .ts-brain-shell:not(.has-custom-background,.has-custom-node) .ts-brain-preview {
    background:var(--yp-surface);border-color:var(--yp-line);box-shadow:var(--yp-shadow);
  }
  :scope.ts-card-library-modal.ts-ui-modal.ts-database-modal .ts-card-library .ts-db-tabs button.is-active[aria-pressed=true] {
    background:var(--yp-accent) !important;
    color:var(--yp-on-accent) !important;
    border-color:transparent !important;
  }
  :scope.ts-card-library-modal.ts-ui-modal .ts-card-library .ts-library-results {
    scrollbar-color:var(--yp-line) transparent;
    scrollbar-width:thin;
  }
  :scope.ts-card-library-modal.ts-ui-modal .ts-card-library .ts-db-lane[data-status=active] {
    background:color-mix(in srgb,var(--yp-tint) 60%,var(--yp-paper));
  }
  :scope.ts-card-library-modal.ts-ui-modal .ts-card-library .ts-library-card-actions .ts-library-main-action:not(:disabled,:hover) {
    color:var(--yp-accent);background-color:transparent;border-color:var(--yp-faint);font-weight:500;
  }
  :scope.ts-card-library-modal.ts-ui-modal .ts-card-library .ts-library-card-actions .ts-library-main-action:not(:disabled):hover {
    background-color:var(--yp-tint);border-color:var(--yp-lib-edge);color:var(--yp-accent);
  }
  :scope.ts-writing[data-writing-mode] .ts-writing-article-scroll .ts-writing-paper.markdown-rendered h2 {
    color:color-mix(in srgb,var(--yp-accent) 64%,var(--yp-ink));
  }
  :scope.ts-writing[data-writing-mode] .ts-writing-paper.markdown-rendered h1 + h2 {
    margin-top:1em;
  }
  :scope.ts-writing[data-writing-mode] .ts-writing-panel-head {border-color:var(--yp-faint)}
  :scope.ts-writing[data-writing-mode] .ts-writing-reference-body {scrollbar-color:var(--yp-line) transparent}
  @media (forced-colors:active) {
    :scope :is(.ts-writing-switch,.ts-writing-dock-head,.ts-db-tabs) button.is-active,
    :scope :is(.ts-writing-material.is-current-reference,.ts-library-card.is-selected,.ts-brain-node.is-center > .ts-brain-pill) {
      outline:2px solid Highlight;outline-offset:-2px;
    }
  }

  :scope.ts-writing[data-writing-mode=write] .ts-writing-manuscript {
    --blockquote-border-color:var(--yp-accent);
  }
  :scope.ts-writing[data-writing-mode=write] .ts-writing-manuscript .cm-content {
    --blockquote-border-color:var(--yp-accent);
  }


}
`;
