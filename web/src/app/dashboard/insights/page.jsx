"use client";

import { useState, useEffect } from "react";
import {
  TrendingUp,
  Users,
  DollarSign,
  Heart,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import DashboardShell from "@/components/DashboardShell";

/**
 * Club insights page.
 * Replaces "analytics" language with warm creator-native copy.
 * Shows how the club is growing and what's working.
 */

const T = {
  pageBg: "#ECEAE3",
  card: "#FFFFFF",
  border: "#E2DED7",
  sub: "#EAE8E1",
  text: "#1C1917",
  muted: "#78716C",
  faint: "#A8A29E",
  green: "#059669",
  greenBg: "#ECFDF5",
  red: "#DC2626",
  redBg: "#FEF2F2",
};
const serif = "'Tiempos', Georgia, serif";
const mono = "'DM Mono', 'Courier New', monospace";
const gridBg = {
  backgroundImage:
    "linear-gradient(rgba(28,25,23,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(28,25,23,0.04) 1px,transparent 1px)",
  backgroundSize: "32px 32px",
};

function InsightCard({ label, value, change, up, note, icon: Icon }) {
  return (
    <div
      style={{
        background: T.card,
        border: `1px solid ${T.border}`,
        borderRadius: 12,
        padding: 22,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: 14,
        }}
      >
        <div
          style={{
            width: 32,
            height: 32,
            background: "#F5F3EE",
            border: `1px solid ${T.sub}`,
            borderRadius: 8,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Icon size={14} color={T.muted} strokeWidth={1.7} />
        </div>
        {change !== undefined && (
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 4,
              fontSize: 11,
              fontWeight: 600,
              fontFamily: mono,
              color: up ? T.green : T.red,
              background: up ? T.greenBg : T.redBg,
              borderRadius: 999,
              padding: "3px 9px",
            }}
          >
            {up ? <ArrowUpRight size={11} /> : <ArrowDownRight size={11} />}
            {change}
          </span>
        )}
      </div>
      <div
        style={{
          fontSize: 32,
          fontWeight: 300,
          color: T.text,
          letterSpacing: "-0.5px",
          fontFamily: serif,
          lineHeight: 1,
          marginBottom: 6,
        }}
      >
        {value}
      </div>
      <div
        style={{
          fontSize: 12,
          fontWeight: 500,
          color: T.text,
          marginBottom: 3,
        }}
      >
        {label}
      </div>
      {note && (
        <div style={{ fontSize: 11, color: T.faint, fontFamily: mono }}>
          {note}
        </div>
      )}
    </div>
  );
}

export default function ClubInsightsPage() {
  const [metrics, setMetrics] = useState(null);

  useEffect(() => {
    fetch("/api/dashboard/metrics")
      .then((r) => r.json())
      .then((d) => setMetrics(d))
      .catch((e) => console.error("insights error:", e));
  }, []);

  const fmt$ = (c) => (c ? `$${(c / 100).toLocaleString()}` : "$0");

  return (
    <DashboardShell activePage="insights">
      <div
        style={{
          background: T.pageBg,
          ...gridBg,
          minHeight: "100vh",
          padding: "36px 40px",
        }}
      >
        <div style={{ marginBottom: 28 }}>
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
            club insights
          </h1>
          <p style={{ fontSize: 11, color: T.faint, fontFamily: mono }}>
            see how your club is growing, how long members stay, and what is
            working best
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3,1fr)",
            gap: 14,
            marginBottom: 32,
          }}
        >
          <InsightCard
            label="active members"
            value={metrics?.activeSubscribers ?? 0}
            change="+12%"
            up={true}
            note="vs last month"
            icon={Users}
          />
          <InsightCard
            label="monthly revenue"
            value={fmt$(metrics?.mrrCents)}
            change="+8%"
            up={true}
            note="this month"
            icon={DollarSign}
          />
          <InsightCard
            label="members who left"
            value={`${metrics?.churnRate ?? 0}%`}
            change="-0.5%"
            up={true}
            note="lower is better"
            icon={Heart}
          />
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2,1fr)",
            gap: 14,
            marginBottom: 32,
          }}
        >
          {/* growth chart placeholder */}
          <div
            style={{
              background: T.card,
              border: `1px solid ${T.border}`,
              borderRadius: 12,
              padding: 22,
            }}
          >
            <div style={{ marginBottom: 14 }}>
              <span
                style={{
                  fontSize: 13,
                  fontWeight: 300,
                  color: T.text,
                  fontFamily: serif,
                }}
              >
                member growth
              </span>
              <p
                style={{
                  fontSize: 11,
                  color: T.faint,
                  fontFamily: mono,
                  marginTop: 3,
                }}
              >
                how your club has grown over time
              </p>
            </div>
            <div
              style={{
                height: 160,
                background: "#F5F3EE",
                borderRadius: 8,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div style={{ textAlign: "center" }}>
                <TrendingUp size={28} color={T.faint} strokeWidth={1.2} />
                <p
                  style={{
                    fontSize: 11,
                    color: T.faint,
                    fontFamily: mono,
                    marginTop: 8,
                  }}
                >
                  chart coming soon
                </p>
              </div>
            </div>
          </div>

          {/* retention */}
          <div
            style={{
              background: T.card,
              border: `1px solid ${T.border}`,
              borderRadius: 12,
              padding: 22,
            }}
          >
            <div style={{ marginBottom: 20 }}>
              <span
                style={{
                  fontSize: 13,
                  fontWeight: 300,
                  color: T.text,
                  fontFamily: serif,
                }}
              >
                how long members stay
              </span>
              <p
                style={{
                  fontSize: 11,
                  color: T.faint,
                  fontFamily: mono,
                  marginTop: 3,
                }}
              >
                average time before someone leaves the club
              </p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                {
                  label: "joined 0 to 3 months",
                  pct: 22,
                  members: metrics
                    ? Math.round((metrics.activeSubscribers || 0) * 0.22)
                    : 0,
                },
                {
                  label: "joined 3 to 6 months",
                  pct: 31,
                  members: metrics
                    ? Math.round((metrics.activeSubscribers || 0) * 0.31)
                    : 0,
                },
                {
                  label: "joined 6 to 12 months",
                  pct: 28,
                  members: metrics
                    ? Math.round((metrics.activeSubscribers || 0) * 0.28)
                    : 0,
                },
                {
                  label: "over 1 year",
                  pct: 19,
                  members: metrics
                    ? Math.round((metrics.activeSubscribers || 0) * 0.19)
                    : 0,
                },
              ].map((row) => (
                <div key={row.label}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: 5,
                    }}
                  >
                    <span
                      style={{ fontSize: 11, color: T.muted, fontFamily: mono }}
                    >
                      {row.label}
                    </span>
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 600,
                        color: T.text,
                        fontFamily: mono,
                      }}
                    >
                      {row.members} members
                    </span>
                  </div>
                  <div
                    style={{
                      height: 5,
                      background: "#F5F3EE",
                      borderRadius: 999,
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        height: "100%",
                        width: `${row.pct}%`,
                        background: T.text,
                        borderRadius: 999,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* plan breakdown */}
        <div
          style={{
            background: T.card,
            border: `1px solid ${T.border}`,
            borderRadius: 12,
            padding: 22,
          }}
        >
          <div style={{ marginBottom: 16 }}>
            <span
              style={{
                fontSize: 13,
                fontWeight: 300,
                color: T.text,
                fontFamily: serif,
              }}
            >
              members by plan
            </span>
            <p
              style={{
                fontSize: 11,
                color: T.faint,
                fontFamily: mono,
                marginTop: 3,
              }}
            >
              which plans your members have chosen
            </p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3,1fr)",
              gap: 12,
            }}
          >
            {[
              { name: "seedling", pct: 30, price: "$8/mo" },
              { name: "bloom", pct: 50, price: "$15/mo" },
              { name: "garden", pct: 20, price: "$28/mo" },
            ].map((plan) => (
              <div
                key={plan.name}
                style={{
                  background: "#FAFAF8",
                  border: `1px solid ${T.border}`,
                  borderRadius: 9,
                  padding: 16,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    marginBottom: 10,
                  }}
                >
                  <span
                    style={{
                      fontSize: 13,
                      fontWeight: 300,
                      color: T.text,
                      fontFamily: serif,
                    }}
                  >
                    {plan.name}
                  </span>
                  <span
                    style={{ fontSize: 11, color: T.faint, fontFamily: mono }}
                  >
                    {plan.price}
                  </span>
                </div>
                <div
                  style={{
                    fontSize: 22,
                    fontWeight: 300,
                    color: T.text,
                    fontFamily: serif,
                    marginBottom: 8,
                  }}
                >
                  {plan.pct}%
                </div>
                <div
                  style={{
                    height: 4,
                    background: "#ECEAE3",
                    borderRadius: 999,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      width: `${plan.pct}%`,
                      background: T.text,
                      borderRadius: 999,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
