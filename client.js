window.__ModuleLoader__.load({
  id: 'dsh-geist-theme',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    // Geist Theme for DSH: palette, type scale, radii, and shadows.
    // Scale semantics (Geist): 100-300 component backgrounds (rest/hover/
    // active), 400-600 borders, 700-800 solid fills, 900/1000 text ink.
    // Light tertiary/caption use #666666/#737373 so meta text meets
    // WCAG AA on white and on the #fafafa sidebar. The border ramp is
    // ordered by effective lightness: l1 (gray-400) < l2 (gray-300 in
    // light, gray-alpha-500 in dark) < l3 (gray-500) < l4 (gray-600).
    const T = (light, dark) => ({ light, dark });
    const TOKENS = {
      '--dsw-alias-bg-base': T('#ffffff', '#000000'),
      '--dsw-alias-bg-layer-1': T('#ffffff', '#1a1a1a'),
      '--dsw-alias-bg-layer-2': T('#fafafa', '#1f1f1f'),
      '--dsw-alias-bg-layer-3': T('#f2f2f2', '#292929'),
      '--dsw-alias-bg-overlay': T('#ffffff', '#1a1a1a'),
      '--dsw-alias-bg-skeleton': T('#f2f2f2', '#1f1f1f'),
      '--dsw-alias-bg-module-platform': T('#fafafa', '#1a1a1a'),
      '--dsw-alias-bg-multi-select': T('#fafafa', '#1f1f1f'),
      '--dsw-alias-bg-document-preview': T('#fafafa', '#1a1a1a'),
      '--dsw-alias-bg-document-selection': T('color-mix(in srgb, #006bff 25%, transparent)', 'color-mix(in srgb, #47a8ff 30%, transparent)'),
      '--dsw-alias-bg-mask-1': T('#00000036', '#000000b3'),
      '--dsw-alias-bg-mask-2': T('#00000014', '#00000070'),
      '--dsw-alias-bg-mask-3': T('#00000070', '#000000e8'),
      '--dsw-alias-bg-mask-photo': T('#000000e8', '#000000e8'),
      '--dsw-alias-bg-mask-drop': T('#ffffffb3', '#1a1a1ab3'),
      '--dsw-specific-sidebar-fill': T('#fafafa', '#ffffff12'),
      '--dsw-specific-sidebar-nav-item-active': T('#ebebeb', '#292929'),
      '--dsw-specific-sidebar-nav-item-active-accent': T('#dfefff', '#022248'),

      '--dsw-alias-border-l1': T('#eaeaea', '#2e2e2e'),
      '--dsw-alias-border-l2': T('#e6e6e6', '#ffffff3d'),
      '--dsw-alias-border-l2-darkmode-thin': T('#e6e6e6', '#ffffff3d'),
      '--dsw-alias-border-l3': T('#c9c9c9', '#454545'),
      '--dsw-alias-border-l4': T('#a8a8a8', '#878787'),
      '--dsw-alias-border-selected': T('#a8a8a8', '#878787'),
      '--dsw-alias-border-inverted': T('#00000014', '#ffffff24'),
      '--dsw-alias-border-inverted2': T('#00000014', '#ffffff24'),
      '--dsw-alias-appearance-selected-border': T('#737373', '#878787'),
      '--dsw-alias-appearance-selected-fill': T('#f2f2f2', '#1f1f1f'),

      '--dsw-alias-brand-primary': T('#171717', '#ededed'),
      '--dsw-alias-brand-text': T('#171717', '#ededed'),
      '--dsw-alias-brand-primary-invert': T('#171717', '#ededed'),
      '--dsw-alias-brand-primary-new-colorprimary-new-color': T('#006bff', '#006efe'),
      '--dsw-alias-label-on-color': T('#ffffff', '#ffffff'),

      '--dsw-alias-button-primary-fill': T('#171717', '#ededed'),
      '--dsw-alias-button-primary-hover': T('#4d4d4d', '#a0a0a0'),
      '--dsw-alias-button-primary-dimmed': T('#f2f2f2', '#1a1a1a'),
      '--dsw-alias-button-info-fill': T('#006bff', '#006efe'),
      '--dsw-alias-button-info-hover': T('#0059ec', '#005be7'),
      '--dsw-alias-button-elevated-fill': T('#ffffff', '#1a1a1a'),
      '--dsw-alias-button-floating-fill': T('#ffffff', '#1a1a1a'),
      '--dsw-alias-button-floating-hover': T('#f2f2f2', '#1f1f1f'),
      '--dsw-alias-button-ghost-active-fill': T('#f2f2f2', '#1f1f1f'),
      '--dsw-alias-button-ghost-active-hover': T('#ebebeb', '#292929'),
      '--dsw-alias-button-ghost-active-border': T('#a8a8a8', '#878787'),
      '--dsw-alias-button-contrast-fill': T('#4d4d4d', '#ededed'),
      '--dsw-alias-button-tool-bar-fill': T('#00000070', '#00000070'),
      '--dsw-alias-button-tool-bar-hover': T('#00000082', '#00000082'),
      '--dsw-alias-button-tool-bar-fill-invisible': T('#00000036', '#00000036'),

      '--dsw-alias-card-fill': T('#fafafa', '#1a1a1a'),
      '--dsw-alias-card-fill-hover': T('#f2f2f2', '#1f1f1f'),
      '--dsw-alias-settings-card-fill': T('#fafafa', '#1a1a1a'),
      '--dsw-alias-settings-card-stroke': T('#c9c9c9', '#454545'),

      '--dsw-alias-chart-messages': T('#006bff', '#47a8ff'),
      '--dsw-alias-chart-system': T('#a8a8a8', '#878787'),
      '--dsw-alias-chart-tools': T('#7d00cc', '#c472fb'),

      '--dsw-alias-hovercard-bg': T('#171717', '#171717'),
      '--dsw-alias-hovercard-label-primary': T('#ededed', '#ededed'),
      '--dsw-alias-hovercard-label-secondary': T('#a1a1a1', '#a1a1a1'),
      '--dsw-alias-hovercard-label-tertiary': T('#878787', '#878787'),
      '--dsw-alias-hovercard-state-done': T('#c472fb', '#c472fb'),
      '--dsw-alias-hovercard-state-error': T('#ff565f', '#ff565f'),

      '--dsw-alias-interactive-bg-hover': T('#f2f2f2', '#ffffff17'),
      '--dsw-alias-interactive-bg-active': T('#ebebeb', '#ffffff24'),
      '--dsw-alias-interactive-bg-hover-solid': T('#ebebeb', '#292929'),
      '--dsw-alias-interactive-bg-hover-accent': T('#f0f7ff', '#06193a'),
      '--dsw-alias-interactive-bg-hover-danger': T('#ffeeef', '#330a11'),

      '--dsw-alias-label-primary': T('#171717', '#ededed'),
      '--dsw-alias-label-primary-dimmed': T('#4d4d4d', '#a0a0a0'),
      '--dsw-alias-label-primary-bluish': T('#002359', '#eaf6ff'),
      '--dsw-alias-label-primary-foreground': T('#ffffff', '#000000'),
      '--dsw-alias-label-primary-inverted': T('#ffffff', '#292929'),
      '--dsw-alias-label-secondary': T('#4d4d4d', '#a1a1a1'),
      '--dsw-alias-label-tertiary': T('#666666', '#8f8f8f'),
      '--dsw-alias-label-caption': T('#737373', '#878787'),
      '--dsw-alias-label-dimmed': T('#e6e6e6', '#454545'),
      '--dsw-alias-label-shimmer': T('rgba(23, 23, 23, 0.3)', 'rgba(237, 237, 237, 0.45)'),
      '--dsw-alias-label-deep-diving': T('#005ff2', '#47a8ff'),
      '--dsw-alias-label-deep-diving-shimmer': T('#48aeff', '#0090ff'),
      '--dsw-alias-link': T('#0059ec', '#47a8ff'),
      '--dsw-alias-menu-icon': T('#4d4d4d', '#a0a0a0'),
      // Solid Geist menus (no translucency): white in light, gray-100 in dark.
      '--dsw-alias-menu-group-header-fill': T('#fafafa', '#000000'),
      '--dsw-menu-surface-fill': T('#ffffff', '#1a1a1a'),

      '--dsw-alias-state-business-primary': T('#006bff', '#47a8ff'),
      '--dsw-alias-state-business-tertiary': T('#e9f4ff', '#022248'),
      '--dsw-alias-state-done-primary': T('#7d00cc', '#c472fb'),
      '--dsw-alias-state-error-primary': T('#d8001b', '#ff565f'),
      '--dsw-alias-state-error-secondary': T('#ea001d', '#e2162a'),
      '--dsw-alias-state-success-primary': T('#107d32', '#00ca50'),
      '--dsw-alias-state-success-secondary': T('#28a948', '#00ac3a'),
      '--dsw-alias-state-success-tertiary': T('#ecfdec', '#002608'),
      '--dsw-alias-state-warn-primary': T('#aa4d00', '#ff9300'),
      '--dsw-alias-state-warn-label': T('#aa4d00', '#ff9300'),
      '--dsw-alias-state-warn-secondary': T('#ffae00', '#ffae00'),
      '--dsw-alias-state-warn-tertiary': T('#fff6de', '#2a1700'),
      '--dsw-alias-state-idle-primary': T('#a8a8a8', '#878787'),
      '--dsw-alias-trajectory-accent': T('#006bff', '#47a8ff'),

      '--dsw-alias-markdown-citation': T('#ebebeb', '#292929'),
      '--dsw-alias-markdown-code-block': T('#fafafa', '#1a1a1a'),
      '--dsw-alias-markdown-code-block-banner': T('#fafafa', '#1a1a1a'),
      '--dsw-alias-markdown-inline-code': T('#f2f2f2', '#1f1f1f'),
      '--dsw-alias-markdown-placeholder': T('#fafafa', '#1a1a1a'),
      '--dsw-alias-markdown-tag': T('#f2f2f2', '#1f1f1f'),
      '--dsw-alias-markdown-code-segment-selected': T('#ffffff', '#292929'),
      '--dsw-alias-markdown-code-segment-unselected': T('#f2f2f2', '#1a1a1a'),

      '--dsw-alias-code-diff-added': T('color-mix(in srgb, #28a948 8%, transparent)', 'color-mix(in srgb, #00ac3a 12%, transparent)'),
      '--dsw-alias-code-diff-deleted': T('color-mix(in srgb, #fc0035 8%, transparent)', 'color-mix(in srgb, #f13242 12%, transparent)'),
      '--dsw-alias-file-diff-added-bg': T('#ecfdec', '#002608'),
      '--dsw-alias-file-diff-added-gutter': T('#d3fad1', '#003a0e'),
      '--dsw-alias-file-diff-added-marker': T('#107d32', '#00ca50'),
      '--dsw-alias-file-diff-deleted-bg': T('#ffeeef', '#330a11'),
      '--dsw-alias-file-diff-deleted-gutter': T('#ffe3e4', '#5d0e17'),
      '--dsw-alias-file-diff-deleted-marker': T('#d8001b', '#ff565f'),

      '--dsw-alias-json-tree-hover': T('#0000000d', '#ffffff12'),
      '--dsw-alias-json-tree-icon': T('#4d4d4d', '#a0a0a0'),
      '--dsw-alias-json-tree-keyword': T('#7d00cc', '#c472fb'),
      '--dsw-alias-json-tree-number': T('#7d00cc', '#c472fb'),
      '--dsw-alias-json-tree-property': T('#8500d1', '#c472fb'),
      '--dsw-alias-json-tree-punctuation': T('#171717', '#ededed'),
      '--dsw-alias-json-tree-string': T('#d8001b', '#ff565f'),

      '--dsw-alias-illustration-background': T('#fafafa', '#1a1a1a'),
      '--dsw-alias-illustration-backing': T('#ebebeb', '#292929'),
      '--dsw-alias-illustration-detail': T('#ebebeb', '#292929'),
      '--dsw-alias-illustration-surface': T('#f2f2f2', '#1f1f1f'),
      '--dsw-alias-illustration-inset': T('#f2f2f2', '#1f1f1f'),
      '--dsw-alias-illustration-shadow': T('#f2f2f2', '#1f1f1f'),

      '--dsw-alias-scrollbar-bg-l1': T('#e6e6e6', '#454545'),
      '--dsw-alias-scrollbar-bg-l2': T('#e6e6e6', '#454545'),
      '--dsw-alias-scrollbar-hover-l1': T('#c9c9c9', '#878787'),
      '--dsw-alias-scrollbar-hover-l2': T('#c9c9c9', '#878787'),

      '--dsw-alias-switch-thumb': T('#ffffff', '#a8a8a8'),

      '--dsw-alias-toast-bg': T('#171717', '#171717'),
      '--dsw-alias-toast-label': T('#ededed', '#ededed'),
      '--dsw-alias-toast-action': T('#47a8ff', '#47a8ff'),
      // Geist tooltips invert: gray-1000 surface in light, gray-1000 ink
      // surface in dark (white card, black text). Toasts/hovercards stay
      // on the constant dark contrast surface in both palettes.
      '--dsw-alias-tooltip-bg': T('#171717', '#ededed'),
      '--dsw-alias-tooltip-label': T('#ffffff', '#171717'),

      '--dsw-specific-bubble': T('#ebebeb', '#1f1f1f'),
      '--dsw-specific-bubble-highlight': T('#dfefff', '#002f62'),
      '--dsw-specific-input-major': T('#ffffff', '#1a1a1a'),
      '--dsw-specific-login-input': T('#fafafa', '#1a1a1a'),
      '--dsw-specific-selector': T('#fafafa', '#1f1f1f'),
      '--dsw-specific-tip': T('#fafafa', '#1f1f1f'),
      '--dsw-specific-guide-hero': T('#ebebeb', '#292929'),
      '--dsw-specific-file-upload-track': T('#00000014', '#00000014'),
      '--dsw-specific-menu': T('rgba(255, 255, 255, 0.94)', 'rgba(26, 26, 26, 0.94)'),
      '--dsw-specific-sidebar-glass-fill': T('rgba(255, 255, 255, 0.55)', 'rgba(255, 255, 255, 0.15)'),
      '--dsw-specific-sidebar-glass-hover': T('rgba(255, 255, 255, 0.3)', 'rgba(255, 255, 255, 0.2)'),
      '--dsw-specific-sidebar-glass-collapsed-fill': T('rgba(255, 255, 255, 0)', 'rgba(255, 255, 255, 0.15)'),
      '--dsw-specific-sidebar-glass-collapsed-hover': T('#0000000d', '#ffffff17'),
      '--dsw-specific-sidebar-tint': T('color-mix(in srgb, var(--dsw-specific-sidebar-fill) 97%, #006bff)', 'color-mix(in srgb, var(--dsw-specific-sidebar-fill) 50%, transparent)'),
      '--dsw-specific-sidebar-wash-top': T('rgba(0, 107, 255, 0.06)', 'rgba(71, 168, 255, 0.08)'),
      '--dsw-specific-sidebar-wash-top-clear': T('rgba(0, 107, 255, 0)', 'rgba(71, 168, 255, 0)'),
      '--dsw-specific-sidebar-wash-bottom': T('rgba(0, 107, 255, 0.05)', 'rgba(71, 168, 255, 0.07)'),
      '--dsw-specific-sidebar-wash-bottom-clear': T('rgba(0, 107, 255, 0)', 'rgba(71, 168, 255, 0)'),

      // Geist radii: 6px controls, 8px surfaces, 12px large, 16px panels.
      '--dsw-radius-xs': T('4px', '4px'),
      '--dsw-radius-sm': T('6px', '6px'),
      '--dsw-radius-md': T('8px', '8px'),
      '--dsw-radius-lg': T('12px', '12px'),
      '--dsw-radius-xl': T('16px', '16px'),
      '--dsw-radius-panel': T('16px', '16px'),

      // Geist layered shadows: ambient + direct layers, always translucent.
      // Geist publishes the construction (layered, translucent, hairline
      // stroke carries separation); alphas are tuned per palette here.
      '--dsw-shadow-lv1': T('0 1px 2px 0 rgb(0 0 0 / 0.04)', '0 1px 2px 0 rgb(0 0 0 / 0.5)'),
      '--dsw-shadow-lv1-blur': T('0 4px 12px 0 rgb(0 0 0 / 0.06)', '0 4px 12px 0 rgb(0 0 0 / 0.5)'),
      '--dsw-shadow-lv2': T('0 1px 1px 0 rgb(0 0 0 / 0.03), 0 4px 8px -4px rgb(0 0 0 / 0.04), 0 12px 24px -8px rgb(0 0 0 / 0.06)', '0 1px 1px 0 rgb(0 0 0 / 0.35), 0 4px 8px -4px rgb(0 0 0 / 0.4), 0 12px 24px -8px rgb(0 0 0 / 0.5)'),
      '--dsw-shadow-lv3': T('0 1px 1px 0 rgb(0 0 0 / 0.04), 0 8px 16px -4px rgb(0 0 0 / 0.06), 0 24px 48px -12px rgb(0 0 0 / 0.1)', '0 1px 1px 0 rgb(0 0 0 / 0.35), 0 8px 16px -4px rgb(0 0 0 / 0.45), 0 24px 48px -12px rgb(0 0 0 / 0.6)'),
      '--dsw-menu-backdrop-filter': T('none', 'none'),
      '--dsw-linear-gradient-think': T('linear-gradient(180deg, #ffffff 20.19%, rgba(255, 255, 255, 0) 100%)', 'linear-gradient(180deg, #000000 20.19%, rgba(0, 0, 0, 0) 100%)'),
      '--dsw-linear-think-select': T('linear-gradient(180deg, #fafafa 20.19%, rgba(250, 250, 250, 0) 100%)', 'linear-gradient(180deg, #1a1a1a 20.19%, rgba(26, 26, 26, 0) 100%)'),
    };

    // Geist type scale (heading-24/20/16/14, copy-14, label-13) mapped onto
    // the host markdown font variables. The user's content font-size delta
    // still shifts every size/leading, so the Settings size control works.
    const TYPE_CSS = [
      '--dsw-font-markdown-h1:600 calc(24px + var(--dsh-content-font-delta)) / calc(32px + var(--dsh-content-font-delta)) var(--dsw-font-family);',
      '--dsw-font-markdown-h1-font-family:var(--dsw-font-family);--dsw-font-markdown-h1-font-weight:600;',
      '--dsw-font-markdown-h1-line-height:calc(32px + var(--dsh-content-font-delta));--dsw-font-markdown-h1-font-size:calc(24px + var(--dsh-content-font-delta));--dsw-font-markdown-h1-font-style:normal;',
      '--dsw-font-markdown-h2:600 calc(20px + var(--dsh-content-font-delta)) / calc(26px + var(--dsh-content-font-delta)) var(--dsw-font-family);',
      '--dsw-font-markdown-h2-font-family:var(--dsw-font-family);--dsw-font-markdown-h2-font-weight:600;',
      '--dsw-font-markdown-h2-line-height:calc(26px + var(--dsh-content-font-delta));--dsw-font-markdown-h2-font-size:calc(20px + var(--dsh-content-font-delta));--dsw-font-markdown-h2-font-style:normal;',
      '--dsw-font-markdown-h3:600 calc(16px + var(--dsh-content-font-delta)) / calc(24px + var(--dsh-content-font-delta)) var(--dsw-font-family);',
      '--dsw-font-markdown-h3-font-family:var(--dsw-font-family);--dsw-font-markdown-h3-font-weight:600;',
      '--dsw-font-markdown-h3-line-height:calc(24px + var(--dsh-content-font-delta));--dsw-font-markdown-h3-font-size:calc(16px + var(--dsh-content-font-delta));--dsw-font-markdown-h3-font-style:normal;',
      '--dsw-font-markdown-h4:600 var(--dsh-content-font-size, 14px) / calc(20px + var(--dsh-content-font-delta)) var(--dsw-font-family);',
      '--dsw-font-markdown-h4-font-family:var(--dsw-font-family);--dsw-font-markdown-h4-font-weight:600;',
      '--dsw-font-markdown-h4-line-height:calc(20px + var(--dsh-content-font-delta));--dsw-font-markdown-h4-font-size:var(--dsh-content-font-size, 14px);--dsw-font-markdown-h4-font-style:normal;',
      '--dsw-font-markdown-base:var(--dsh-content-font-size, 14px) / calc(20px + var(--dsh-content-font-delta)) var(--dsw-font-family);',
      '--dsw-font-markdown-base-font-family:var(--dsw-font-family);--dsw-font-markdown-base-font-weight:400;',
      '--dsw-font-markdown-base-line-height:calc(20px + var(--dsh-content-font-delta));--dsw-font-markdown-base-font-size:var(--dsh-content-font-size, 14px);--dsw-font-markdown-base-font-style:normal;',
      '--dsw-font-markdown-base-strong:600 var(--dsh-content-font-size, 14px) / calc(20px + var(--dsh-content-font-delta)) var(--dsw-font-family);',
      '--dsw-font-markdown-base-strong-font-family:var(--dsw-font-family);--dsw-font-markdown-base-strong-font-weight:600;',
      '--dsw-font-markdown-base-strong-line-height:calc(20px + var(--dsh-content-font-delta));--dsw-font-markdown-base-strong-font-size:var(--dsh-content-font-size, 14px);--dsw-font-markdown-base-strong-font-style:normal;',
      '--dsw-font-markdown-base-italic:italic var(--dsh-content-font-size, 14px) / calc(20px + var(--dsh-content-font-delta)) var(--dsw-font-family);',
      '--dsw-font-markdown-base-italic-font-family:var(--dsw-font-family);--dsw-font-markdown-base-italic-font-weight:400;',
      '--dsw-font-markdown-base-italic-line-height:calc(20px + var(--dsh-content-font-delta));--dsw-font-markdown-base-italic-font-size:var(--dsh-content-font-size, 14px);--dsw-font-markdown-base-italic-font-style:italic;',
      '--dsw-font-markdown-base-strong-italic:italic 600 var(--dsh-content-font-size, 14px) / calc(20px + var(--dsh-content-font-delta)) var(--dsw-font-family);',
      '--dsw-font-markdown-base-strong-italic-font-family:var(--dsw-font-family);--dsw-font-markdown-base-strong-italic-font-weight:600;',
      '--dsw-font-markdown-base-strong-italic-line-height:calc(20px + var(--dsh-content-font-delta));--dsw-font-markdown-base-strong-italic-font-size:var(--dsh-content-font-size, 14px);--dsw-font-markdown-base-strong-italic-font-style:italic;',
      '--dsw-font-markdown-table:var(--dsh-content-font-size-secondary, 13px) / calc(18px + var(--dsh-content-font-delta-secondary, 0px)) var(--dsw-font-family);',
      '--dsw-font-markdown-table-font-family:var(--dsw-font-family);--dsw-font-markdown-table-font-weight:400;',
      '--dsw-font-markdown-table-line-height:calc(18px + var(--dsh-content-font-delta-secondary, 0px));--dsw-font-markdown-table-font-size:var(--dsh-content-font-size-secondary, 13px);--dsw-font-markdown-table-font-style:normal;',
      '--dsw-font-markdown-table-head:500 var(--dsh-content-font-size-secondary, 13px) / calc(18px + var(--dsh-content-font-delta-secondary, 0px)) var(--dsw-font-family);',
      '--dsw-font-markdown-table-head-font-family:var(--dsw-font-family);--dsw-font-markdown-table-head-font-weight:500;',
      '--dsw-font-markdown-table-head-line-height:calc(18px + var(--dsh-content-font-delta-secondary, 0px));--dsw-font-markdown-table-head-font-size:var(--dsh-content-font-size-secondary, 13px);--dsw-font-markdown-table-head-font-style:normal;',
      '--dsw-font-markdown-small:12px/16px var(--dsw-font-family);',
      '--dsw-font-markdown-small-font-family:var(--dsw-font-family);--dsw-font-markdown-small-font-weight:400;',
      '--dsw-font-markdown-small-line-height:16px;--dsw-font-markdown-small-font-size:12px;--dsw-font-markdown-small-font-style:normal;',
    ].join('\n');

    // Typography + interaction sheet, rendered only while enabled.
    // Font stacks keep the host default tails (incl. CJK families): a user
    // font chosen in Settings still leads via --dsh-font-family-<role>.
    const THEME_CSS = [
      'html body{',
      '--dsw-font-family:var(--dsh-font-family-text, "Geist Sans", Geist, Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Helvetica Neue", Helvetica, Arial, sans-serif), var(--dsh-font-family-text-default);',
      '--ds-font-family-code:var(--dsh-font-family-code, "Geist Mono", "GeistMono", ui-monospace, "SF Mono", "JetBrains Mono", "Fira Code", Consolas, "Liberation Mono", Menlo, Courier, "PingFang SC", "Microsoft YaHei"), var(--dsh-font-family-code-default);',
      '--dsh-scrollbar-width:8px;',
      TYPE_CSS,
      '-webkit-font-smoothing:antialiased;',
      '-moz-osx-font-smoothing:grayscale;',
      'font-kerning:normal;',
      'font-optical-sizing:auto;',
      'font-feature-settings:"rlig" 1, "calt" 0, "ss11" 1;',
      '-webkit-tap-highlight-color:color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent);',
      '}',
      'html body h1{letter-spacing:-0.04em}',
      'html body h2,html body h3,html body h4{letter-spacing:-0.02em}',
      ':where(table){font-variant-numeric:tabular-nums}',
      ':where(hr){border-color:var(--dsw-alias-border-l1)}',
      ':where(img, video){max-width:100%;height:auto}',
      '::selection{background:var(--dsw-alias-bg-document-selection)}',
      ':where(button, a, input, select, textarea, label, summary, [role="button"], [role="switch"], [role="tab"]){touch-action:manipulation}',
      '@media (pointer: fine){html{overscroll-behavior:none}}',
      '@media (prefers-reduced-motion: reduce){',
      ':where(*, *::before, *::after){transition-duration:0.01ms !important;scroll-behavior:auto !important}',
      ':where(*, *::before, *::after):not([role="progressbar"]){animation-duration:0.01ms !important;animation-iteration-count:1 !important}',
      '}',
    ].join('\n');

    // Settings-row styles: always rendered (the row must stay styled and
    // readable while the theme is switched off). Colors use host tokens
    // only, so the row follows the active palette in both states.
    const ROW_CSS = [
      '.dgui-geist-row{display:flex;align-items:center;justify-content:space-between;gap:24px;padding:16px 0;min-width:0}',
      '.dgui-geist-row-text{min-width:0;cursor:pointer}',
      '.dgui-geist-row-title{font-size:14px;line-height:20px;color:var(--dsw-alias-label-primary)}',
      '.dgui-geist-row-desc{margin-top:4px;color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px}',
      '.dgui-geist-switch{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto;min-width:44px;min-height:44px;padding:0;border:0;border-radius:999px;background:transparent;cursor:pointer}',
      '.dgui-geist-switch-track{box-sizing:border-box;position:relative;flex:0 0 auto;width:36px;height:20px;padding:2px;border-radius:999px;corner-shape:round;background:var(--dsw-alias-label-tertiary);transition:background-color 120ms ease}',
      '.dgui-geist-switch[aria-checked="true"] .dgui-geist-switch-track{background:var(--dsw-alias-brand-primary)}',
      '.dgui-geist-switch-thumb{display:block;width:16px;height:16px;border-radius:50%;corner-shape:round;background:var(--dsw-alias-label-on-color);transition:transform 120ms ease}',
      '.dgui-geist-switch[aria-checked="true"] .dgui-geist-switch-thumb{background:var(--dsw-alias-label-primary-foreground);transform:translateX(16px)}',
      '.dgui-geist-switch:focus-visible{outline:2px solid var(--dsw-alias-state-business-primary);outline-offset:2px}',
      '.dgui-geist-switch:active{opacity:0.85}',
      '@media (prefers-reduced-motion: reduce){.dgui-geist-switch-track,.dgui-geist-switch-thumb{transition:none}}',
    ].join('\n');

    // Own-surface styles (settings page): Geist spacing
    // (4px grid), type roles, and control patterns. Colors reference host
    // tokens only, except the palette swatches, whose literal Geist steps
    // are the subject being displayed.
    const SCALES = [
      ['gray', ['#f2f2f2','#ebebeb','#e6e6e6','#eaeaea','#c9c9c9','#a8a8a8','#8f8f8f','#7d7d7d','#4d4d4d','#171717'], ['#1a1a1a','#1f1f1f','#292929','#2e2e2e','#454545','#878787','#8f8f8f','#7d7d7d','#a0a0a0','#ededed']],
      ['blue', ['#f0f7ff','#e9f4ff','#dfefff','#cae7ff','#94ccff','#48aeff','#006bff','#0059ec','#005ff2','#002359'], ['#06193a','#022248','#002f62','#003674','#00418b','#0090ff','#006efe','#005be7','#47a8ff','#eaf6ff']],
      ['red', ['#ffeeef','#ffe8ea','#ffe3e4','#ffd7d6','#ffb1b3','#ff676d','#fc0035','#ea001d','#d8001b','#47000c'], ['#330a11','#440d13','#5d0e17','#6f101b','#88151f','#f32e40','#f13242','#e2162a','#ff565f','#ffe9ed']],
      ['amber', ['#fff6de','#fff4cf','#fff1c1','#ffdc73','#ffc543','#ffa600','#ffae00','#ff9300','#aa4d00','#561900'], ['#2a1700','#361900','#502800','#5b3000','#703e00','#ed9a00','#ffae00','#ff9300','#ff9300','#fff3d5']],
      ['green', ['#ecfdec','#e5fce7','#d3fad1','#b9f5bc','#82eb8d','#4ce15e','#28a948','#279141','#107d32','#003a00'], ['#002608','#00320b','#003a0e','#004615','#006717','#00952d','#00ac3a','#009432','#00ca50','#d8ffe4']],
      ['purple', ['#faf0ff','#f9f0ff','#f6e8ff','#f2d9ff','#dfa7ff','#c979ff','#a000f8','#8500d1','#7d00cc','#2f004e'], ['#290c33','#341142','#47185e','#541a76','#642290','#9440d5','#9440d5','#7d2bba','#c472fb','#fbecff']],
    ];
    const swatchCss = [];
    for (const [name, light, dark] of SCALES) {
      light.forEach((hex, i) => {
        const step = (i + 1) * 100;
        swatchCss.push(`.dgui-geist-sw-${name}-${step}{background:${hex}}`);
        swatchCss.push(`body[data-ds-dark-theme] .dgui-geist-sw-${name}-${step}{background:${dark[i]}}`);
      });
    }
    const SURFACE_CSS = [
      '.dgui-geist-page{display:flex;flex-direction:column;gap:32px;width:100%;min-width:0;padding:8px 0;color:var(--dsw-alias-label-primary)}',
      '.dgui-geist-page-title{margin:0;font-size:20px;line-height:26px;font-weight:600;letter-spacing:-0.02em}',
      '.dgui-geist-page-lede{margin:0;max-width:62ch;font-size:14px;line-height:20px;color:var(--dsw-alias-label-secondary)}',
      '.dgui-geist-card{min-width:0;padding:16px;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;background:var(--dsw-alias-bg-layer-1);box-shadow:var(--dsw-shadow-lv1)}',
      '.dgui-geist-card .dgui-geist-row{padding:0}',
      '.dgui-geist-section{display:flex;flex-direction:column;gap:12px;min-width:0}',
      '.dgui-geist-section-title{margin:0;font-size:16px;line-height:24px;font-weight:600;letter-spacing:-0.02em}',
      '.dgui-geist-scale-row{display:flex;gap:2px;min-width:0}',
      '.dgui-geist-scale-name{flex:0 0 72px;font-size:12px;line-height:32px;color:var(--dsw-alias-label-secondary)}',
      '.dgui-geist-sw{flex:1 1 0;height:32px;min-width:0;border-radius:4px;box-shadow:inset 0 0 0 1px rgb(128 128 128 / 0.4)}',
      '.dgui-geist-sw:nth-of-type(2){border-radius:6px 4px 4px 6px}',
      '.dgui-geist-sw:last-of-type{border-radius:4px 6px 6px 4px}',
      '.dgui-geist-type-heading{margin:0;font-size:24px;line-height:32px;font-weight:600;letter-spacing:-0.04em}',
      '.dgui-geist-type-body{margin:0;font-size:14px;line-height:20px;color:var(--dsw-alias-label-secondary)}',
      '.dgui-geist-type-caption{margin:0;font-size:12px;line-height:16px;color:var(--dsw-alias-label-tertiary);font-variant-numeric:tabular-nums}',
      '.dgui-geist-shape-row{display:flex;flex-wrap:wrap;gap:12px}',
      '.dgui-geist-shape{flex:1 1 120px;min-width:0;padding:16px;border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-2);font-size:12px;line-height:16px;color:var(--dsw-alias-label-secondary)}',
      '.dgui-geist-shape-sm{border-radius:6px;box-shadow:var(--dsw-shadow-lv1)}',
      '.dgui-geist-shape-md{border-radius:8px;box-shadow:var(--dsw-shadow-lv2)}',
      '.dgui-geist-shape-lg{border-radius:12px;box-shadow:var(--dsw-shadow-lv3)}',
      ...swatchCss,
    ].join('\n');

    const COPY = {
      en: {
        title: 'Geist Theme',
        description: 'Geist palette, typography, radii, and shadows across DSH. Saved in this browser.',
        lede: 'The interface is drawn from the Geist color scales, type roles, radii, and layered shadows. Blue is reserved for interaction and state; everything else stays neutral.',
        paletteTitle: 'Palette',
        typeTitle: 'Typography',
        shapeTitle: 'Shape and depth',
        headingSample: 'Deploy faster, with less to review',
        bodySample: 'Geist Sans carries prose, labels, and controls. Geist Mono is reserved for code and identifiers.',
        captionSample: 'Caption · tabular numbers 0123456789',
      },
      zh: {
        title: 'Geist 主题',
        description: 'Geist 色板、字体排印、圆角与阴影，应用于整个 DSH 界面。设置保存在当前浏览器中。',
        lede: '界面由 Geist 色阶、字体角色、圆角与分层阴影绘制。蓝色仅用于交互与状态，其余保持中性。',
        paletteTitle: '色板',
        typeTitle: '字体排印',
        shapeTitle: '形状与层次',
        headingSample: '更快部署，更少审查',
        bodySample: 'Geist Sans 承载正文、标签与控件；Geist Mono 仅用于代码与标识符。',
        captionSample: '说明文字 · 等宽数字 0123456789',
      },
    };

    const STORAGE_KEY = 'dsh-geist-theme:enabled';
    function readEnabled() {
      try {
        const v = globalThis.localStorage && globalThis.localStorage.getItem(STORAGE_KEY);
        if (v === '0') return false;
        if (v === '1') return true;
      } catch { /* storage unavailable: default on */ }
      return true;
    }
    function writeEnabled(next) {
      try {
        if (globalThis.localStorage) globalThis.localStorage.setItem(STORAGE_KEY, next ? '1' : '0');
      } catch { /* in-memory state still applies for this session */ }
    }

    let enabled = readEnabled();
    const listeners = new Set();
    let localeService;
    function setEnabled(next) {
      if (next === enabled) return;
      enabled = next;
      writeEnabled(next);
      for (const fn of [...listeners]) fn();
    }
    function useEnabled() {
      const [, bump] = React.useState(0);
      React.useEffect(() => {
        const fn = () => bump((x) => x + 1);
        listeners.add(fn);
        let offLocale;
        try {
          if (localeService && localeService.subscribe) offLocale = localeService.subscribe(fn);
        } catch { /* locale live-refresh is best-effort */ }
        return () => { listeners.delete(fn); if (offLocale) offLocale(); };
      }, []);
      return enabled;
    }
    function copy() {
      let id = 'en';
      try {
        const snap = localeService && (localeService.getLocale ? localeService.getLocale() : localeService.getSnapshot ? localeService.getSnapshot() : undefined);
        const raw = typeof snap === 'string' ? snap : snap && (snap.active || snap.id || snap.locale || snap.language);
        if (typeof raw === 'string' && raw.toLowerCase().startsWith('zh')) id = 'zh';
      } catch { /* fall back to English */ }
      return COPY[id];
    }

    function GeistStyle() {
      const on = useEnabled();
      return [
        h('style', { key: 'surface', 'data-geist-theme-surface': '' }, ROW_CSS + '\n' + SURFACE_CSS),
        on ? h('style', { key: 'theme', 'data-geist-theme': '' }, THEME_CSS) : null,
      ];
    }

    function geistSwitch(id, titleId, descId, on) {
      return h('button', {
        id,
        type: 'button',
        role: 'switch',
        'aria-checked': on,
        'aria-labelledby': titleId,
        'aria-describedby': descId,
        className: 'dgui-geist-switch',
        onClick: () => setEnabled(!enabled),
      },
        h('span', { className: 'dgui-geist-switch-track' },
          h('span', { className: 'dgui-geist-switch-thumb' })));
    }

    function GeistSettingsPage() {
      const on = useEnabled();
      const c = copy();
      const scaleRows = SCALES.map(([name]) =>
        h('div', { className: 'dgui-geist-scale-row', key: name, role: 'img', 'aria-label': name },
          h('span', { className: 'dgui-geist-scale-name', 'aria-hidden': true }, name),
          Array.from({ length: 10 }, (_, i) =>
            h('span', { key: i, className: `dgui-geist-sw dgui-geist-sw-${name}-${(i + 1) * 100}`, 'aria-hidden': true }))));
      return h('div', { className: 'dgui-geist-page' },
        h('div', { className: 'dgui-geist-section' },
          h('h1', { className: 'dgui-geist-page-title' }, c.title),
          h('p', { className: 'dgui-geist-page-lede' }, c.lede)),
        h('div', { className: 'dgui-geist-card' },
          h('div', { className: 'dgui-geist-row' },
            h('label', { className: 'dgui-geist-row-text', htmlFor: 'dgui-geist-page-switch' },
              h('div', { className: 'dgui-geist-row-title', id: 'dgui-geist-page-title' }, c.title),
              h('div', { className: 'dgui-geist-row-desc', id: 'dgui-geist-page-desc' }, c.description)),
            geistSwitch('dgui-geist-page-switch', 'dgui-geist-page-title', 'dgui-geist-page-desc', on))),
        h('section', { className: 'dgui-geist-section', 'aria-labelledby': 'dgui-geist-palette-title' },
          h('h2', { className: 'dgui-geist-section-title', id: 'dgui-geist-palette-title' }, c.paletteTitle),
          scaleRows),
        h('section', { className: 'dgui-geist-section', 'aria-labelledby': 'dgui-geist-type-title' },
          h('h2', { className: 'dgui-geist-section-title', id: 'dgui-geist-type-title' }, c.typeTitle),
          h('p', { className: 'dgui-geist-type-heading' }, c.headingSample),
          h('p', { className: 'dgui-geist-type-body' }, c.bodySample),
          h('p', { className: 'dgui-geist-type-caption' }, c.captionSample)),
        h('section', { className: 'dgui-geist-section', 'aria-labelledby': 'dgui-geist-shape-title' },
          h('h2', { className: 'dgui-geist-section-title', id: 'dgui-geist-shape-title' }, c.shapeTitle),
          h('div', { className: 'dgui-geist-shape-row' },
            h('div', { className: 'dgui-geist-shape dgui-geist-shape-sm' }, '6px · shadow-1'),
            h('div', { className: 'dgui-geist-shape dgui-geist-shape-md' }, '8px · shadow-2'),
            h('div', { className: 'dgui-geist-shape dgui-geist-shape-lg' }, '12px · shadow-3'))));
    }

    // Geist-style nav glyph: 16px grid, 1.5px stroke, currentColor,
    // half-disc for light/dark. Decorative beside its text label.
    function GeistNavIcon() {
      return h('svg', {
        width: 16, height: 16, viewBox: '0 0 16 16', 'aria-hidden': true, focusable: 'false',
        style: { display: 'block', flex: '0 0 auto' },
      },
        h('circle', { cx: 8, cy: 8, r: 6, fill: 'none', stroke: 'currentColor', strokeWidth: 1.5 }),
        h('path', { d: 'M8 2a6 6 0 0 1 0 12z', fill: 'currentColor' }));
    }

    return {
      inject: ['slots', 'theme'],
      apply(ctx) {
        try { localeService = ctx.get ? ctx.get('locale') : undefined; } catch { localeService = undefined; }

        const theme = ctx.theme || (ctx.get ? ctx.get('theme') : undefined);
        let disposeTokens = null;
        const applyLayer = () => {
          if (enabled && theme && !disposeTokens) {
            disposeTokens = theme.overrideTokens('dsh-geist-theme', TOKENS);
          } else if (!enabled && disposeTokens) {
            disposeTokens();
            disposeTokens = null;
          }
        };
        ctx.effect(() => {
          applyLayer();
          listeners.add(applyLayer);
          return () => {
            listeners.delete(applyLayer);
            if (disposeTokens) { disposeTokens(); disposeTokens = null; }
          };
        }, 'dsh-geist-theme: token layer');

        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay', id: 'dsh-geist-theme-style', order: 90,
        }, GeistStyle));

        ctx.slots.inject('settings.section', () => ctx.slots.register({
          name: 'settings.section', id: 'dsh-geist-theme', order: 90,
          label: () => copy().title,
        }, GeistSettingsPage));

        ctx.slots.inject('settings.section.icon', () => ctx.slots.register({
          name: 'settings.section.icon', id: 'dsh-geist-theme', order: 90,
        }, GeistNavIcon));
      },
    };
  },
});
