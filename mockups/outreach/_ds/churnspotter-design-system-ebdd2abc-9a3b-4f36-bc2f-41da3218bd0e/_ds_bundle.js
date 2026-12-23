/* @ds-bundle: {"format":4,"namespace":"ChurnSpotterDesignSystem_ebdd2a","components":[{"name":"LivePill","sourcePath":"components/brand/LivePill.jsx"},{"name":"Logo","sourcePath":"components/brand/Logo.jsx"},{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Icon","sourcePath":"components/core/Icon.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"MetricCard","sourcePath":"components/core/MetricCard.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"Dialog","sourcePath":"components/feedback/Dialog.jsx"},{"name":"EmptyState","sourcePath":"components/feedback/EmptyState.jsx"},{"name":"NudgePreview","sourcePath":"components/feedback/NudgePreview.jsx"},{"name":"Toast","sourcePath":"components/feedback/Toast.jsx"},{"name":"Tooltip","sourcePath":"components/feedback/Tooltip.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"SegmentedControl","sourcePath":"components/forms/SegmentedControl.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"Textarea","sourcePath":"components/forms/Textarea.jsx"},{"name":"SidebarNav","sourcePath":"components/navigation/SidebarNav.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"},{"name":"TopBar","sourcePath":"components/navigation/TopBar.jsx"},{"name":"RiskBadge","sourcePath":"components/risk/RiskBadge.jsx"},{"name":"RiskDistributionBar","sourcePath":"components/risk/RiskDistributionBar.jsx"},{"name":"RiskMeter","sourcePath":"components/risk/RiskMeter.jsx"},{"name":"SessionRow","sourcePath":"components/risk/SessionRow.jsx"}],"sourceHashes":{"components/brand/LivePill.jsx":"f792d35cbab3","components/brand/Logo.jsx":"0c06c4931e52","components/core/Badge.jsx":"3c05ca150190","components/core/Button.jsx":"8e5654cf0594","components/core/Card.jsx":"9636b87a156d","components/core/Icon.jsx":"f7a6a6d18e17","components/core/IconButton.jsx":"58ea247e163b","components/core/MetricCard.jsx":"c92d9fd34250","components/core/Tag.jsx":"6254edab9881","components/feedback/Dialog.jsx":"2fc657a03d26","components/feedback/EmptyState.jsx":"0c81b9c35d6f","components/feedback/NudgePreview.jsx":"a0b334610d15","components/feedback/Toast.jsx":"5935d54f1059","components/feedback/Tooltip.jsx":"363280b1c84e","components/forms/Checkbox.jsx":"13348ec71445","components/forms/Input.jsx":"a53e4c9f1133","components/forms/SegmentedControl.jsx":"61f6bb2bc3a4","components/forms/Select.jsx":"bc43a2f0c385","components/forms/Switch.jsx":"f9e03789fd70","components/forms/Textarea.jsx":"cdb76edaae53","components/navigation/SidebarNav.jsx":"666604baf31b","components/navigation/Tabs.jsx":"98a58f6cfdcf","components/navigation/TopBar.jsx":"055acb031122","components/risk/RiskBadge.jsx":"7d03a857cbe5","components/risk/RiskDistributionBar.jsx":"0db2e0260581","components/risk/RiskMeter.jsx":"9c91211aaf5e","components/risk/SessionRow.jsx":"181d6505457f","ui_kits/app/AppShell.jsx":"4de95113a7a9","ui_kits/app/Dashboard.jsx":"097bee6ee7c0","ui_kits/app/LiveSessions.jsx":"11c6269ba0bd","ui_kits/app/NudgeEditor.jsx":"3649bbb0a841","ui_kits/app/Performance.jsx":"16a4ca21e4db","ui_kits/app/data.js":"94e00dfa9592","ui_kits/marketing/Landing.jsx":"333b322aa8e3","ui_kits/marketing/Pricing.jsx":"b109e07d4f36"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.ChurnSpotterDesignSystem_ebdd2a = window.ChurnSpotterDesignSystem_ebdd2a || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/brand/LivePill.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function LivePill({
  children = "Live",
  paused = false,
  size = "md",
  style,
  ...rest
}) {
  const pad = size === "sm" ? "4px 10px 4px 8px" : "6px 14px 6px 11px";
  const fs = size === "sm" ? "var(--body-xs)" : "var(--body-sm)";
  const dot = size === "sm" ? 6 : 8;
  return /*#__PURE__*/React.createElement("span", _extends({}, rest, {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "var(--space-4)",
      background: paused ? "var(--status-paused-bg)" : "var(--status-live-bg)",
      color: paused ? "var(--status-paused-fg)" : "var(--status-live-fg)",
      borderRadius: "var(--radius-pill)",
      padding: pad,
      fontFamily: "var(--font-sans)",
      fontWeight: 700,
      fontSize: fs,
      letterSpacing: "-0.01em",
      ...style
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      width: dot,
      height: dot,
      borderRadius: 99,
      background: paused ? "var(--ink-600)" : "var(--mint-600)",
      animation: paused ? "none" : "cs-pulse var(--dur-pulse) var(--ease-in-out) infinite"
    }
  }), paused ? "Paused" : children);
}
Object.assign(__ds_scope, { LivePill });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/LivePill.jsx", error: String((e && e.message) || e) }); }

// components/brand/Logo.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const LOGO_SRC = {
  wordmarkLight: "wordmark-white",
  wordmarkDark: "wordmark-ink"
};
function Logo({
  variant = "wordmark",
  tone = "light",
  height,
  assetBase = "/assets",
  style,
  ...rest
}) {
  const dark = tone === "dark";
  if (variant === "mark") {
    const h = height || 28;
    return /*#__PURE__*/React.createElement("img", _extends({}, rest, {
      alt: "ChurnSpotter",
      src: assetBase + (dark ? "/mark-sparkles-ink.png" : "/mark-sparkles-white.png"),
      style: {
        height: h,
        width: "auto",
        display: "block",
        ...style
      }
    }));
  }
  if (variant === "tile") {
    const h = height || 40;
    return /*#__PURE__*/React.createElement("img", _extends({}, rest, {
      alt: "ChurnSpotter",
      src: assetBase + "/app-icon-ink.png",
      style: {
        height: h,
        width: h,
        borderRadius: "var(--radius-app-icon)",
        display: "block",
        ...style
      }
    }));
  }
  if (variant === "lockup") {
    const h = height || 26;
    return /*#__PURE__*/React.createElement("span", _extends({}, rest, {
      style: {
        display: "inline-flex",
        alignItems: "center",
        gap: "var(--space-5)",
        ...style
      }
    }), /*#__PURE__*/React.createElement("img", {
      alt: "",
      src: assetBase + (dark ? "/mark-sparkles-ink.png" : "/mark-sparkles-white.png"),
      style: {
        height: h * 0.92,
        width: "auto",
        display: "block"
      }
    }), /*#__PURE__*/React.createElement("img", {
      alt: "ChurnSpotter",
      src: assetBase + (dark ? "/logo-wordmark-ink.png" : "/logo-wordmark-white.png"),
      style: {
        height: h,
        width: "auto",
        display: "block"
      }
    }));
  }
  const h = height || 22;
  return /*#__PURE__*/React.createElement("img", _extends({}, rest, {
    alt: "ChurnSpotter",
    src: assetBase + (dark ? "/logo-wordmark-ink.png" : "/logo-wordmark-white.png"),
    style: {
      height: h,
      width: "auto",
      display: "block",
      ...style
    }
  }));
}
Object.assign(__ds_scope, { Logo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Logo.jsx", error: String((e && e.message) || e) }); }

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const badgeTones = {
  neutral: {
    background: "var(--paper-100)",
    color: "var(--ink-300)"
  },
  ink: {
    background: "var(--ink-050)",
    color: "var(--paper-000)"
  },
  live: {
    background: "var(--status-live-bg)",
    color: "var(--status-live-fg)"
  },
  paused: {
    background: "var(--status-paused-bg)",
    color: "var(--status-paused-fg)"
  },
  positive: {
    background: "var(--mint-100)",
    color: "var(--mint-800)"
  },
  warning: {
    background: "var(--amber-100)",
    color: "var(--amber-800)"
  },
  danger: {
    background: "var(--status-danger-bg)",
    color: "var(--status-danger-fg)"
  }
};
function Badge({
  children,
  tone = "neutral",
  dot = false,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({}, rest, {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "var(--space-3)",
      padding: dot ? "3px 10px 3px 8px" : "3px 10px",
      borderRadius: "var(--radius-pill)",
      fontFamily: "var(--font-sans)",
      fontSize: "var(--body-xs)",
      fontWeight: 700,
      letterSpacing: "0.06em",
      textTransform: "uppercase",
      ...badgeTones[tone],
      ...style
    }
  }), dot ? /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: 99,
      background: "currentColor",
      opacity: .85
    }
  }) : null, children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Card({
  children,
  title,
  action,
  eyebrow,
  padding = "var(--gutter-card)",
  inverse = false,
  hard = false,
  style,
  bodyStyle,
  ...rest
}) {
  const line = inverse ? "var(--border-inverse)" : "var(--border-subtle)";
  return /*#__PURE__*/React.createElement("section", _extends({}, rest, {
    style: {
      background: inverse ? "var(--surface-inverse)" : "var(--surface-card)",
      border: "1px solid " + line,
      borderRadius: "var(--radius-lg)",
      boxShadow: hard ? "var(--shadow-hard)" : "var(--shadow-sm)",
      color: inverse ? "var(--text-on-inverse)" : "var(--text-body)",
      display: "flex",
      flexDirection: "column",
      minWidth: 0,
      ...style
    }
  }), title || action || eyebrow ? /*#__PURE__*/React.createElement("header", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "var(--space-6)",
      padding: "14px " + padding,
      borderBottom: "1px solid " + line
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 3,
      minWidth: 0
    }
  }, eyebrow ? /*#__PURE__*/React.createElement("span", {
    className: "cs-label",
    style: {
      color: inverse ? "var(--ink-700)" : "var(--text-muted)"
    }
  }, eyebrow) : null, title ? /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: "var(--h4)",
      color: inverse ? "var(--text-on-inverse)" : "var(--text-heading)"
    }
  }, title) : null), action) : null, /*#__PURE__*/React.createElement("div", {
    style: {
      padding,
      minWidth: 0,
      ...bodyStyle
    }
  }, children));
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Icon.jsx
try { (() => {
/* Thin wrapper over the Lucide CDN global (window.lucide). Stroke icons on the
   24px grid at 1.75 weight. Falls back to a neutral square if the CDN is absent. */
const toPascal = n => n.split(/[-_ ]/).map(s => s.charAt(0).toUpperCase() + s.slice(1)).join("");
function Icon({
  name,
  size = 16,
  strokeWidth,
  color = "currentColor",
  style,
  ...rest
}) {
  const sw = strokeWidth ?? (size <= 14 ? 2 : 1.75);
  const lucide = typeof window !== "undefined" ? window.lucide : null;
  const key = toPascal(name);
  const node = lucide ? lucide.icons && lucide.icons[key] || lucide[key] || null : null;
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: sw,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
    style: {
      display: "block",
      flex: "none",
      ...style
    },
    ...rest
  };
  if (!node) return /*#__PURE__*/React.createElement("svg", common, /*#__PURE__*/React.createElement("rect", {
    x: "4",
    y: "4",
    width: "16",
    height: "16",
    rx: "3"
  }));
  /* Lucide UMD shape: ["svg", attrs, [[tag, attrs], …]] */
  const children = Array.isArray(node) ? Array.isArray(node[2]) ? node[2] : node.filter(Array.isArray) : Array.isArray(node.children) ? node.children : [];
  const parts = children.filter(c => Array.isArray(c) && typeof c[0] === "string");
  if (!parts.length) return /*#__PURE__*/React.createElement("svg", common, /*#__PURE__*/React.createElement("rect", {
    x: "4",
    y: "4",
    width: "16",
    height: "16",
    rx: "3"
  }));
  return /*#__PURE__*/React.createElement("svg", common, parts.map(([tag, attrs], i) => React.createElement(tag, {
    key: i,
    ...(attrs || {})
  })));
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Icon.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const buttonBase = {
  fontFamily: "var(--font-sans)",
  fontWeight: 600,
  letterSpacing: "-0.01em",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "var(--space-3)",
  borderRadius: "var(--radius-md)",
  border: "1px solid transparent",
  cursor: "pointer",
  transition: "background var(--dur-fast) var(--ease-out), color var(--dur-fast) var(--ease-out), transform var(--dur-instant) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out)",
  whiteSpace: "nowrap",
  textDecoration: "none"
};
const buttonSizes = {
  sm: {
    height: 30,
    padding: "0 12px",
    fontSize: "var(--body-sm)"
  },
  md: {
    height: 38,
    padding: "0 16px",
    fontSize: "var(--body-md)"
  },
  lg: {
    height: 46,
    padding: "0 22px",
    fontSize: "var(--body-lg)"
  }
};
const buttonVariants = {
  primary: {
    background: "var(--ink-050)",
    color: "var(--paper-000)"
  },
  accent: {
    background: "var(--mint-300)",
    color: "var(--ink-050)"
  },
  secondary: {
    background: "var(--paper-000)",
    color: "var(--ink-050)",
    borderColor: "var(--border-default)"
  },
  ghost: {
    background: "transparent",
    color: "var(--ink-050)"
  },
  inverse: {
    background: "var(--paper-000)",
    color: "var(--ink-050)"
  },
  danger: {
    background: "var(--magenta-800)",
    color: "var(--paper-000)"
  }
};
const buttonHovers = {
  primary: {
    background: "var(--ink-300)"
  },
  accent: {
    background: "var(--mint-400)"
  },
  secondary: {
    background: "var(--surface-sunken)"
  },
  ghost: {
    background: "var(--surface-sunken)"
  },
  inverse: {
    background: "var(--paper-200)"
  },
  danger: {
    background: "var(--magenta-600)"
  }
};
function Button({
  children,
  variant = "primary",
  size = "md",
  icon,
  iconRight,
  hard = false,
  fullWidth = false,
  disabled = false,
  as = "button",
  style,
  iconSize,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const [press, setPress] = React.useState(false);
  const Tag = as;
  const glyph = size === "lg" ? 18 : size === "sm" ? 14 : 16;
  const s = {
    ...buttonBase,
    ...buttonSizes[size],
    ...buttonVariants[variant],
    ...(hover && !disabled ? buttonHovers[variant] : null),
    width: fullWidth ? "100%" : undefined,
    boxShadow: hard && !disabled ? press ? "1px 1px 0 var(--ink-050)" : "var(--shadow-hard)" : undefined,
    transform: press && !disabled ? hard ? "translate(2px,2px)" : "scale(var(--press-scale))" : undefined,
    ...(disabled ? {
      background: "var(--paper-200)",
      color: "var(--text-subtle)",
      borderColor: "transparent",
      cursor: "not-allowed",
      boxShadow: "none"
    } : null),
    ...style
  };
  return /*#__PURE__*/React.createElement(Tag, _extends({}, rest, {
    disabled: Tag === "button" ? disabled : undefined,
    style: s,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setPress(false);
    },
    onMouseDown: () => setPress(true),
    onMouseUp: () => setPress(false)
  }), icon ? typeof icon === "string" ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: iconSize || glyph
  }) : icon : null, children, iconRight ? typeof iconRight === "string" ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: iconRight,
    size: iconSize || glyph
  }) : iconRight : null);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const iconButtonBoxes = {
  sm: 28,
  md: 34,
  lg: 40
};
const iconButtonGlyphs = {
  sm: 14,
  md: 16,
  lg: 20
};
function IconButton({
  icon,
  label,
  size = "md",
  variant = "ghost",
  active = false,
  disabled = false,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const box = iconButtonBoxes[size];
  const tone = variant === "solid" ? {
    background: "var(--ink-050)",
    color: "var(--paper-000)",
    borderColor: "var(--ink-050)"
  } : variant === "outline" ? {
    background: "var(--paper-000)",
    color: "var(--ink-050)",
    borderColor: "var(--border-default)"
  } : {
    background: "transparent",
    color: "var(--ink-300)",
    borderColor: "transparent"
  };
  return /*#__PURE__*/React.createElement("button", _extends({}, rest, {
    "aria-label": label,
    disabled: disabled,
    title: label,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      width: box,
      height: box,
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      borderRadius: "var(--radius-md)",
      border: "1px solid transparent",
      cursor: disabled ? "not-allowed" : "pointer",
      transition: "background var(--dur-fast) var(--ease-out), color var(--dur-fast) var(--ease-out)",
      ...tone,
      ...(active ? {
        background: "var(--ink-050)",
        color: "var(--paper-000)"
      } : null),
      ...(hover && !disabled && !active ? {
        background: "var(--surface-sunken)",
        color: "var(--ink-050)"
      } : null),
      ...(disabled ? {
        color: "var(--text-subtle)",
        background: "transparent"
      } : null),
      ...style
    }
  }), typeof icon === "string" ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: iconButtonGlyphs[size]
  }) : icon);
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/core/MetricCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function MetricCard({
  label,
  value,
  delta,
  deltaTone,
  caption,
  icon,
  accent = false,
  style,
  ...rest
}) {
  const up = typeof delta === "string" && delta.trim().startsWith("+");
  const tone = deltaTone || (up ? "positive" : delta ? "negative" : "neutral");
  const deltaColor = tone === "positive" ? "var(--mint-600)" : tone === "negative" ? "var(--magenta-600)" : "var(--text-muted)";
  return /*#__PURE__*/React.createElement("div", _extends({}, rest, {
    style: {
      background: accent ? "var(--surface-accent)" : "var(--surface-card)",
      border: "1px solid " + (accent ? "transparent" : "var(--border-subtle)"),
      borderRadius: "var(--radius-lg)",
      boxShadow: accent ? "none" : "var(--shadow-sm)",
      padding: "var(--gutter-card)",
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-5)",
      minWidth: 0,
      ...style
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "var(--space-4)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "cs-label",
    style: {
      color: accent ? "var(--mint-800)" : "var(--text-muted)"
    }
  }, label), icon ? /*#__PURE__*/React.createElement("span", {
    style: {
      color: accent ? "var(--mint-800)" : "var(--text-subtle)"
    }
  }, typeof icon === "string" ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 16
  }) : icon) : null), /*#__PURE__*/React.createElement("span", {
    className: "cs-metric",
    style: {
      fontSize: "var(--metric-md)",
      fontWeight: 700,
      lineHeight: 1
    }
  }, value), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "baseline",
      gap: "var(--space-4)",
      minHeight: 16
    }
  }, delta ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: "var(--body-sm)",
      fontWeight: 500,
      color: deltaColor
    }
  }, delta) : null, caption ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--body-xs)",
      color: accent ? "var(--mint-800)" : "var(--text-subtle)"
    }
  }, caption) : null));
}
Object.assign(__ds_scope, { MetricCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/MetricCard.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Tag({
  children,
  onRemove,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({}, rest, {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "var(--space-4)",
      padding: "4px 6px 4px 10px",
      borderRadius: "var(--radius-sm)",
      border: "1px solid var(--border-subtle)",
      background: "var(--paper-000)",
      fontFamily: "var(--font-mono)",
      fontSize: "var(--body-xs)",
      color: "var(--ink-300)",
      ...style
    }
  }), children, onRemove ? /*#__PURE__*/React.createElement("button", {
    onClick: onRemove,
    "aria-label": "Remove",
    style: {
      border: 0,
      background: "transparent",
      padding: 0,
      display: "flex",
      cursor: "pointer",
      color: "var(--text-subtle)"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "x",
    size: 12
  })) : /*#__PURE__*/React.createElement("span", {
    style: {
      width: 2
    }
  }));
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Dialog.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Dialog({
  open = true,
  title,
  description,
  children,
  footer,
  onClose,
  width = 460,
  style,
  ...rest
}) {
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      background: "rgba(11,11,11,.28)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "var(--space-9)",
      zIndex: 40
    },
    onClick: onClose
  }, /*#__PURE__*/React.createElement("div", _extends({}, rest, {
    role: "dialog",
    "aria-modal": "true",
    onClick: e => e.stopPropagation(),
    style: {
      width,
      maxWidth: "100%",
      background: "var(--surface-card)",
      border: "1px solid var(--border-subtle)",
      borderRadius: "var(--radius-xl)",
      boxShadow: "var(--shadow-pop)",
      animation: "cs-rise var(--dur-base) var(--ease-out)",
      ...style
    }
  }), /*#__PURE__*/React.createElement("header", {
    style: {
      display: "flex",
      alignItems: "flex-start",
      gap: "var(--space-6)",
      padding: "20px 20px 0"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: "flex",
      flexDirection: "column",
      gap: 6
    }
  }, title ? /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: "var(--h3)"
    }
  }, title) : null, description ? /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: "var(--body-md)",
      color: "var(--text-muted)"
    }
  }, description) : null), onClose ? /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
    icon: "x",
    label: "Close",
    size: "sm",
    onClick: onClose
  }) : null), children ? /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "16px 20px 0"
    }
  }, children) : null, /*#__PURE__*/React.createElement("footer", {
    style: {
      display: "flex",
      justifyContent: "flex-end",
      gap: "var(--space-5)",
      padding: 20
    }
  }, footer)));
}
Object.assign(__ds_scope, { Dialog });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Dialog.jsx", error: String((e && e.message) || e) }); }

// components/feedback/EmptyState.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function EmptyState({
  icon = "radar",
  title,
  description,
  action,
  compact = false,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({}, rest, {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: "var(--space-5)",
      textAlign: "center",
      padding: compact ? "var(--space-9) var(--space-8)" : "var(--space-12) var(--space-9)",
      ...style
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 42,
      height: 42,
      borderRadius: "var(--radius-md)",
      background: "var(--surface-sunken)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "var(--ink-500)"
    }
  }, typeof icon === "string" ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 20
  }) : icon), title ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--h4)",
      fontWeight: 700,
      letterSpacing: "-0.02em",
      color: "var(--text-heading)"
    }
  }, title) : null, description ? /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      maxWidth: 380,
      fontSize: "var(--body-sm)",
      color: "var(--text-muted)",
      lineHeight: "var(--body-leading)"
    }
  }, description) : null, action ? /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 4
    }
  }, action) : null);
}
Object.assign(__ds_scope, { EmptyState });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/EmptyState.jsx", error: String((e && e.message) || e) }); }

// components/feedback/NudgePreview.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const NUDGE_ACCENT = {
  LOW: "var(--mint-300)",
  MEDIUM: "var(--amber-500)",
  HIGH: "var(--magenta-500)"
};

/* The shopper-facing overlay the merchant customizes. Rendered here as a static
   preview inside the merchant admin, or over a storefront mock. */
function NudgePreview({
  headline = "Anything you're still deciding on?",
  body = "Free shipping is already in your cart.",
  cta = "Keep shopping",
  level = "LOW",
  placement = "bottom-right",
  theme = "ink",
  dismissible = true,
  width = 320,
  style,
  ...rest
}) {
  const dark = theme === "ink";
  const accent = NUDGE_ACCENT[String(level).toUpperCase()] || NUDGE_ACCENT.LOW;
  return /*#__PURE__*/React.createElement("div", _extends({}, rest, {
    style: {
      width,
      background: dark ? "var(--ink-050)" : "var(--paper-000)",
      color: dark ? "var(--text-on-inverse)" : "var(--text-heading)",
      border: "1px solid " + (dark ? "var(--ink-400)" : "var(--ink-050)"),
      borderRadius: "var(--radius-lg)",
      boxShadow: dark ? "var(--shadow-hard-mint)" : "var(--shadow-hard)",
      padding: "16px 18px",
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-5)",
      position: "relative",
      animation: "cs-rise var(--dur-slow) var(--ease-snap)",
      ...style
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      left: 18,
      top: 0,
      width: 34,
      height: 3,
      background: accent,
      borderRadius: "0 0 3px 3px"
    }
  }), dismissible ? /*#__PURE__*/React.createElement("button", {
    "aria-label": "Dismiss",
    style: {
      position: "absolute",
      top: 12,
      right: 12,
      border: 0,
      background: "transparent",
      padding: 0,
      cursor: "pointer",
      color: dark ? "var(--ink-700)" : "var(--text-subtle)"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "x",
    size: 14
  })) : null, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--h4)",
      fontWeight: 700,
      letterSpacing: "-0.02em",
      lineHeight: 1.25,
      paddingRight: 22
    }
  }, headline), body ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--body-sm)",
      lineHeight: "var(--body-leading)",
      color: dark ? "var(--text-on-inverse-muted)" : "var(--text-muted)"
    }
  }, body) : null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-5)",
      marginTop: 2
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      height: 34,
      padding: "0 14px",
      borderRadius: "var(--radius-md)",
      background: dark ? "var(--paper-000)" : "var(--ink-050)",
      color: dark ? "var(--ink-050)" : "var(--paper-000)",
      fontSize: "var(--body-sm)",
      fontWeight: 600
    }
  }, cta), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: 10,
      color: dark ? "var(--ink-600)" : "var(--text-subtle)"
    }
  }, placement)));
}
Object.assign(__ds_scope, { NudgePreview });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/NudgePreview.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Toast.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const toastTone = {
  neutral: {
    icon: "info",
    color: "var(--paper-000)"
  },
  success: {
    icon: "check",
    color: "var(--mint-300)"
  },
  warning: {
    icon: "triangle-alert",
    color: "var(--amber-500)"
  },
  danger: {
    icon: "octagon-alert",
    color: "var(--pink-500)"
  }
};
function Toast({
  children,
  tone = "neutral",
  action,
  onDismiss,
  style,
  ...rest
}) {
  const t = toastTone[tone] || toastTone.neutral;
  return /*#__PURE__*/React.createElement("div", _extends({}, rest, {
    role: "status",
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "var(--space-5)",
      background: "var(--ink-050)",
      color: "var(--text-on-inverse)",
      border: "1px solid var(--ink-400)",
      borderRadius: "var(--radius-md)",
      padding: "10px 12px 10px 14px",
      boxShadow: "var(--shadow-lg)",
      fontSize: "var(--body-sm)",
      animation: "cs-rise var(--dur-base) var(--ease-out)",
      ...style
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      color: t.color
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: t.icon,
    size: 16
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }, children), action, onDismiss ? /*#__PURE__*/React.createElement("button", {
    onClick: onDismiss,
    "aria-label": "Dismiss",
    style: {
      border: 0,
      background: "transparent",
      color: "var(--ink-700)",
      cursor: "pointer",
      display: "flex",
      padding: 2
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "x",
    size: 14
  })) : null);
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Toast.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Tooltip.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Tooltip({
  children,
  content,
  side = "top",
  style,
  ...rest
}) {
  const [open, setOpen] = React.useState(false);
  const pos = side === "top" ? {
    bottom: "calc(100% + 6px)",
    left: "50%",
    transform: "translateX(-50%)"
  } : side === "bottom" ? {
    top: "calc(100% + 6px)",
    left: "50%",
    transform: "translateX(-50%)"
  } : side === "left" ? {
    right: "calc(100% + 6px)",
    top: "50%",
    transform: "translateY(-50%)"
  } : {
    left: "calc(100% + 6px)",
    top: "50%",
    transform: "translateY(-50%)"
  };
  return /*#__PURE__*/React.createElement("span", _extends({}, rest, {
    style: {
      position: "relative",
      display: "inline-flex",
      ...style
    },
    onMouseEnter: () => setOpen(true),
    onMouseLeave: () => setOpen(false),
    onFocus: () => setOpen(true),
    onBlur: () => setOpen(false)
  }), children, open ? /*#__PURE__*/React.createElement("span", {
    role: "tooltip",
    style: {
      position: "absolute",
      ...pos,
      zIndex: 30,
      whiteSpace: "nowrap",
      background: "var(--ink-050)",
      color: "var(--paper-000)",
      borderRadius: "var(--radius-sm)",
      padding: "5px 9px",
      fontFamily: "var(--font-sans)",
      fontSize: "var(--body-xs)",
      fontWeight: 500,
      boxShadow: "var(--shadow-md)",
      animation: "cs-rise var(--dur-fast) var(--ease-out)"
    }
  }, content) : null);
}
Object.assign(__ds_scope, { Tooltip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Tooltip.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Checkbox({
  checked = false,
  indeterminate = false,
  onChange,
  label,
  description,
  disabled = false,
  style,
  ...rest
}) {
  const on = checked || indeterminate;
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: "flex",
      alignItems: description ? "flex-start" : "center",
      gap: "var(--space-5)",
      cursor: disabled ? "not-allowed" : "pointer",
      ...style
    }
  }, /*#__PURE__*/React.createElement("button", _extends({}, rest, {
    type: "button",
    role: "checkbox",
    "aria-checked": indeterminate ? "mixed" : checked,
    disabled: disabled,
    onClick: () => !disabled && onChange && onChange(!checked),
    style: {
      width: 18,
      height: 18,
      flex: "none",
      borderRadius: "var(--radius-xs)",
      border: "1px solid " + (on ? "var(--ink-050)" : "var(--border-default)"),
      background: disabled ? "var(--paper-200)" : on ? "var(--ink-050)" : "var(--paper-000)",
      color: "var(--paper-000)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: disabled ? "not-allowed" : "pointer",
      transition: "background var(--dur-fast) var(--ease-out), border-color var(--dur-fast) var(--ease-out)"
    }
  }), indeterminate ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "minus",
    size: 12,
    strokeWidth: 2.5
  }) : checked ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "check",
    size: 12,
    strokeWidth: 2.5
  }) : null), label || description ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 2,
      minWidth: 0
    }
  }, label ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--body-md)",
      color: "var(--text-heading)"
    }
  }, label) : null, description ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--body-sm)",
      color: "var(--text-muted)"
    }
  }, description) : null) : null);
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const controlBase = {
  fontFamily: "var(--font-sans)",
  fontSize: "var(--body-md)",
  color: "var(--text-heading)",
  background: "var(--paper-000)",
  border: "1px solid var(--border-default)",
  borderRadius: "var(--radius-md)",
  padding: "0 12px",
  height: 38,
  width: "100%",
  outline: "none",
  transition: "border-color var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out)"
};
function Field({
  label,
  hint,
  error,
  required,
  children,
  htmlFor
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-4)",
      minWidth: 0
    }
  }, label ? /*#__PURE__*/React.createElement("label", {
    htmlFor: htmlFor,
    className: "cs-label",
    style: {
      color: "var(--text-heading)"
    }
  }, label, required ? /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--magenta-600)"
    }
  }, " *") : null) : null, children, error ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--body-xs)",
      color: "var(--status-danger-fg)"
    }
  }, error) : hint ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--body-xs)",
      color: "var(--text-subtle)"
    }
  }, hint) : null);
}
function Input({
  label,
  hint,
  error,
  required,
  prefix,
  suffix,
  mono = false,
  style,
  id,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const inputId = id || rest.name;
  return /*#__PURE__*/React.createElement(Field, {
    label: label,
    hint: hint,
    error: error,
    required: required,
    htmlFor: inputId
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...controlBase,
      display: "flex",
      alignItems: "center",
      gap: "var(--space-4)",
      padding: "0 12px",
      borderColor: error ? "var(--status-danger-fg)" : focus ? "var(--ink-050)" : "var(--border-default)",
      boxShadow: focus ? "var(--ring-focus)" : "none",
      ...style
    }
  }, prefix ? /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--text-subtle)",
      fontSize: "var(--body-sm)",
      fontFamily: "var(--font-mono)"
    }
  }, prefix) : null, /*#__PURE__*/React.createElement("input", _extends({}, rest, {
    id: inputId,
    onFocus: e => {
      setFocus(true);
      rest.onFocus && rest.onFocus(e);
    },
    onBlur: e => {
      setFocus(false);
      rest.onBlur && rest.onBlur(e);
    },
    style: {
      flex: 1,
      minWidth: 0,
      border: 0,
      outline: "none",
      background: "transparent",
      font: "inherit",
      color: "inherit",
      height: "100%",
      fontFamily: mono ? "var(--font-mono)" : "inherit"
    }
  })), suffix ? /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--text-subtle)",
      fontSize: "var(--body-sm)",
      fontFamily: "var(--font-mono)"
    }
  }, suffix) : null));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/SegmentedControl.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function SegmentedControl({
  options = [],
  value,
  onChange,
  size = "md",
  fullWidth = false,
  style,
  ...rest
}) {
  const h = size === "sm" ? 28 : 34;
  return /*#__PURE__*/React.createElement("div", _extends({}, rest, {
    role: "tablist",
    style: {
      display: "inline-flex",
      padding: 3,
      gap: 2,
      background: "var(--surface-sunken)",
      border: "1px solid var(--border-subtle)",
      borderRadius: "var(--radius-md)",
      width: fullWidth ? "100%" : undefined,
      ...style
    }
  }), options.map(o => {
    const opt = typeof o === "string" ? {
      value: o,
      label: o
    } : o;
    const active = opt.value === value;
    return /*#__PURE__*/React.createElement("button", {
      key: opt.value,
      type: "button",
      role: "tab",
      "aria-selected": active,
      onClick: () => onChange && onChange(opt.value),
      style: {
        height: h,
        padding: "0 14px",
        flex: fullWidth ? 1 : undefined,
        border: 0,
        borderRadius: "var(--radius-sm)",
        cursor: "pointer",
        fontFamily: "var(--font-sans)",
        fontSize: size === "sm" ? "var(--body-sm)" : "var(--body-md)",
        fontWeight: 600,
        letterSpacing: "-0.01em",
        background: active ? "var(--ink-050)" : "transparent",
        color: active ? "var(--paper-000)" : "var(--text-muted)",
        transition: "background var(--dur-fast) var(--ease-out), color var(--dur-fast) var(--ease-out)"
      }
    }, opt.label);
  }));
}
Object.assign(__ds_scope, { SegmentedControl });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/SegmentedControl.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const controlBase = {
  fontFamily: "var(--font-sans)",
  fontSize: "var(--body-md)",
  color: "var(--text-heading)",
  background: "var(--paper-000)",
  border: "1px solid var(--border-default)",
  borderRadius: "var(--radius-md)",
  padding: "0 12px",
  height: 38,
  width: "100%",
  outline: "none",
  transition: "border-color var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out)"
};
function Field({
  label,
  hint,
  error,
  required,
  children,
  htmlFor
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-4)",
      minWidth: 0
    }
  }, label ? /*#__PURE__*/React.createElement("label", {
    htmlFor: htmlFor,
    className: "cs-label",
    style: {
      color: "var(--text-heading)"
    }
  }, label, required ? /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--magenta-600)"
    }
  }, " *") : null) : null, children, error ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--body-xs)",
      color: "var(--status-danger-fg)"
    }
  }, error) : hint ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--body-xs)",
      color: "var(--text-subtle)"
    }
  }, hint) : null);
}
function Select({
  label,
  hint,
  error,
  options = [],
  required,
  style,
  id,
  children,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const inputId = id || rest.name;
  return /*#__PURE__*/React.createElement(Field, {
    label: label,
    hint: hint,
    error: error,
    required: required,
    htmlFor: inputId
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex"
    }
  }, /*#__PURE__*/React.createElement("select", _extends({}, rest, {
    id: inputId,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      ...controlBase,
      appearance: "none",
      paddingRight: 34,
      cursor: "pointer",
      borderColor: error ? "var(--status-danger-fg)" : focus ? "var(--ink-050)" : "var(--border-default)",
      boxShadow: focus ? "var(--ring-focus)" : "none",
      ...style
    }
  }), children || options.map(o => {
    const opt = typeof o === "string" ? {
      value: o,
      label: o
    } : o;
    return /*#__PURE__*/React.createElement("option", {
      key: opt.value,
      value: opt.value
    }, opt.label);
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      right: 11,
      top: 11,
      color: "var(--text-muted)",
      pointerEvents: "none"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "chevron-down",
    size: 16
  }))));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Switch({
  checked = false,
  onChange,
  label,
  description,
  disabled = false,
  style,
  ...rest
}) {
  const track = {
    width: 40,
    height: 23,
    borderRadius: 99,
    padding: 2,
    display: "flex",
    alignItems: "center",
    background: disabled ? "var(--paper-200)" : checked ? "var(--mint-500)" : "var(--paper-300)",
    transition: "background var(--dur-base) var(--ease-out)",
    flex: "none",
    cursor: disabled ? "not-allowed" : "pointer",
    border: 0
  };
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: "flex",
      alignItems: description ? "flex-start" : "center",
      gap: "var(--space-5)",
      cursor: disabled ? "not-allowed" : "pointer",
      ...style
    }
  }, /*#__PURE__*/React.createElement("button", _extends({}, rest, {
    type: "button",
    role: "switch",
    "aria-checked": checked,
    disabled: disabled,
    onClick: () => !disabled && onChange && onChange(!checked),
    style: track
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 19,
      height: 19,
      borderRadius: 99,
      background: "var(--paper-000)",
      boxShadow: "var(--shadow-sm)",
      transform: checked ? "translateX(17px)" : "translateX(0)",
      transition: "transform var(--dur-base) var(--ease-snap)"
    }
  })), label || description ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 2,
      minWidth: 0
    }
  }, label ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--body-md)",
      fontWeight: 500,
      color: "var(--text-heading)"
    }
  }, label) : null, description ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--body-sm)",
      color: "var(--text-muted)"
    }
  }, description) : null) : null);
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/forms/Textarea.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const controlBase = {
  fontFamily: "var(--font-sans)",
  fontSize: "var(--body-md)",
  color: "var(--text-heading)",
  background: "var(--paper-000)",
  border: "1px solid var(--border-default)",
  borderRadius: "var(--radius-md)",
  padding: "0 12px",
  height: 38,
  width: "100%",
  outline: "none",
  transition: "border-color var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out)"
};
function Field({
  label,
  hint,
  error,
  required,
  children,
  htmlFor
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-4)",
      minWidth: 0
    }
  }, label ? /*#__PURE__*/React.createElement("label", {
    htmlFor: htmlFor,
    className: "cs-label",
    style: {
      color: "var(--text-heading)"
    }
  }, label, required ? /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--magenta-600)"
    }
  }, " *") : null) : null, children, error ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--body-xs)",
      color: "var(--status-danger-fg)"
    }
  }, error) : hint ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--body-xs)",
      color: "var(--text-subtle)"
    }
  }, hint) : null);
}
function Textarea({
  label,
  hint,
  error,
  required,
  rows = 3,
  maxLength,
  value,
  style,
  id,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const inputId = id || rest.name;
  const count = typeof value === "string" ? value.length : null;
  return /*#__PURE__*/React.createElement(Field, {
    label: label,
    hint: hint,
    error: error,
    required: required,
    htmlFor: inputId
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("textarea", _extends({}, rest, {
    id: inputId,
    rows: rows,
    maxLength: maxLength,
    value: value,
    onFocus: e => {
      setFocus(true);
      rest.onFocus && rest.onFocus(e);
    },
    onBlur: e => {
      setFocus(false);
      rest.onBlur && rest.onBlur(e);
    },
    style: {
      ...controlBase,
      height: "auto",
      padding: "10px 12px",
      lineHeight: "var(--body-leading)",
      resize: "vertical",
      borderColor: error ? "var(--status-danger-fg)" : focus ? "var(--ink-050)" : "var(--border-default)",
      boxShadow: focus ? "var(--ring-focus)" : "none",
      ...style
    }
  })), maxLength && count != null ? /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      right: 10,
      bottom: 8,
      fontFamily: "var(--font-mono)",
      fontSize: 10,
      color: "var(--text-subtle)"
    }
  }, count + "/" + maxLength) : null));
}
Object.assign(__ds_scope, { Textarea });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Textarea.jsx", error: String((e && e.message) || e) }); }

// components/navigation/SidebarNav.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function SidebarNav({
  items = [],
  value,
  onChange,
  header,
  footer,
  width = "var(--sidebar-width)",
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("nav", _extends({}, rest, {
    style: {
      width,
      flex: "none",
      background: "var(--surface-inverse)",
      color: "var(--text-on-inverse)",
      borderRight: "1px solid var(--border-inverse)",
      display: "flex",
      flexDirection: "column",
      padding: "var(--space-6) var(--space-5)",
      gap: "var(--space-7)",
      ...style
    }
  }), header ? /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "var(--space-3) var(--space-4)"
    }
  }, header) : null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 2,
      flex: 1
    }
  }, items.map(it => {
    if (it.section) return /*#__PURE__*/React.createElement("span", {
      key: it.section,
      className: "cs-label",
      style: {
        color: "var(--ink-600)",
        padding: "var(--space-7) var(--space-4) var(--space-3)"
      }
    }, it.section);
    const active = it.value === value;
    return /*#__PURE__*/React.createElement("button", {
      key: it.value,
      onClick: () => onChange && onChange(it.value),
      style: {
        display: "flex",
        alignItems: "center",
        gap: "var(--space-5)",
        width: "100%",
        padding: "9px 10px",
        border: 0,
        borderRadius: "var(--radius-md)",
        cursor: "pointer",
        textAlign: "left",
        fontFamily: "var(--font-sans)",
        fontSize: "var(--body-md)",
        fontWeight: active ? 600 : 500,
        background: active ? "var(--ink-300)" : "transparent",
        color: active ? "var(--paper-000)" : "var(--ink-800)",
        transition: "background var(--dur-fast) var(--ease-out), color var(--dur-fast) var(--ease-out)"
      }
    }, it.icon ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
      name: it.icon,
      size: 16
    }) : null, /*#__PURE__*/React.createElement("span", {
      style: {
        flex: 1
      }
    }, it.label), it.count != null ? /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: "var(--font-mono)",
        fontSize: 11,
        color: active ? "var(--mint-300)" : "var(--ink-700)"
      }
    }, it.count) : null);
  })), footer);
}
Object.assign(__ds_scope, { SidebarNav });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/SidebarNav.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Tabs({
  items = [],
  value,
  onChange,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({}, rest, {
    role: "tablist",
    style: {
      display: "flex",
      gap: "var(--space-8)",
      borderBottom: "1px solid var(--border-subtle)",
      ...style
    }
  }), items.map(o => {
    const it = typeof o === "string" ? {
      value: o,
      label: o
    } : o;
    const active = it.value === value;
    return /*#__PURE__*/React.createElement("button", {
      key: it.value,
      role: "tab",
      "aria-selected": active,
      onClick: () => onChange && onChange(it.value),
      style: {
        border: 0,
        background: "transparent",
        cursor: "pointer",
        padding: "0 0 11px",
        marginBottom: -1,
        borderBottom: "2px solid " + (active ? "var(--ink-050)" : "transparent"),
        fontFamily: "var(--font-sans)",
        fontSize: "var(--body-md)",
        fontWeight: active ? 600 : 500,
        color: active ? "var(--text-heading)" : "var(--text-muted)",
        display: "inline-flex",
        alignItems: "center",
        gap: "var(--space-4)",
        transition: "color var(--dur-fast) var(--ease-out)"
      }
    }, it.label, it.count != null ? /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: "var(--font-mono)",
        fontSize: 11,
        color: "var(--text-subtle)"
      }
    }, it.count) : null);
  }));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// components/navigation/TopBar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function TopBar({
  title,
  breadcrumb,
  children,
  sticky = true,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("header", _extends({}, rest, {
    style: {
      height: "var(--topbar-height)",
      flex: "none",
      display: "flex",
      alignItems: "center",
      gap: "var(--space-6)",
      padding: "0 var(--gutter-section)",
      background: "var(--paper-000)",
      borderBottom: "1px solid var(--border-subtle)",
      position: sticky ? "sticky" : "static",
      top: 0,
      zIndex: 20,
      ...style
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-4)",
      minWidth: 0
    }
  }, breadcrumb ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--body-sm)",
      color: "var(--text-subtle)"
    }
  }, breadcrumb), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--paper-300)"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "chevron-right",
    size: 14
  }))) : null, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: "var(--h3)",
      whiteSpace: "nowrap",
      overflow: "hidden",
      textOverflow: "ellipsis"
    }
  }, title)), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-5)"
    }
  }, children));
}
Object.assign(__ds_scope, { TopBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/TopBar.jsx", error: String((e && e.message) || e) }); }

// components/risk/RiskBadge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const RISK = {
  LOW: {
    bg: "var(--risk-low-bg)",
    fg: "var(--risk-low-fg)",
    dot: "var(--risk-low-dot)"
  },
  MEDIUM: {
    bg: "var(--risk-medium-bg)",
    fg: "var(--risk-medium-fg)",
    dot: "var(--risk-medium-dot)"
  },
  HIGH: {
    bg: "var(--risk-high-bg)",
    fg: "var(--risk-high-fg)",
    dot: "var(--risk-high-dot)"
  }
};
const riskSizes = {
  sm: {
    fontSize: "var(--body-xs)",
    padding: "3px 9px 3px 7px",
    dot: 6
  },
  md: {
    fontSize: "var(--body-sm)",
    padding: "4px 12px 4px 9px",
    dot: 7
  }
};
function RiskBadge({
  level = "LOW",
  score,
  size = "md",
  solid = false,
  style,
  ...rest
}) {
  const key = String(level).toUpperCase();
  const t = RISK[key] || RISK.LOW;
  const s = riskSizes[size] || riskSizes.md;
  return /*#__PURE__*/React.createElement("span", _extends({}, rest, {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "var(--space-3)",
      background: solid ? t.dot : t.bg,
      color: solid ? "var(--ink-050)" : t.fg,
      padding: s.padding,
      borderRadius: "var(--radius-pill)",
      fontFamily: "var(--font-sans)",
      fontWeight: 700,
      fontSize: s.fontSize,
      letterSpacing: "0.08em",
      ...style
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      width: s.dot,
      height: s.dot,
      borderRadius: 99,
      background: solid ? "var(--ink-050)" : t.dot
    }
  }), key, score != null ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontWeight: 500,
      letterSpacing: "-0.02em",
      opacity: .75
    }
  }, score) : null);
}
Object.assign(__ds_scope, { RiskBadge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/risk/RiskBadge.jsx", error: String((e && e.message) || e) }); }

// components/risk/RiskDistributionBar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const RISK = {
  LOW: {
    bg: "var(--risk-low-bg)",
    fg: "var(--risk-low-fg)",
    dot: "var(--risk-low-dot)"
  },
  MEDIUM: {
    bg: "var(--risk-medium-bg)",
    fg: "var(--risk-medium-fg)",
    dot: "var(--risk-medium-dot)"
  },
  HIGH: {
    bg: "var(--risk-high-bg)",
    fg: "var(--risk-high-fg)",
    dot: "var(--risk-high-dot)"
  }
};
function RiskDistributionBar({
  low = 0,
  medium = 0,
  high = 0,
  legend = true,
  height = 10,
  inverse = false,
  style,
  ...rest
}) {
  const total = Math.max(1, low + medium + high);
  const rows = [["LOW", low], ["MEDIUM", medium], ["HIGH", high]];
  const trackBg = inverse ? "var(--ink-400)" : "var(--paper-200)";
  const countColor = inverse ? "var(--paper-000)" : "var(--text-heading)";
  const captionColor = inverse ? "var(--ink-800)" : "var(--text-muted)";
  return /*#__PURE__*/React.createElement("div", _extends({}, rest, {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-5)",
      minWidth: 0,
      ...style
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      height,
      borderRadius: 99,
      overflow: "hidden",
      background: trackBg
    }
  }, rows.map(([k, v]) => /*#__PURE__*/React.createElement("div", {
    key: k,
    title: k + " " + v,
    style: {
      width: v / total * 100 + "%",
      background: RISK[k].dot,
      transition: "width var(--dur-slow) var(--ease-out)"
    }
  }))), legend ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "var(--space-8)",
      flexWrap: "wrap"
    }
  }, rows.map(([k, v]) => /*#__PURE__*/React.createElement("span", {
    key: k,
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "var(--space-4)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 8,
      height: 8,
      borderRadius: 99,
      background: RISK[k].dot
    }
  }), /*#__PURE__*/React.createElement("span", {
    className: "cs-label",
    style: {
      fontSize: 10,
      color: captionColor
    }
  }, k), /*#__PURE__*/React.createElement("span", {
    className: "cs-metric",
    style: {
      fontSize: "var(--body-sm)",
      fontWeight: 500,
      color: countColor
    }
  }, v)))) : null);
}
Object.assign(__ds_scope, { RiskDistributionBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/risk/RiskDistributionBar.jsx", error: String((e && e.message) || e) }); }

// components/risk/RiskMeter.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const RISK = {
  LOW: {
    bg: "var(--risk-low-bg)",
    fg: "var(--risk-low-fg)",
    dot: "var(--risk-low-dot)"
  },
  MEDIUM: {
    bg: "var(--risk-medium-bg)",
    fg: "var(--risk-medium-fg)",
    dot: "var(--risk-medium-dot)"
  },
  HIGH: {
    bg: "var(--risk-high-bg)",
    fg: "var(--risk-high-fg)",
    dot: "var(--risk-high-dot)"
  }
};
const levelFor = v => v >= 70 ? "HIGH" : v >= 40 ? "MEDIUM" : "LOW";
function RiskMeter({
  score = 0,
  level,
  showScore = true,
  width,
  style,
  ...rest
}) {
  const v = Math.max(0, Math.min(100, Number(score) || 0));
  const key = (level || levelFor(v)).toUpperCase();
  const t = RISK[key] || RISK.LOW;
  return /*#__PURE__*/React.createElement("div", _extends({}, rest, {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-5)",
      minWidth: 0,
      width,
      ...style
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 56,
      height: 6,
      borderRadius: 99,
      background: "var(--paper-200)",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: v + "%",
      height: "100%",
      borderRadius: 99,
      background: t.dot,
      transition: "width var(--dur-slow) var(--ease-out)"
    }
  })), showScore ? /*#__PURE__*/React.createElement("span", {
    className: "cs-metric",
    style: {
      fontSize: "var(--body-sm)",
      fontWeight: 500,
      minWidth: 26,
      textAlign: "right"
    }
  }, v) : null);
}
Object.assign(__ds_scope, { RiskMeter });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/risk/RiskMeter.jsx", error: String((e && e.message) || e) }); }

// components/risk/SessionRow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function SessionRow({
  id,
  location,
  device,
  cartValue,
  dwell,
  pages,
  level = "LOW",
  score = 0,
  nudge,
  selected = false,
  onClick,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", _extends({}, rest, {
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: "grid",
      gridTemplateColumns: "150px 1fr 92px 76px 62px 132px 108px 34px",
      alignItems: "center",
      gap: "var(--space-6)",
      padding: "12px var(--gutter-card)",
      borderBottom: "1px solid var(--border-subtle)",
      background: selected ? "var(--surface-sunken)" : hover ? "var(--paper-050)" : "transparent",
      cursor: onClick ? "pointer" : "default",
      transition: "background var(--dur-fast) var(--ease-out)",
      ...style
    }
  }), /*#__PURE__*/React.createElement("span", {
    className: "cs-metric",
    style: {
      fontSize: "var(--body-sm)",
      fontWeight: 500
    }
  }, id), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--body-sm)",
      color: "var(--text-body)",
      overflow: "hidden",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap"
    }
  }, location, device ? /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--text-subtle)"
    }
  }, " · " + device) : null), /*#__PURE__*/React.createElement("span", {
    className: "cs-metric",
    style: {
      fontSize: "var(--body-sm)"
    }
  }, cartValue), /*#__PURE__*/React.createElement("span", {
    className: "cs-metric",
    style: {
      fontSize: "var(--body-sm)",
      color: "var(--text-muted)"
    }
  }, dwell), /*#__PURE__*/React.createElement("span", {
    className: "cs-metric",
    style: {
      fontSize: "var(--body-sm)",
      color: "var(--text-muted)"
    }
  }, pages), /*#__PURE__*/React.createElement(__ds_scope.RiskMeter, {
    score: score,
    level: level
  }), /*#__PURE__*/React.createElement(__ds_scope.RiskBadge, {
    level: level,
    size: "sm"
  }), /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
    icon: "chevron-right",
    label: "Open session " + id,
    size: "sm"
  }));
}
Object.assign(__ds_scope, { SessionRow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/risk/SessionRow.jsx", error: String((e && e.message) || e) }); }

// ui_kits/app/AppShell.jsx
try { (() => {
const {
  SidebarNav,
  TopBar,
  Logo,
  LivePill,
  Button,
  IconButton,
  Toast,
  Dialog
} = window.ChurnSpotterDesignSystem_ebdd2a;
function AppShell() {
  const [view, setView] = React.useState("dashboard");
  const [nudgeLevel, setNudgeLevel] = React.useState("HIGH");
  const [toast, setToast] = React.useState(null);
  const [confirm, setConfirm] = React.useState(false);
  const [live, setLive] = React.useState(true);
  React.useEffect(() => {
    if (window.lucide) window.lucide.createIcons();
  });
  React.useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 4200);
    return () => clearTimeout(t);
  }, [toast]);
  const openNudge = level => {
    setNudgeLevel(level);
    setView("nudge");
  };
  const items = [{
    value: "dashboard",
    label: "Dashboard",
    icon: "layout-dashboard"
  }, {
    value: "sessions",
    label: "Live sessions",
    icon: "radar",
    count: 1284
  }, {
    value: "performance",
    label: "Performance",
    icon: "trending-up"
  }, {
    section: "Nudges"
  }, {
    value: "nudge-LOW",
    label: "LOW nudge",
    icon: "message-square"
  }, {
    value: "nudge-MEDIUM",
    label: "MEDIUM nudge",
    icon: "message-square-dot"
  }, {
    value: "nudge-HIGH",
    label: "HIGH nudge",
    icon: "message-square-warning",
    count: 216
  }, {
    section: "Store"
  }, {
    value: "settings",
    label: "Settings",
    icon: "settings"
  }];
  const navValue = view === "nudge" ? "nudge-" + nudgeLevel : view;
  const onNav = v => {
    if (v.startsWith("nudge-")) openNudge(v.slice(6));else setView(v);
  };
  const titles = {
    dashboard: "Dashboard",
    sessions: "Live sessions",
    performance: "Nudge performance",
    settings: "Settings"
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      height: "100%",
      position: "relative",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement(SidebarNav, {
    items: items,
    value: navValue,
    onChange: onNav,
    header: /*#__PURE__*/React.createElement(Logo, {
      variant: "lockup",
      height: 19,
      assetBase: "../../assets"
    }),
    footer: /*#__PURE__*/React.createElement("div", {
      style: {
        borderTop: "1px solid var(--border-inverse)",
        paddingTop: "var(--space-6)",
        display: "flex",
        flexDirection: "column",
        gap: "var(--space-5)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 8,
        padding: "0 4px"
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "cs-label",
      style: {
        color: "var(--ink-600)"
      }
    }, "Scoring"), /*#__PURE__*/React.createElement(LivePill, {
      size: "sm",
      paused: !live
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: "0 4px 4px",
        fontSize: "var(--body-xs)",
        color: "var(--ink-600)",
        fontFamily: "var(--font-mono)"
      }
    }, "northwind-supply.myshopify.com"))
  }), /*#__PURE__*/React.createElement("main", {
    style: {
      flex: 1,
      minWidth: 0,
      display: "flex",
      flexDirection: "column",
      position: "relative",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement(TopBar, {
    breadcrumb: view === "nudge" ? "Nudges" : null,
    title: view === "nudge" ? nudgeLevel + " nudge" : titles[view]
  }, view === "nudge" ? /*#__PURE__*/React.createElement(LivePill, {
    size: "sm"
  }) : null, /*#__PURE__*/React.createElement(IconButton, {
    icon: "circle-help",
    label: "Help"
  }), /*#__PURE__*/React.createElement(IconButton, {
    icon: "bell",
    label: "Notifications"
  }), view === "nudge" ? /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    icon: "zap",
    onClick: () => setToast(nudgeLevel + " nudge published.")
  }, "Publish nudge") : /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    variant: "secondary",
    icon: live ? "pause" : "play",
    onClick: () => live ? setConfirm(true) : (setLive(true), setToast("Scoring resumed."))
  }, live ? "Pause scoring" : "Resume scoring")), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflow: "auto",
      padding: "var(--gutter-section)"
    }
  }, view === "dashboard" ? /*#__PURE__*/React.createElement(Dashboard, {
    onOpenNudge: openNudge,
    onViewSessions: () => setView("sessions")
  }) : null, view === "sessions" ? /*#__PURE__*/React.createElement(LiveSessions, null) : null, view === "performance" ? /*#__PURE__*/React.createElement(Performance, null) : null, view === "nudge" ? /*#__PURE__*/React.createElement(NudgeEditor, {
    level: nudgeLevel,
    onLevelChange: setNudgeLevel,
    onToast: setToast
  }) : null, view === "settings" ? /*#__PURE__*/React.createElement(SettingsView, null) : null), toast ? /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      bottom: 24,
      left: "50%",
      transform: "translateX(-50%)",
      zIndex: 30
    }
  }, /*#__PURE__*/React.createElement(Toast, {
    tone: "success",
    onDismiss: () => setToast(null)
  }, toast)) : null, /*#__PURE__*/React.createElement(Dialog, {
    open: confirm,
    title: "Pause churn scoring?",
    description: "At-risk shoppers stop being scored and no nudges are shown until you resume.",
    onClose: () => setConfirm(false),
    footer: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Button, {
      variant: "ghost",
      onClick: () => setConfirm(false)
    }, "Cancel"), /*#__PURE__*/React.createElement(Button, {
      variant: "danger",
      onClick: () => {
        setLive(false);
        setConfirm(false);
        setToast("Scoring paused.");
      }
    }, "Pause scoring"))
  })));
}
function SettingsView() {
  const {
    Card,
    Input,
    Switch,
    Select,
    Button,
    Tag
  } = window.ChurnSpotterDesignSystem_ebdd2a;
  const [notify, setNotify] = React.useState(true);
  const [weekly, setWeekly] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "minmax(0,1.3fr) minmax(0,1fr)",
      gap: "var(--space-7)",
      maxWidth: "var(--content-max)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-7)"
    }
  }, /*#__PURE__*/React.createElement(Card, {
    title: "Storefront connection"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-6)"
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "Store domain",
    mono: true,
    defaultValue: "northwind-supply.myshopify.com"
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Script status",
    mono: true,
    defaultValue: "installed \xB7 v1.4.2",
    disabled: true
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "var(--space-4)",
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement(Tag, null, "theme: Dawn 15.2"), /*#__PURE__*/React.createElement(Tag, null, "checkout: extension"), /*#__PURE__*/React.createElement(Tag, null, "latency: 38ms")))), /*#__PURE__*/React.createElement(Card, {
    title: "Scoring model"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-6)"
    }
  }, /*#__PURE__*/React.createElement(Select, {
    label: "Sensitivity",
    options: ["Balanced (recommended)", "Aggressive", "Conservative"]
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "var(--space-6)"
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "MEDIUM threshold",
    mono: true,
    suffix: "score",
    defaultValue: "40"
  }), /*#__PURE__*/React.createElement(Input, {
    label: "HIGH threshold",
    mono: true,
    suffix: "score",
    defaultValue: "70"
  }))))), /*#__PURE__*/React.createElement(Card, {
    title: "Notifications"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-7)"
    }
  }, /*#__PURE__*/React.createElement(Switch, {
    checked: notify,
    onChange: setNotify,
    label: "HIGH-risk spike alerts",
    description: "Email when HIGH sessions exceed 5% of traffic."
  }), /*#__PURE__*/React.createElement(Switch, {
    checked: weekly,
    onChange: setWeekly,
    label: "Weekly performance digest",
    description: "Every Monday, 9am store time."
  }), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    fullWidth: true
  }, "Save changes"))));
}
window.AppShell = AppShell;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/app/AppShell.jsx", error: String((e && e.message) || e) }); }

// ui_kits/app/Dashboard.jsx
try { (() => {
const {
  MetricCard,
  Card,
  Button,
  RiskDistributionBar,
  RiskBadge,
  SessionRow,
  NudgePreview,
  Badge,
  Switch
} = window.ChurnSpotterDesignSystem_ebdd2a;
function Sparkline({
  data = window.CS_SERIES,
  height = 88,
  color = "var(--ink-050)"
}) {
  const max = Math.max(...data),
    min = Math.min(...data);
  const pts = data.map((v, i) => [i / (data.length - 1) * 100, 100 - (v - min) / (max - min || 1) * 92 - 4]);
  const line = pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(2) + " " + p[1].toFixed(2)).join(" ");
  const area = line + " L100 100 L0 100 Z";
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 100 100",
    preserveAspectRatio: "none",
    style: {
      width: "100%",
      height,
      display: "block"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: area,
    fill: "var(--mint-100)"
  }), /*#__PURE__*/React.createElement("path", {
    d: line,
    fill: "none",
    stroke: color,
    strokeWidth: "1.4",
    vectorEffect: "non-scaling-stroke",
    strokeLinejoin: "round"
  }));
}
function Dashboard({
  onOpenNudge,
  onViewSessions
}) {
  const nudges = window.CS_NUDGES;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-7)",
      maxWidth: "var(--content-max)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(4,minmax(0,1fr))",
      gap: "var(--space-7)"
    }
  }, /*#__PURE__*/React.createElement(MetricCard, {
    label: "Active sessions",
    value: "1,284",
    delta: "+18.4%",
    caption: "vs last 7d",
    icon: "activity"
  }), /*#__PURE__*/React.createElement(MetricCard, {
    label: "At risk now",
    value: "216",
    delta: "+6.1%",
    deltaTone: "negative",
    caption: "MEDIUM + HIGH",
    icon: "radar"
  }), /*#__PURE__*/React.createElement(MetricCard, {
    label: "Nudge conversion",
    value: "4.2%",
    delta: "+0.8%",
    caption: "of nudged sessions",
    icon: "target",
    accent: true
  }), /*#__PURE__*/React.createElement(MetricCard, {
    label: "Recovered revenue",
    value: "$12,940",
    delta: "+$2,180",
    caption: "last 7 days",
    icon: "banknote"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "minmax(0,1.55fr) minmax(0,1fr)",
      gap: "var(--space-7)"
    }
  }, /*#__PURE__*/React.createElement(Card, {
    eyebrow: "Live now",
    title: "Risk distribution",
    action: /*#__PURE__*/React.createElement(Button, {
      variant: "ghost",
      size: "sm",
      iconRight: "arrow-right",
      onClick: onViewSessions
    }, "All sessions")
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-8)"
    }
  }, /*#__PURE__*/React.createElement(RiskDistributionBar, {
    low: 842,
    medium: 226,
    high: 216,
    height: 12
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "baseline",
      justifyContent: "space-between",
      marginBottom: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "cs-label"
  }, "Sessions scored per hour"), /*#__PURE__*/React.createElement("span", {
    className: "cs-metric",
    style: {
      fontSize: "var(--body-sm)",
      color: "var(--mint-600)"
    }
  }, "+22.6%")), /*#__PURE__*/React.createElement(Sparkline, null)))), /*#__PURE__*/React.createElement(Card, {
    eyebrow: "Shopper view",
    title: "HIGH-risk nudge",
    action: /*#__PURE__*/React.createElement(Button, {
      variant: "ghost",
      size: "sm",
      onClick: () => onOpenNudge("HIGH")
    }, "Edit"),
    bodyStyle: {
      background: "var(--surface-sunken)",
      borderRadius: "0 0 var(--radius-lg) var(--radius-lg)",
      display: "flex",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement(NudgePreview, {
    level: "HIGH",
    width: 300,
    headline: nudges[2].headline,
    body: nudges[2].body,
    cta: nudges[2].cta
  }))), /*#__PURE__*/React.createElement(Card, {
    eyebrow: "Armed nudges",
    title: "Nudges by risk level",
    action: /*#__PURE__*/React.createElement(Button, {
      variant: "secondary",
      size: "sm",
      icon: "plus"
    }, "New nudge"),
    padding: "0"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "132px minmax(0,1fr) 128px 92px 92px 76px 108px",
      gap: "var(--space-6)",
      padding: "10px var(--gutter-card)",
      borderBottom: "1px solid var(--border-subtle)",
      background: "var(--surface-sunken)"
    }
  }, ["Level", "Message", "Trigger", "Shown", "Recovered", "Rate", "Armed"].map(h => /*#__PURE__*/React.createElement("span", {
    key: h,
    className: "cs-label",
    style: {
      fontSize: 10
    }
  }, h))), nudges.map((n, i) => /*#__PURE__*/React.createElement(NudgeRow, {
    key: n.level,
    nudge: n,
    last: i === nudges.length - 1,
    onOpen: () => onOpenNudge(n.level)
  })))));
}
function NudgeRow({
  nudge,
  last,
  onOpen
}) {
  const [armed, setArmed] = React.useState(nudge.armed);
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", {
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    onClick: onOpen,
    style: {
      display: "grid",
      gridTemplateColumns: "132px minmax(0,1fr) 128px 92px 92px 76px 108px",
      gap: "var(--space-6)",
      alignItems: "center",
      padding: "13px var(--gutter-card)",
      borderBottom: last ? "none" : "1px solid var(--border-subtle)",
      background: hover ? "var(--paper-050)" : "transparent",
      cursor: "pointer",
      transition: "background var(--dur-fast) var(--ease-out)"
    }
  }, /*#__PURE__*/React.createElement(RiskBadge, {
    level: nudge.level,
    size: "sm"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--body-sm)",
      color: "var(--text-heading)",
      overflow: "hidden",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap"
    }
  }, nudge.headline), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: "var(--body-xs)",
      color: "var(--text-muted)"
    }
  }, nudge.trigger), /*#__PURE__*/React.createElement("span", {
    className: "cs-metric",
    style: {
      fontSize: "var(--body-sm)"
    }
  }, nudge.shown.toLocaleString()), /*#__PURE__*/React.createElement("span", {
    className: "cs-metric",
    style: {
      fontSize: "var(--body-sm)"
    }
  }, nudge.recovered), /*#__PURE__*/React.createElement("span", {
    className: "cs-metric",
    style: {
      fontSize: "var(--body-sm)",
      color: "var(--mint-600)"
    }
  }, nudge.rate), /*#__PURE__*/React.createElement("div", {
    onClick: e => e.stopPropagation()
  }, /*#__PURE__*/React.createElement(Switch, {
    checked: armed,
    onChange: setArmed
  })));
}
window.Dashboard = Dashboard;
window.Sparkline = Sparkline;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/app/Dashboard.jsx", error: String((e && e.message) || e) }); }

// ui_kits/app/LiveSessions.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  Card,
  Tabs,
  SegmentedControl,
  Input,
  Button,
  IconButton,
  SessionRow,
  RiskBadge,
  RiskMeter,
  EmptyState,
  Tag,
  Badge,
  LivePill
} = window.ChurnSpotterDesignSystem_ebdd2a;
function LiveSessions() {
  const [tab, setTab] = React.useState("risk");
  const [range, setRange] = React.useState("Live");
  const [query, setQuery] = React.useState("");
  const [selected, setSelected] = React.useState(window.CS_SESSIONS[0]);
  const all = window.CS_SESSIONS;
  const rows = all.filter(s => tab === "risk" ? s.level !== "LOW" : tab === "nudged" ? s.score > 40 : true).filter(s => !query || (s.id + s.location).toLowerCase().includes(query.toLowerCase()));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "minmax(0,1fr) 316px",
      gap: "var(--space-7)",
      alignItems: "start",
      maxWidth: "var(--content-max)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-6)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-6)",
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement(Tabs, {
    items: [{
      value: "all",
      label: "All sessions",
      count: all.length * 160
    }, {
      value: "risk",
      label: "At risk",
      count: 216
    }, {
      value: "nudged",
      label: "Nudged",
      count: 904
    }],
    value: tab,
    onChange: setTab,
    style: {
      flex: 1,
      minWidth: 260
    }
  }), /*#__PURE__*/React.createElement(SegmentedControl, {
    size: "sm",
    options: ["Live", "24h", "7d"],
    value: range,
    onChange: setRange
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "var(--space-5)",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement(Input, {
    placeholder: "Search session id or location",
    value: query,
    onChange: e => setQuery(e.target.value)
  })), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    icon: "filter"
  }, "Filters"), /*#__PURE__*/React.createElement(IconButton, {
    icon: "download",
    label: "Export CSV",
    variant: "outline"
  })), /*#__PURE__*/React.createElement(Card, {
    padding: "0"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "150px 1fr 92px 76px 62px 132px 108px 34px",
      gap: "var(--space-6)",
      padding: "10px var(--gutter-card)",
      background: "var(--surface-sunken)",
      borderBottom: "1px solid var(--border-subtle)"
    }
  }, ["Session", "Visitor", "Cart", "Dwell", "Pages", "Score", "Risk", ""].map((h, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    className: "cs-label",
    style: {
      fontSize: 10
    }
  }, h))), rows.length ? rows.map((s, i) => /*#__PURE__*/React.createElement(SessionRow, _extends({
    key: s.id
  }, s, {
    selected: selected && selected.id === s.id,
    onClick: () => setSelected(s),
    style: i === rows.length - 1 ? {
      borderBottom: "none"
    } : null
  }))) : /*#__PURE__*/React.createElement(EmptyState, {
    title: "No sessions match that filter",
    description: "Clear the search or switch back to all sessions.",
    action: /*#__PURE__*/React.createElement(Button, {
      size: "sm",
      variant: "secondary",
      onClick: () => {
        setQuery("");
        setTab("all");
      }
    }, "Reset filters")
  }))), /*#__PURE__*/React.createElement(Card, {
    eyebrow: "Session detail",
    title: selected ? selected.id : "No session",
    action: /*#__PURE__*/React.createElement(LivePill, {
      size: "sm"
    })
  }, selected ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-7)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-5)"
    }
  }, /*#__PURE__*/React.createElement(RiskBadge, {
    level: selected.level,
    score: selected.score
  }), /*#__PURE__*/React.createElement(RiskMeter, {
    score: selected.score,
    showScore: false
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "var(--space-6)"
    }
  }, [["Location", selected.location], ["Device", selected.device], ["Cart value", selected.cartValue], ["Time on site", selected.dwell], ["Pages viewed", String(selected.pages)], ["Referrer", "google / organic"]].map(([k, v]) => /*#__PURE__*/React.createElement("div", {
    key: k,
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 3
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "cs-label",
    style: {
      fontSize: 10
    }
  }, k), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--body-sm)",
      color: "var(--text-heading)"
    }
  }, v)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-5)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "cs-label",
    style: {
      fontSize: 10
    }
  }, "Risk signals"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "var(--space-4)",
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement(Tag, null, "exit_intent"), /*#__PURE__*/React.createElement(Tag, null, "cart_idle 92s"), /*#__PURE__*/React.createElement(Tag, null, "price_page x3"), /*#__PURE__*/React.createElement(Tag, null, "no_account"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-5)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "cs-label",
    style: {
      fontSize: 10
    }
  }, "Nudge"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-5)"
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: selected.level === "LOW" ? "paused" : "live",
    dot: selected.level !== "LOW"
  }, selected.level === "LOW" ? "Not shown" : "Shown 12s ago"))), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    fullWidth: true,
    icon: "message-square"
  }, "Open nudge for ", selected.level)) : /*#__PURE__*/React.createElement(EmptyState, {
    compact: true,
    title: "Select a session",
    description: "Pick a row to see its risk signals."
  })));
}
window.LiveSessions = LiveSessions;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/app/LiveSessions.jsx", error: String((e && e.message) || e) }); }

// ui_kits/app/NudgeEditor.jsx
try { (() => {
const {
  Card,
  Button,
  Input,
  Textarea,
  Select,
  Switch,
  SegmentedControl,
  NudgePreview,
  RiskBadge,
  Tag,
  Tooltip,
  Icon,
  MetricCard
} = window.ChurnSpotterDesignSystem_ebdd2a;
function NudgeEditor({
  level = "HIGH",
  onLevelChange,
  onToast
}) {
  const source = window.CS_NUDGES.find(n => n.level === level) || window.CS_NUDGES[2];
  const [draft, setDraft] = React.useState(source);
  const [armed, setArmed] = React.useState(true);
  const [theme, setTheme] = React.useState("ink");
  const [device, setDevice] = React.useState("Desktop");
  React.useEffect(() => {
    setDraft(source);
  }, [level]);
  const set = k => e => setDraft({
    ...draft,
    [k]: typeof e === "string" ? e : e.target.value
  });
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "minmax(0,1fr) minmax(0,1.05fr)",
      gap: "var(--space-7)",
      alignItems: "start",
      maxWidth: "var(--content-max)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-7)"
    }
  }, /*#__PURE__*/React.createElement(Card, {
    title: "Risk level",
    action: /*#__PURE__*/React.createElement(RiskBadge, {
      level: level,
      size: "sm"
    })
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-6)"
    }
  }, /*#__PURE__*/React.createElement(SegmentedControl, {
    fullWidth: true,
    options: ["LOW", "MEDIUM", "HIGH"],
    value: level,
    onChange: onLevelChange
  }), /*#__PURE__*/React.createElement(Switch, {
    checked: armed,
    onChange: setArmed,
    label: "Arm " + level + "-risk nudge",
    description: "Shoppers in this bucket see the nudge automatically."
  }))), /*#__PURE__*/React.createElement(Card, {
    title: "Message"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-6)"
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "Headline",
    value: draft.headline,
    onChange: set("headline"),
    hint: "One question or one offer. Sentence case."
  }), /*#__PURE__*/React.createElement(Textarea, {
    label: "Body",
    maxLength: 90,
    value: draft.body,
    onChange: set("body")
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "var(--space-6)"
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "Button label",
    value: draft.cta,
    onChange: set("cta")
  }), /*#__PURE__*/React.createElement(Select, {
    label: "Placement",
    options: ["Bottom right", "Bottom left", "Bottom center", "Top right"]
  })))), /*#__PURE__*/React.createElement(Card, {
    title: "Trigger & limits"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-6)"
    }
  }, /*#__PURE__*/React.createElement(Select, {
    label: "Trigger",
    options: ["Cart abandon", "Exit intent", "Idle 30s", "Scroll to footer"],
    defaultValue: "Cart abandon"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr 1fr",
      gap: "var(--space-6)"
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "Delay",
    mono: true,
    suffix: "s",
    defaultValue: "2"
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Max per session",
    mono: true,
    defaultValue: "1"
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Discount",
    mono: true,
    suffix: "%",
    defaultValue: "10"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-5)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "cs-label",
    style: {
      fontSize: 10,
      display: "inline-flex",
      alignItems: "center",
      gap: 6
    }
  }, "Audience rules", /*#__PURE__*/React.createElement(Tooltip, {
    content: "Sessions must match every rule"
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--text-subtle)",
      display: "flex"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "info",
    size: 12
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "var(--space-4)",
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement(Tag, {
    onRemove: () => {}
  }, "cart_value > $80"), /*#__PURE__*/React.createElement(Tag, {
    onRemove: () => {}
  }, "new_visitor = true"), /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    size: "sm",
    icon: "plus"
  }, "Add rule")))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-7)",
      position: "sticky",
      top: 0
    }
  }, /*#__PURE__*/React.createElement(Card, {
    eyebrow: "Storefront preview",
    title: "What the shopper sees",
    action: /*#__PURE__*/React.createElement(SegmentedControl, {
      size: "sm",
      options: ["Desktop", "Mobile"],
      value: device,
      onChange: setDevice
    }),
    bodyStyle: {
      padding: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: theme === "ink" ? "var(--paper-100)" : "var(--ink-100)",
      padding: 20,
      display: "flex",
      flexDirection: "column",
      gap: 12,
      borderRadius: "0 0 var(--radius-lg) var(--radius-lg)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--paper-000)",
      border: "1px solid var(--border-subtle)",
      borderRadius: "var(--radius-md)",
      height: device === "Mobile" ? 250 : 220,
      position: "relative",
      overflow: "hidden",
      width: device === "Mobile" ? 300 : "100%",
      margin: "0 auto"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 34,
      borderBottom: "1px solid var(--border-subtle)",
      display: "flex",
      alignItems: "center",
      gap: 8,
      padding: "0 12px"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 7,
      height: 7,
      borderRadius: 99,
      background: "var(--paper-300)"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: 9.5,
      color: "var(--text-subtle)"
    }
  }, "northwind-supply.com/cart")), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 14,
      display: "flex",
      flexDirection: "column",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 10,
      width: "40%",
      background: "var(--paper-200)",
      borderRadius: 3
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 8,
      width: "68%",
      background: "var(--paper-100)",
      borderRadius: 3
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      marginTop: 6
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 48,
      height: 48,
      background: "var(--paper-100)",
      borderRadius: 6
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: "flex",
      flexDirection: "column",
      gap: 6,
      paddingTop: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 8,
      width: "50%",
      background: "var(--paper-200)",
      borderRadius: 3
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 8,
      width: "30%",
      background: "var(--paper-100)",
      borderRadius: 3
    }
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      right: 12,
      bottom: 12,
      left: device === "Mobile" ? 12 : "auto"
    }
  }, /*#__PURE__*/React.createElement(NudgePreview, {
    level: level,
    theme: theme,
    width: device === "Mobile" ? 276 : 292,
    headline: draft.headline,
    body: draft.body,
    cta: draft.cta
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement(SegmentedControl, {
    size: "sm",
    options: [{
      value: "ink",
      label: "Dark card"
    }, {
      value: "paper",
      label: "Light card"
    }],
    value: theme,
    onChange: setTheme
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr 1fr",
      gap: "var(--space-6)"
    }
  }, /*#__PURE__*/React.createElement(MetricCard, {
    label: "Shown",
    value: source.shown.toLocaleString(),
    caption: "7d"
  }), /*#__PURE__*/React.createElement(MetricCard, {
    label: "Recovered",
    value: String(source.recovered),
    caption: "carts"
  }), /*#__PURE__*/React.createElement(MetricCard, {
    label: "Rate",
    value: source.rate,
    delta: "+1.1%",
    accent: true
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "var(--space-5)",
      justifyContent: "flex-end"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "ghost"
  }, "Discard"), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    icon: "eye"
  }, "Preview on storefront"), /*#__PURE__*/React.createElement(Button, {
    icon: "zap",
    hard: true,
    onClick: () => onToast && onToast(level + " nudge published.")
  }, "Publish nudge"))));
}
window.NudgeEditor = NudgeEditor;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/app/NudgeEditor.jsx", error: String((e && e.message) || e) }); }

// ui_kits/app/Performance.jsx
try { (() => {
const {
  Card,
  MetricCard,
  Button,
  SegmentedControl,
  RiskBadge,
  RiskDistributionBar,
  Tabs,
  Badge
} = window.ChurnSpotterDesignSystem_ebdd2a;
function Bars({
  data,
  colors
}) {
  const max = Math.max(...data.map(d => d.value));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "flex-end",
      gap: 10,
      height: 168
    }
  }, data.map((d, i) => /*#__PURE__*/React.createElement("div", {
    key: d.label,
    style: {
      flex: 1,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 8,
      height: "100%",
      justifyContent: "flex-end"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "cs-metric",
    style: {
      fontSize: "var(--body-xs)"
    }
  }, d.value), /*#__PURE__*/React.createElement("div", {
    style: {
      width: "100%",
      height: d.value / max * 100 + "%",
      background: colors[i % colors.length],
      borderRadius: "var(--radius-xs)",
      transition: "height var(--dur-slow) var(--ease-out)"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: 9.5,
      color: "var(--text-subtle)"
    }
  }, d.label))));
}
function Performance() {
  const [range, setRange] = React.useState("7d");
  const [tab, setTab] = React.useState("shown");
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const shown = [418, 502, 461, 588, 640, 712, 583];
  const recovered = [14, 21, 18, 27, 31, 36, 17];
  const data = (tab === "shown" ? shown : recovered).map((v, i) => ({
    label: days[i],
    value: v
  }));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-7)",
      maxWidth: "var(--content-max)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "var(--space-6)",
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--body-sm)",
      color: "var(--text-muted)"
    }
  }, "3,904 nudges shown \xB7 164 recovered carts \xB7 $12,940 recovered revenue."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "var(--space-5)"
    }
  }, /*#__PURE__*/React.createElement(SegmentedControl, {
    size: "sm",
    options: ["24h", "7d", "30d"],
    value: range,
    onChange: setRange
  }), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    size: "sm",
    icon: "download"
  }, "Export CSV"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(4,minmax(0,1fr))",
      gap: "var(--space-7)"
    }
  }, /*#__PURE__*/React.createElement(MetricCard, {
    label: "Nudges shown",
    value: "3,904",
    delta: "+12.2%",
    caption: "vs prev " + range,
    icon: "message-square"
  }), /*#__PURE__*/React.createElement(MetricCard, {
    label: "Recovered carts",
    value: "164",
    delta: "+9.4%",
    caption: "attributed",
    icon: "shopping-cart"
  }), /*#__PURE__*/React.createElement(MetricCard, {
    label: "Conversion rate",
    value: "4.2%",
    delta: "+0.8%",
    caption: "of nudged",
    icon: "target",
    accent: true
  }), /*#__PURE__*/React.createElement(MetricCard, {
    label: "Avg order value",
    value: "$78.90",
    delta: "-$1.20",
    caption: "recovered",
    icon: "banknote"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "minmax(0,1.6fr) minmax(0,1fr)",
      gap: "var(--space-7)"
    }
  }, /*#__PURE__*/React.createElement(Card, {
    title: "Daily volume",
    action: /*#__PURE__*/React.createElement(Tabs, {
      items: [{
        value: "shown",
        label: "Shown"
      }, {
        value: "recovered",
        label: "Recovered"
      }],
      value: tab,
      onChange: setTab,
      style: {
        borderBottom: "none"
      }
    })
  }, /*#__PURE__*/React.createElement(Bars, {
    data: data,
    colors: ["var(--ink-050)"]
  })), /*#__PURE__*/React.createElement(Card, {
    title: "By risk level"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-7)"
    }
  }, /*#__PURE__*/React.createElement(RiskDistributionBar, {
    low: 1840,
    medium: 1246,
    high: 818
  }), window.CS_NUDGES.map(n => /*#__PURE__*/React.createElement("div", {
    key: n.level,
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "var(--space-5)",
      paddingBottom: "var(--space-5)",
      borderBottom: "1px solid var(--border-subtle)"
    }
  }, /*#__PURE__*/React.createElement(RiskBadge, {
    level: n.level,
    size: "sm"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "var(--space-8)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-end"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "cs-metric",
    style: {
      fontSize: "var(--body-sm)"
    }
  }, n.shown.toLocaleString()), /*#__PURE__*/React.createElement("span", {
    className: "cs-label",
    style: {
      fontSize: 9
    }
  }, "shown")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-end"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "cs-metric",
    style: {
      fontSize: "var(--body-sm)",
      color: "var(--mint-600)"
    }
  }, n.rate), /*#__PURE__*/React.createElement("span", {
    className: "cs-label",
    style: {
      fontSize: 9
    }
  }, "rate"))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-5)"
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "positive",
    dot: true
  }, "Best performer"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--body-sm)",
      color: "var(--text-muted)"
    }
  }, "HIGH nudge, 7.3% conversion."))))));
}
window.Performance = Performance;
window.PerfBars = Bars;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/app/Performance.jsx", error: String((e && e.message) || e) }); }

// ui_kits/app/data.js
try { (() => {
const CS_SESSIONS = [{
  id: "s_4f19c2",
  location: "Austin, TX",
  device: "iOS · Safari",
  cartValue: "$128",
  dwell: "4m 12s",
  pages: 7,
  level: "HIGH",
  score: 87
}, {
  id: "s_91be07",
  location: "Leeds, UK",
  device: "Android · Chrome",
  cartValue: "$46",
  dwell: "1m 38s",
  pages: 3,
  level: "MEDIUM",
  score: 54
}, {
  id: "s_2ad4f8",
  location: "Toronto, CA",
  device: "macOS · Safari",
  cartValue: "$212",
  dwell: "8m 04s",
  pages: 11,
  level: "LOW",
  score: 12
}, {
  id: "s_77c0e1",
  location: "Berlin, DE",
  device: "iOS · Chrome",
  cartValue: "$91",
  dwell: "0m 42s",
  pages: 2,
  level: "HIGH",
  score: 79
}, {
  id: "s_0b3da9",
  location: "Sydney, AU",
  device: "Windows · Edge",
  cartValue: "$318",
  dwell: "6m 55s",
  pages: 9,
  level: "MEDIUM",
  score: 61
}, {
  id: "s_5ce882",
  location: "Lagos, NG",
  device: "Android · Chrome",
  cartValue: "$27",
  dwell: "2m 09s",
  pages: 4,
  level: "LOW",
  score: 24
}, {
  id: "s_a1f420",
  location: "Chicago, IL",
  device: "macOS · Chrome",
  cartValue: "$164",
  dwell: "3m 31s",
  pages: 6,
  level: "HIGH",
  score: 92
}, {
  id: "s_c93b16",
  location: "Osaka, JP",
  device: "iOS · Safari",
  cartValue: "$74",
  dwell: "1m 03s",
  pages: 3,
  level: "MEDIUM",
  score: 47
}];
const CS_NUDGES = [{
  level: "LOW",
  name: "LOW nudge",
  armed: true,
  headline: "Anything you're still deciding on?",
  body: "Our team answers questions in under a minute.",
  cta: "Chat with us",
  trigger: "Idle 30s",
  shown: 1840,
  recovered: 41,
  rate: "2.2%"
}, {
  level: "MEDIUM",
  name: "MEDIUM nudge",
  armed: true,
  headline: "Free shipping is already in your cart.",
  body: "Orders over $50 ship free — yours qualifies.",
  cta: "Keep shopping",
  trigger: "Exit intent",
  shown: 1246,
  recovered: 63,
  rate: "5.1%"
}, {
  level: "HIGH",
  name: "HIGH nudge",
  armed: true,
  headline: "Take 10% off if you check out now.",
  body: "Code applies automatically at checkout.",
  cta: "Apply discount",
  trigger: "Cart abandon",
  shown: 818,
  recovered: 60,
  rate: "7.3%"
}];
const CS_SERIES = [38, 44, 41, 52, 61, 57, 66, 72, 68, 79, 84, 92, 88, 96];
window.CS_SESSIONS = CS_SESSIONS;
window.CS_NUDGES = CS_NUDGES;
window.CS_SERIES = CS_SERIES;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/app/data.js", error: String((e && e.message) || e) }); }

// ui_kits/marketing/Landing.jsx
try { (() => {
const {
  Logo,
  LivePill,
  Button,
  Badge,
  Icon,
  NudgePreview,
  RiskBadge,
  RiskDistributionBar,
  MetricCard,
  Card,
  SegmentedControl
} = window.ChurnSpotterDesignSystem_ebdd2a;
const wrap = {
  width: "100%",
  maxWidth: "var(--content-max)",
  margin: "0 auto",
  padding: "0 var(--space-9)"
};
function Nav() {
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: "sticky",
      top: 0,
      zIndex: 30,
      background: "rgba(11,11,11,.72)",
      backdropFilter: "blur(12px)",
      borderBottom: "1px solid var(--border-inverse)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...wrap,
      height: 66,
      display: "flex",
      alignItems: "center",
      gap: "var(--space-8)"
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    variant: "lockup",
    height: 20,
    assetBase: "../../assets"
  }), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: "flex",
      gap: "var(--space-8)",
      marginLeft: "var(--space-8)"
    }
  }, ["How it works", "Nudges", "Pricing", "Docs"].map(l => /*#__PURE__*/React.createElement("a", {
    key: l,
    href: "#",
    style: {
      color: "var(--ink-800)",
      textDecoration: "none",
      fontSize: "var(--body-sm)",
      fontWeight: 500
    }
  }, l))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    size: "sm",
    style: {
      color: "var(--paper-000)"
    }
  }, "Log in"), /*#__PURE__*/React.createElement(Button, {
    variant: "accent",
    size: "sm",
    iconRight: "arrow-right"
  }, "Install on Shopify")));
}
function Hero() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--ink-050)",
      color: "var(--text-on-inverse)",
      paddingTop: "var(--space-13)",
      paddingBottom: "var(--space-13)",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...wrap,
      display: "grid",
      gridTemplateColumns: "minmax(0,1.05fr) minmax(0,.95fr)",
      gap: "var(--space-12)",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-8)",
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-5)"
    }
  }, /*#__PURE__*/React.createElement(LivePill, null, "Live on Shopify"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: "var(--body-xs)",
      color: "var(--ink-700)"
    }
  }, "no developer needed")), /*#__PURE__*/React.createElement("h1", {
    className: "cs-display",
    style: {
      fontSize: "var(--display-xl)",
      color: "var(--paper-000)",
      margin: 0
    }
  }, "Detect at-risk shoppers in real time."), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      maxWidth: "48ch",
      fontSize: "var(--body-lg)",
      lineHeight: "var(--body-leading-loose)",
      color: "var(--text-on-inverse-muted)"
    }
  }, "Most visitors leave without buying. ChurnSpotter scores every active storefront session and shows a customizable nudge to the shoppers about to go."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "var(--space-6)",
      alignItems: "center",
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "accent",
    size: "lg",
    hard: true,
    iconRight: "arrow-right"
  }, "Install on Shopify"), /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    size: "lg",
    style: {
      color: "var(--paper-000)"
    },
    icon: "play"
  }, "Watch a session score")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "var(--space-9)",
      paddingTop: "var(--space-6)",
      borderTop: "1px solid var(--border-inverse)",
      flexWrap: "wrap"
    }
  }, [["Sessions scored", "18.4M"], ["Avg conversion lift", "+4.2%"], ["Time to install", "3 min"]].map(([k, v]) => /*#__PURE__*/React.createElement("div", {
    key: k,
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "cs-metric",
    style: {
      fontSize: "var(--metric-sm)",
      fontWeight: 700,
      color: "var(--paper-000)"
    }
  }, v), /*#__PURE__*/React.createElement("span", {
    className: "cs-label",
    style: {
      color: "var(--ink-700)"
    }
  }, k))))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "cs-grain",
    style: {
      position: "absolute",
      inset: "-8% -12% -8% 6%",
      background: "var(--gradient-brand)",
      borderRadius: "var(--radius-2xl)",
      opacity: .9
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      background: "var(--ink-100)",
      border: "1px solid var(--ink-400)",
      borderRadius: "var(--radius-xl)",
      padding: "var(--space-7)",
      boxShadow: "var(--shadow-pop)",
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-7)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "cs-label",
    style: {
      color: "var(--ink-700)"
    }
  }, "Active visitors"), /*#__PURE__*/React.createElement(LivePill, {
    size: "sm"
  })), /*#__PURE__*/React.createElement(RiskDistributionBar, {
    low: 842,
    medium: 226,
    high: 216,
    height: 12,
    inverse: true
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-5)"
    }
  }, [["s_4f19c2", "Austin, TX", "HIGH", 87], ["s_0b3da9", "Sydney, AU", "MEDIUM", 61], ["s_2ad4f8", "Toronto, CA", "LOW", 12]].map(([id, loc, lvl, sc]) => /*#__PURE__*/React.createElement("div", {
    key: id,
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-6)",
      padding: "10px 12px",
      background: "var(--ink-200)",
      borderRadius: "var(--radius-md)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "cs-metric",
    style: {
      fontSize: "var(--body-sm)",
      color: "var(--paper-000)"
    }
  }, id), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      fontSize: "var(--body-sm)",
      color: "var(--ink-800)"
    }
  }, loc), /*#__PURE__*/React.createElement(RiskBadge, {
    level: lvl,
    score: sc,
    size: "sm"
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "flex-end"
    }
  }, /*#__PURE__*/React.createElement(NudgePreview, {
    level: "HIGH",
    width: 290,
    headline: "Take 10% off if you check out now.",
    body: "Code applies automatically at checkout.",
    cta: "Apply discount"
  }))))));
}
function Features() {
  const items = [{
    icon: "radar",
    title: "Real-time risk scoring",
    body: "Every active session is scored LOW, MEDIUM or HIGH as it happens — not in a nightly batch."
  }, {
    icon: "message-square",
    title: "Customizable nudges",
    body: "Write a different message per risk level. Change copy, offer, placement and timing without touching your theme."
  }, {
    icon: "trending-up",
    title: "Performance you can see",
    body: "Nudges shown, carts recovered, conversion rate and revenue, broken out by risk level."
  }];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--paper-000)",
      padding: "var(--space-13) 0"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...wrap,
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-10)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-6)",
      maxWidth: "62ch"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "cs-label"
  }, "What it does"), /*#__PURE__*/React.createElement("h2", {
    className: "cs-display",
    style: {
      fontSize: "var(--display-sm)",
      margin: 0
    }
  }, "Three moving parts. No developer.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3,minmax(0,1fr))",
      gap: "var(--space-7)"
    }
  }, items.map(it => /*#__PURE__*/React.createElement("div", {
    key: it.title,
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-6)",
      padding: "var(--space-8)",
      background: "var(--paper-050)",
      border: "1px solid var(--border-subtle)",
      borderRadius: "var(--radius-lg)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 38,
      height: 38,
      borderRadius: "var(--radius-md)",
      background: "var(--ink-050)",
      color: "var(--paper-000)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: it.icon,
    size: 18
  })), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: "var(--h3)",
      margin: 0
    }
  }, it.title), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: "var(--body-md)",
      color: "var(--text-muted)",
      lineHeight: "var(--body-leading-loose)"
    }
  }, it.body))))));
}
function NudgeShowcase() {
  const [level, setLevel] = React.useState("HIGH");
  const copy = {
    LOW: {
      headline: "Anything you're still deciding on?",
      body: "Our team answers questions in under a minute.",
      cta: "Chat with us"
    },
    MEDIUM: {
      headline: "Free shipping is already in your cart.",
      body: "Orders over $50 ship free — yours qualifies.",
      cta: "Keep shopping"
    },
    HIGH: {
      headline: "Take 10% off if you check out now.",
      body: "Code applies automatically at checkout.",
      cta: "Apply discount"
    }
  }[level];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--ink-050)",
      color: "var(--text-on-inverse)",
      padding: "var(--space-13) 0"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...wrap,
      display: "grid",
      gridTemplateColumns: "minmax(0,1fr) minmax(0,1fr)",
      gap: "var(--space-12)",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-7)",
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "cs-label",
    style: {
      color: "var(--ink-700)"
    }
  }, "The nudge"), /*#__PURE__*/React.createElement("h2", {
    className: "cs-display",
    style: {
      fontSize: "var(--display-sm)",
      color: "var(--paper-000)",
      margin: 0
    }
  }, "One message per risk level."), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      maxWidth: "46ch",
      fontSize: "var(--body-lg)",
      lineHeight: "var(--body-leading-loose)",
      color: "var(--text-on-inverse-muted)"
    }
  }, "A hesitant browser and an abandoning cart need different things. Write both, arm them independently, and let the score decide who sees what."), /*#__PURE__*/React.createElement(SegmentedControl, {
    options: ["LOW", "MEDIUM", "HIGH"],
    value: level,
    onChange: setLevel,
    style: {
      background: "var(--ink-200)",
      borderColor: "var(--ink-400)"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "var(--space-8)",
      flexWrap: "wrap"
    }
  }, [["Shown", "3,904"], ["Recovered", "164 carts"], ["Revenue", "$12,940"]].map(([k, v]) => /*#__PURE__*/React.createElement("div", {
    key: k,
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 3
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "cs-metric",
    style: {
      fontSize: "var(--metric-sm)",
      fontWeight: 700,
      color: "var(--paper-000)"
    }
  }, v), /*#__PURE__*/React.createElement("span", {
    className: "cs-label",
    style: {
      color: "var(--ink-700)"
    }
  }, k))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement(NudgePreview, {
    key: level,
    level: level,
    width: 360,
    headline: copy.headline,
    body: copy.body,
    cta: copy.cta
  }))));
}
function Proof() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--paper-050)",
      padding: "var(--space-13) 0"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...wrap,
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-9)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(4,minmax(0,1fr))",
      gap: "var(--space-7)"
    }
  }, /*#__PURE__*/React.createElement(MetricCard, {
    label: "Sessions scored",
    value: "18.4M",
    caption: "all stores",
    icon: "activity"
  }), /*#__PURE__*/React.createElement(MetricCard, {
    label: "Median lift",
    value: "+4.2%",
    delta: "+0.8%",
    caption: "nudged vs control",
    icon: "target",
    accent: true
  }), /*#__PURE__*/React.createElement(MetricCard, {
    label: "Recovered revenue",
    value: "$2.1M",
    caption: "last 90 days",
    icon: "banknote"
  }), /*#__PURE__*/React.createElement(MetricCard, {
    label: "Scoring latency",
    value: "38ms",
    caption: "p95",
    icon: "timer"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "minmax(0,1.4fr) minmax(0,1fr)",
      gap: "var(--space-7)",
      alignItems: "stretch"
    }
  }, /*#__PURE__*/React.createElement(Card, {
    padding: "var(--space-9)"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-7)"
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: "var(--h2)",
      fontWeight: 700,
      letterSpacing: "-0.02em",
      lineHeight: 1.28,
      color: "var(--text-heading)"
    }
  }, "\"We stopped guessing which visitors were about to bounce. The HIGH bucket converts at 7.3% with one line of copy.\""), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-5)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 34,
      height: 34,
      borderRadius: 99,
      background: "var(--paper-200)"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "flex",
      flexDirection: "column"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--body-sm)",
      fontWeight: 600,
      color: "var(--text-heading)"
    }
  }, "Retention lead, Northwind Supply"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--body-xs)",
      color: "var(--text-subtle)"
    }
  }, "Shopify Plus \xB7 9,000 orders/mo"))))), /*#__PURE__*/React.createElement("div", {
    className: "cs-grain",
    style: {
      background: "var(--gradient-brand)",
      borderRadius: "var(--radius-lg)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "var(--space-9)"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/mark-sparkles-white.png",
    alt: "",
    style: {
      width: "58%",
      height: "auto",
      position: "relative",
      zIndex: 1
    }
  })))));
}
function Footer() {
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: "var(--ink-050)",
      borderTop: "1px solid var(--border-inverse)",
      padding: "var(--space-11) 0 var(--space-9)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...wrap,
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-9)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "minmax(0,1.4fr) repeat(3,minmax(0,1fr))",
      gap: "var(--space-9)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-6)"
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    variant: "lockup",
    height: 20,
    assetBase: "../../assets"
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: "var(--body-sm)",
      color: "var(--ink-700)",
      maxWidth: "34ch"
    }
  }, "Detect at-risk shoppers in real time. Convert them with a customizable storefront nudge."), /*#__PURE__*/React.createElement("img", {
    src: "../../assets/lockup-live-shopify.png",
    alt: "Available on Shopify App Store",
    style: {
      width: 250,
      height: "auto",
      opacity: .95
    }
  })), [["Product", ["How it works", "Nudges", "Risk scoring", "Pricing"]], ["Resources", ["Docs", "Changelog", "Status", "Support"]], ["Company", ["About", "Privacy", "Terms", "Contact"]]].map(([h, links]) => /*#__PURE__*/React.createElement("div", {
    key: h,
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-5)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "cs-label",
    style: {
      color: "var(--ink-600)"
    }
  }, h), links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l,
    href: "#",
    style: {
      color: "var(--ink-800)",
      textDecoration: "none",
      fontSize: "var(--body-sm)"
    }
  }, l))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      gap: "var(--space-6)",
      borderTop: "1px solid var(--border-inverse)",
      paddingTop: "var(--space-7)",
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: "var(--body-xs)",
      color: "var(--ink-600)"
    }
  }, "\xA9 2026 ChurnSpotter"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: "var(--body-xs)",
      color: "var(--ink-600)"
    }
  }, "Built for Shopify"))));
}
function Landing() {
  React.useEffect(() => {
    if (window.lucide) window.lucide.createIcons();
  });
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--ink-050)"
    }
  }, /*#__PURE__*/React.createElement(Nav, null), /*#__PURE__*/React.createElement(Hero, null), /*#__PURE__*/React.createElement(Features, null), /*#__PURE__*/React.createElement(NudgeShowcase, null), /*#__PURE__*/React.createElement(Proof, null), /*#__PURE__*/React.createElement(Pricing, {
    wrap: wrap
  }), /*#__PURE__*/React.createElement(Footer, null));
}
window.Landing = Landing;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing/Landing.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing/Pricing.jsx
try { (() => {
const {
  Button,
  Badge,
  Icon,
  Card
} = window.ChurnSpotterDesignSystem_ebdd2a;
const PLANS = [{
  name: "Starter",
  price: "$29",
  note: "up to 20k sessions/mo",
  features: ["Real-time risk scoring", "One nudge per risk level", "7-day performance history"],
  cta: "Start free trial",
  variant: "secondary"
}, {
  name: "Growth",
  price: "$79",
  note: "up to 150k sessions/mo",
  features: ["Everything in Starter", "Audience rules & A/B copy", "90-day history + CSV export", "Priority scoring queue"],
  cta: "Start free trial",
  variant: "primary",
  featured: true
}, {
  name: "Plus",
  price: "Talk to us",
  note: "unlimited sessions",
  features: ["Everything in Growth", "Checkout extension", "Dedicated scoring model", "SLA & onboarding"],
  cta: "Contact sales",
  variant: "secondary"
}];
function Pricing({
  wrap
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--paper-000)",
      padding: "var(--space-13) 0"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...wrap,
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-10)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "flex-end",
      justifyContent: "space-between",
      gap: "var(--space-8)",
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-6)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "cs-label"
  }, "Pricing"), /*#__PURE__*/React.createElement("h2", {
    className: "cs-display",
    style: {
      fontSize: "var(--display-sm)",
      margin: 0
    }
  }, "Pay for traffic you actually score.")), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--body-sm)",
      color: "var(--text-muted)"
    }
  }, "14-day trial. Cancel from the Shopify admin.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3,minmax(0,1fr))",
      gap: "var(--space-7)",
      alignItems: "start"
    }
  }, PLANS.map(p => /*#__PURE__*/React.createElement("div", {
    key: p.name,
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-7)",
      padding: "var(--space-8)",
      background: p.featured ? "var(--ink-050)" : "var(--paper-000)",
      color: p.featured ? "var(--text-on-inverse)" : "var(--text-body)",
      border: "1px solid " + (p.featured ? "var(--ink-050)" : "var(--border-subtle)"),
      borderRadius: "var(--radius-lg)",
      boxShadow: p.featured ? "var(--shadow-hard-mint)" : "var(--shadow-sm)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "var(--space-5)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--h4)",
      fontWeight: 700,
      color: p.featured ? "var(--paper-000)" : "var(--text-heading)"
    }
  }, p.name), p.featured ? /*#__PURE__*/React.createElement(Badge, {
    tone: "live",
    dot: true
  }, "Most armed") : null), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "cs-metric",
    style: {
      fontSize: "var(--metric-lg)",
      fontWeight: 700,
      color: p.featured ? "var(--paper-000)" : "var(--text-heading)"
    }
  }, p.price), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--body-sm)",
      color: p.featured ? "var(--ink-700)" : "var(--text-subtle)"
    }
  }, p.note)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-5)"
    }
  }, p.features.map(ft => /*#__PURE__*/React.createElement("span", {
    key: ft,
    style: {
      display: "flex",
      gap: "var(--space-5)",
      alignItems: "flex-start",
      fontSize: "var(--body-sm)",
      color: p.featured ? "var(--text-on-inverse-muted)" : "var(--text-body)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: p.featured ? "var(--mint-300)" : "var(--mint-600)",
      marginTop: 1
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 15
  })), ft))), /*#__PURE__*/React.createElement(Button, {
    variant: p.featured ? "accent" : "secondary",
    fullWidth: true
  }, p.cta))))));
}
window.Pricing = Pricing;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing/Pricing.jsx", error: String((e && e.message) || e) }); }

__ds_ns.LivePill = __ds_scope.LivePill;

__ds_ns.Logo = __ds_scope.Logo;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.MetricCard = __ds_scope.MetricCard;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Dialog = __ds_scope.Dialog;

__ds_ns.EmptyState = __ds_scope.EmptyState;

__ds_ns.NudgePreview = __ds_scope.NudgePreview;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.Tooltip = __ds_scope.Tooltip;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.SegmentedControl = __ds_scope.SegmentedControl;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.Textarea = __ds_scope.Textarea;

__ds_ns.SidebarNav = __ds_scope.SidebarNav;

__ds_ns.Tabs = __ds_scope.Tabs;

__ds_ns.TopBar = __ds_scope.TopBar;

__ds_ns.RiskBadge = __ds_scope.RiskBadge;

__ds_ns.RiskDistributionBar = __ds_scope.RiskDistributionBar;

__ds_ns.RiskMeter = __ds_scope.RiskMeter;

__ds_ns.SessionRow = __ds_scope.SessionRow;

})();
