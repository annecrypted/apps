"use client";

import { useState } from "react";
import {
  Package,
  LayoutDashboard,
  Users,
  Layers,
  Mail,
  BarChart3,
  Settings,
  ChevronDown,
} from "lucide-react";

/**
 * DashboardShell
 *
 * Shared sidebar and layout wrapper for all studio pages.
 * Pure inline styles — no Tailwind or CSS build step required.
 *
 * Why we use PAGE_KEY_MAP: some pages pass legacy activePage values like
 * "subscribers" or "tiers". The map normalises them to current nav labels
 * so the active highlight always works, even during the transition period.
 */

const T = {
  pageBg: "#ECEAE3",
  sidebar: "#F7F5F0",
  card: "#FFFFFF",
  border: "#E2DED7",
  borderSub: "#EAE8E1",
  text: "#1C1917",
  muted: "#78716C",
  faint: "#A8A29E",
  hover: "#E7E5DE",
  active: "#DEDAD3",
};

const serif = "'Tiempos', Georgia, serif";
const mono = "'DM Mono', 'Courier New', monospace";

const NAV = [
  { label: "studio", href: "/dashboard", icon: LayoutDashboard },
  { label: "members", href: "/dashboard/members", icon: Users },
  { label: "club plans", href: "/dashboard/plans", icon: Layers },
  { label: "mail drops", href: "/dashboard/drops", icon: Package },
  { label: "messages", href: "/dashboard/messages", icon: Mail },
  { label: "club insights", href: "/dashboard/insights", icon: BarChart3 },
  { label: "settings", href: "/dashboard/settings", icon: Settings },
];

const PAGE_KEY_MAP = {
  dashboard: "studio",
  studio: "studio",
  members: "members",
  subscribers: "members",
  plans: "club plans",
  tiers: "club plans",
  drops: "mail drops",
  messages: "messages",
  insights: "club insights",
  analytics: "club insights",
  settings: "settings",
};

function NavItem({ item, isActive }) {
  const [hov, setHov] = useState(false);
  const Icon = item.icon;
  return (
    <a
      href={item.href}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 9,
        padding: "7px 11px",
        borderRadius: 7,
        marginBottom: 1,
        fontSize: 13,
        fontWeight: isActive ? 600 : 400,
        color: isActive ? T.text : hov ? T.text : T.muted,
        background: isActive ? T.active : hov ? T.hover : "transparent",
        transition: "all 0.1s",
        textDecoration: "none",
      }}
    >
      <Icon size={14} strokeWidth={isActive ? 2.2 : 1.7} />
      {item.label}
    </a>
  );
}

export default function DashboardShell({ children, activePage }) {
  const activeLabel = PAGE_KEY_MAP[activePage] || activePage;

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: T.pageBg }}>
      <aside
        style={{
          width: 220,
          minWidth: 220,
          background: T.sidebar,
          borderRight: `1px solid ${T.border}`,
          display: "flex",
          flexDirection: "column",
          position: "sticky",
          top: 0,
          height: "100vh",
          overflowY: "auto",
          zIndex: 40,
        }}
      >
        {/* wordmark */}
        <div
          style={{
            padding: "20px 18px 16px",
            borderBottom: `1px solid ${T.borderSub}`,
          }}
        >
          <a
            href="/dashboard"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 9,
              textDecoration: "none",
            }}
          >
            <div
              style={{
                width: 28,
                height: 28,
                background: T.text,
                borderRadius: 7,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <Package size={14} color="#fff" strokeWidth={2.2} />
            </div>
            <span
              style={{
                fontSize: 17,
                fontWeight: 300,
                color: T.text,
                letterSpacing: "-0.3px",
                fontFamily: serif,
              }}
            >
              stamprly
            </span>
          </a>
        </div>

        {/* club picker */}
        <div style={{ padding: "12px 12px 6px" }}>
          <button
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              gap: 9,
              padding: "9px 10px",
              borderRadius: 9,
              border: `1px solid ${T.border}`,
              background: T.card,
              cursor: "pointer",
            }}
          >
            <div
              style={{
                width: 26,
                height: 26,
                borderRadius: 6,
                background: "#FEF3C7",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <span style={{ fontSize: 11, fontWeight: 700, color: "#92400E" }}>
                W
              </span>
            </div>
            <div style={{ flex: 1, textAlign: "left", minWidth: 0 }}>
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 600,
                  color: T.text,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                wildflower press
              </div>
              <div style={{ fontSize: 10, color: T.faint, fontFamily: mono }}>
                your club
              </div>
            </div>
            <ChevronDown size={12} color={T.faint} />
          </button>
        </div>

        {/* nav */}
        <nav style={{ padding: "6px 8px", flex: 1 }}>
          <div
            style={{
              fontSize: 10,
              fontWeight: 500,
              color: T.faint,
              padding: "8px 11px 5px",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              fontFamily: mono,
            }}
          >
            studio
          </div>
          {NAV.map((item) => (
            <NavItem
              key={item.label}
              item={item}
              isActive={activeLabel === item.label}
            />
          ))}
        </nav>

        <div
          style={{
            padding: "12px 18px",
            borderTop: `1px solid ${T.borderSub}`,
          }}
        >
          <div style={{ fontSize: 10, color: T.faint, fontFamily: mono }}>
            v1.0.0
          </div>
        </div>
      </aside>

      <main style={{ flex: 1, minWidth: 0 }}>{children}</main>
    </div>
  );
}
