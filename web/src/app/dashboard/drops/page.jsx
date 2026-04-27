"use client";

import { useState, useEffect } from "react";
import { Plus, Package, Calendar, CheckCircle, Users } from "lucide-react";
import DashboardShell from "@/components/DashboardShell";

const T = {
  pageBg: "#ECEAE3",
  card: "#FFFFFF",
  border: "#E2DED7",
  sub: "#EAE8E1",
  text: "#1C1917",
  muted: "#78716C",
  faint: "#A8A29E",
};
const serif = "'Tiempos', Georgia, serif";
const mono = "'DM Mono', 'Courier New', monospace";
const gridBg = {
  backgroundImage:
    "linear-gradient(rgba(28,25,23,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(28,25,23,0.04) 1px,transparent 1px)",
  backgroundSize: "32px 32px",
};

const STATUS_STYLES = {
  draft: { color: "#78716C", bg: "#F5F3EE", label: "draft" },
  scheduled: { color: "#2563EB", bg: "#EFF6FF", label: "scheduled" },
  packing: { color: "#D97706", bg: "#FFFBEB", label: "packing" },
  labels_ready: { color: "#7C3AED", bg: "#F5F3FF", label: "labels ready" },
  shipped: { color: "#059669", bg: "#ECFDF5", label: "in the mail" },
  completed: { color: "#059669", bg: "#ECFDF5", label: "delivered" },
};

const TABS = ["all drops", "in progress", "delivered"];

function StatusBadge({ status }) {
  const s = STATUS_STYLES[status] || STATUS_STYLES.draft;
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        background: s.bg,
        color: s.color,
        borderRadius: 999,
        padding: "3px 10px",
        fontSize: 11,
        fontWeight: 600,
        fontFamily: mono,
      }}
    >
      {s.label}
    </span>
  );
}

export default function MailDropsPage() {
  const [drops, setDrops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState("all drops");

  useEffect(() => {
    fetch("/api/drops")
      .then((r) => {
        if (!r.ok) throw new Error(`${r.status}`);
        return r.json();
      })
      .then((d) => setDrops(d.drops || []))
      .catch((e) => console.error("drops error:", e))
      .finally(() => setLoading(false));
  }, []);

  const fmtDate = (d) =>
    d
      ? new Date(d).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        })
      : "not set";

  const filtered = drops.filter((d) => {
    if (tab === "in progress")
      return ["packing", "labels_ready", "scheduled"].includes(d.status);
    if (tab === "delivered") return d.status === "completed";
    return true;
  });

  return (
    <DashboardShell activePage="drops">
      <div
        style={{
          background: T.pageBg,
          ...gridBg,
          minHeight: "100vh",
          padding: "36px 40px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            marginBottom: 28,
          }}
        >
          <div>
            <h1
              style={{
                fontSize: 26,
                fontWeight: 300,
                color: T.text,
                letterSpacing: "-0.3px",
                fontFamily: serif,
                marginBottom: 4,
              }}
            >
              mail drops
            </h1>
            <p style={{ fontSize: 11, color: T.faint, fontFamily: mono }}>
              every box of joy you have sent or are preparing
            </p>
          </div>
          <a
            href="/dashboard/drops/new"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "7px 14px",
              borderRadius: 8,
              fontSize: 12,
              fontWeight: 600,
              background: T.text,
              color: "#fff",
            }}
          >
            <Plus size={13} strokeWidth={2} />
            plan a drop
          </a>
        </div>

        <div
          style={{
            display: "flex",
            borderBottom: `1px solid ${T.border}`,
            marginBottom: 24,
          }}
        >
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              style={{
                padding: "8px 16px",
                fontSize: 12,
                fontWeight: 500,
                cursor: "pointer",
                background: "transparent",
                border: "none",
                fontFamily: mono,
                color: tab === t ? T.text : T.faint,
                borderBottom:
                  tab === t ? `2px solid ${T.text}` : "2px solid transparent",
                marginBottom: -1,
              }}
            >
              {t}
            </button>
          ))}
        </div>

        {loading ? (
          <div
            style={{
              textAlign: "center",
              padding: 48,
              fontSize: 12,
              color: T.faint,
              fontFamily: mono,
            }}
          >
            loading drops...
          </div>
        ) : filtered.length === 0 ? (
          <div
            style={{
              background: T.card,
              border: `1px solid ${T.border}`,
              borderRadius: 12,
              padding: 64,
              textAlign: "center",
            }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                background: "#F5F3EE",
                border: `1px solid ${T.border}`,
                borderRadius: 12,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 16px",
              }}
            >
              <Package size={18} color={T.faint} strokeWidth={1.5} />
            </div>
            <h3
              style={{
                fontSize: 18,
                fontWeight: 300,
                color: T.text,
                fontFamily: serif,
                marginBottom: 8,
              }}
            >
              no drops here yet
            </h3>
            <p
              style={{
                fontSize: 12,
                color: T.faint,
                marginBottom: 24,
                fontFamily: mono,
              }}
            >
              plan your first drop to kick off your first month of mail
            </p>
            <a
              href="/dashboard/drops/new"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "8px 16px",
                borderRadius: 8,
                fontSize: 12,
                fontWeight: 600,
                background: T.text,
                color: "#fff",
              }}
            >
              <Plus size={13} />
              plan a drop
            </a>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {filtered.map((drop) => {
              const packed = drop.packed_count || 0;
              const total = drop.total_shipments || 0;
              const pct = total > 0 ? Math.round((packed / total) * 100) : 0;
              return (
                <a
                  key={drop.id}
                  href={`/dashboard/drops/${drop.id}`}
                  style={{
                    display: "block",
                    background: T.card,
                    border: `1px solid ${T.border}`,
                    borderRadius: 12,
                    padding: 22,
                    textDecoration: "none",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      marginBottom: 14,
                    }}
                  >
                    <div style={{ flex: 1 }}>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 10,
                          flexWrap: "wrap",
                          marginBottom: 6,
                        }}
                      >
                        <h3
                          style={{
                            fontSize: 15,
                            fontWeight: 300,
                            color: T.text,
                            fontFamily: serif,
                          }}
                        >
                          {drop.title}
                        </h3>
                        <StatusBadge status={drop.status} />
                        {drop.month && (
                          <span
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: 5,
                              background: "#F5F3EE",
                              border: `1px solid ${T.border}`,
                              borderRadius: 999,
                              padding: "3px 10px",
                              fontSize: 11,
                              color: T.faint,
                              fontFamily: mono,
                            }}
                          >
                            <Calendar size={10} />
                            {drop.month}
                          </span>
                        )}
                      </div>
                      {drop.description && (
                        <p
                          style={{
                            fontSize: 12,
                            color: T.muted,
                            fontFamily: mono,
                            lineHeight: 1.6,
                          }}
                        >
                          {drop.description}
                        </p>
                      )}
                      {drop.included_items && (
                        <p
                          style={{
                            fontSize: 12,
                            color: T.muted,
                            marginTop: 4,
                            fontFamily: mono,
                          }}
                        >
                          <span style={{ color: T.faint }}>in the box: </span>
                          {drop.included_items}
                        </p>
                      )}
                    </div>
                  </div>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(4,1fr)",
                      gap: 16,
                      paddingTop: 14,
                      borderTop: `1px solid ${T.sub}`,
                    }}
                  >
                    {[
                      {
                        icon: Users,
                        label: "parcels",
                        val: total,
                        isText: false,
                      },
                      {
                        icon: Package,
                        label: "packed",
                        val: packed,
                        isText: false,
                      },
                      {
                        icon: CheckCircle,
                        label: "delivered",
                        val: drop.delivered_count || 0,
                        isText: false,
                      },
                      {
                        icon: Calendar,
                        label: "send date",
                        val: fmtDate(drop.estimated_ship_date),
                        isText: true,
                      },
                    ].map((stat) => {
                      const Icon = stat.icon;
                      return (
                        <div key={stat.label}>
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: 5,
                              marginBottom: 4,
                            }}
                          >
                            <Icon size={11} color={T.faint} strokeWidth={1.8} />
                            <span
                              style={{
                                fontSize: 10,
                                color: T.faint,
                                fontFamily: mono,
                                textTransform: "uppercase",
                                letterSpacing: "0.06em",
                              }}
                            >
                              {stat.label}
                            </span>
                          </div>
                          <div
                            style={{
                              fontSize: stat.isText ? 12 : 18,
                              fontWeight: 300,
                              color: T.text,
                              fontFamily: stat.isText ? mono : serif,
                            }}
                          >
                            {stat.val}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {total > 0 && (
                    <div style={{ marginTop: 14 }}>
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          marginBottom: 5,
                        }}
                      >
                        <span
                          style={{
                            fontSize: 10,
                            color: T.faint,
                            fontFamily: mono,
                            textTransform: "uppercase",
                            letterSpacing: "0.06em",
                          }}
                        >
                          packing desk
                        </span>
                        <span
                          style={{
                            fontSize: 11,
                            fontWeight: 600,
                            color: T.text,
                            fontFamily: mono,
                          }}
                        >
                          {pct}%
                        </span>
                      </div>
                      <div
                        style={{
                          height: 5,
                          background: "#F5F3EE",
                          borderRadius: 999,
                          overflow: "hidden",
                          border: `1px solid ${T.border}`,
                        }}
                      >
                        <div
                          style={{
                            height: "100%",
                            width: `${pct}%`,
                            background: T.text,
                            borderRadius: 999,
                            transition: "width 0.4s",
                          }}
                        />
                      </div>
                    </div>
                  )}
                </a>
              );
            })}
          </div>
        )}
      </div>
    </DashboardShell>
  );
}
