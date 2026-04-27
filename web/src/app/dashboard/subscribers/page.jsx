"use client";

import { useState, useEffect } from "react";
import {
  Search,
  Plus,
  Download,
  CheckCircle,
  Clock,
  XCircle,
} from "lucide-react";
import DashboardShell from "@/components/DashboardShell";

const T = {
  bg: "#ECEAE3",
  card: "#FFFFFF",
  border: "#E2DED7",
  bl: "#EDEBE5",
  text: "#1C1917",
  muted: "#78716C",
  faint: "#A8A29E",
};
const serif = "'Playfair Display',Georgia,serif";
const mono = "'DM Mono','Courier New',monospace";
const gridBg = {
  backgroundImage:
    "linear-gradient(rgba(28,25,23,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(28,25,23,0.04) 1px,transparent 1px)",
  backgroundSize: "32px 32px",
};

const STATUS = {
  active: { icon: CheckCircle, color: "#059669", bg: "#ECFDF5" },
  paused: { icon: Clock, color: "#D97706", bg: "#FFFBEB" },
  cancelled: { icon: XCircle, color: "#DC2626", bg: "#FEF2F2" },
};

const CHIPS = [
  "vip",
  "failed payment",
  "missing address",
  "at-risk churn",
  "international",
  "new this month",
];

function StatusBadge({ status }) {
  const s = STATUS[status] || STATUS.active;
  const Icon = s.icon;
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 5,
        background: s.bg,
        color: s.color,
        borderRadius: 999,
        padding: "3px 10px",
        fontSize: 11,
        fontWeight: 600,
        fontFamily: mono,
      }}
    >
      <Icon size={10} strokeWidth={2.5} />
      {status}
    </span>
  );
}

export default function SubscribersPage() {
  const [subs, setSubs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [chip, setChip] = useState(null);

  useEffect(() => {
    setLoading(true);
    const qs = statusFilter ? `?status=${statusFilter}` : "";
    fetch(`/api/subscribers${qs}`)
      .then((r) => {
        if (!r.ok) throw new Error(`${r.status}`);
        return r.json();
      })
      .then((d) => setSubs(d.subscribers || []))
      .catch((e) => console.error("subscribers error:", e))
      .finally(() => setLoading(false));
  }, [statusFilter]);

  const fmt$ = (c) => (c ? `$${(c / 100).toFixed(0)}` : "$0");
  const fmtD = (d) =>
    d
      ? new Date(d).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "2-digit",
        })
      : "";

  const filtered = subs.filter((s) => {
    if (!search) return true;
    const q = search.toLowerCase();
    return (
      s.full_name?.toLowerCase().includes(q) ||
      s.email?.toLowerCase().includes(q)
    );
  });

  return (
    <DashboardShell activePage="subscribers">
      <div
        style={{
          background: T.bg,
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
                fontWeight: 700,
                color: T.text,
                letterSpacing: "-0.5px",
                fontFamily: serif,
                marginBottom: 4,
              }}
            >
              subscribers
            </h1>
            <p style={{ fontSize: 11, color: T.faint, fontFamily: mono }}>
              manage your member base and track engagement
            </p>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "7px 14px",
                borderRadius: 8,
                fontSize: 12,
                fontWeight: 500,
                background: T.card,
                color: T.muted,
                border: `1px solid ${T.border}`,
                cursor: "pointer",
              }}
            >
              <Download size={13} strokeWidth={1.8} />
              export csv
            </button>
            <a
              href="/dashboard/subscribers/new"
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
              add subscriber
            </a>
          </div>
        </div>

        <div
          style={{
            background: T.card,
            border: `1px solid ${T.border}`,
            borderRadius: 12,
            marginBottom: 20,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              padding: "13px 16px",
              borderBottom: `1px solid ${T.bl}`,
              display: "flex",
              gap: 9,
            }}
          >
            <div style={{ flex: 1, position: "relative" }}>
              <Search
                size={13}
                color={T.faint}
                style={{
                  position: "absolute",
                  left: 10,
                  top: "50%",
                  transform: "translateY(-50%)",
                }}
              />
              <input
                type="text"
                placeholder="search by name or email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{
                  width: "100%",
                  paddingLeft: 30,
                  paddingRight: 12,
                  height: 34,
                  border: `1px solid ${T.border}`,
                  borderRadius: 8,
                  fontSize: 12,
                  color: T.text,
                  outline: "none",
                  background: "#FAFAF8",
                  fontFamily: "inherit",
                }}
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              style={{
                padding: "0 12px",
                height: 34,
                border: `1px solid ${T.border}`,
                borderRadius: 8,
                fontSize: 12,
                color: T.text,
                background: T.card,
                outline: "none",
                fontFamily: "inherit",
                cursor: "pointer",
              }}
            >
              <option value="">all statuses</option>
              <option value="active">active</option>
              <option value="paused">paused</option>
              <option value="cancelled">cancelled</option>
            </select>
          </div>
          <div
            style={{
              padding: "10px 16px",
              display: "flex",
              gap: 6,
              flexWrap: "wrap",
            }}
          >
            {CHIPS.map((f) => (
              <button
                key={f}
                onClick={() => setChip(chip === f ? null : f)}
                style={{
                  padding: "3px 11px",
                  borderRadius: 999,
                  fontSize: 10,
                  fontWeight: 500,
                  cursor: "pointer",
                  fontFamily: mono,
                  background: chip === f ? T.text : T.bg,
                  color: chip === f ? "#fff" : T.muted,
                  border: `1px solid ${chip === f ? T.text : T.border}`,
                }}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div
          style={{
            fontSize: 11,
            color: T.faint,
            marginBottom: 12,
            fontFamily: mono,
          }}
        >
          {filtered.length} subscriber{filtered.length !== 1 ? "s" : ""}
        </div>

        <div
          style={{
            background: T.card,
            border: `1px solid ${T.border}`,
            borderRadius: 12,
            overflow: "hidden",
          }}
        >
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr
                style={{
                  borderBottom: `1px solid ${T.border}`,
                  background: "#FAFAF8",
                }}
              >
                {[
                  "subscriber",
                  "tier",
                  "status",
                  "location",
                  "joined",
                  "ltv",
                  "",
                ].map((c) => (
                  <th
                    key={c}
                    style={{
                      padding: "10px 16px",
                      textAlign: c === "" ? "right" : "left",
                      fontSize: 10,
                      fontWeight: 600,
                      color: T.faint,
                      textTransform: "uppercase",
                      letterSpacing: "0.07em",
                      whiteSpace: "nowrap",
                      fontFamily: mono,
                    }}
                  >
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td
                    colSpan={7}
                    style={{
                      padding: "48px",
                      textAlign: "center",
                      fontSize: 12,
                      color: T.faint,
                      fontFamily: mono,
                    }}
                  >
                    loading subscribers...
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    style={{
                      padding: "48px",
                      textAlign: "center",
                      fontSize: 12,
                      color: T.faint,
                      fontFamily: mono,
                    }}
                  >
                    no subscribers found
                  </td>
                </tr>
              ) : (
                filtered.map((sub, idx) => (
                  <tr
                    key={sub.id}
                    style={{
                      borderBottom:
                        idx < filtered.length - 1
                          ? `1px solid ${T.bl}`
                          : "none",
                    }}
                  >
                    <td style={{ padding: "12px 16px" }}>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 10,
                        }}
                      >
                        <div
                          style={{
                            width: 30,
                            height: 30,
                            background: T.bg,
                            border: `1px solid ${T.border}`,
                            borderRadius: "50%",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                          }}
                        >
                          <span
                            style={{
                              fontSize: 11,
                              fontWeight: 700,
                              color: T.muted,
                            }}
                          >
                            {sub.full_name?.[0]?.toUpperCase()}
                          </span>
                        </div>
                        <div>
                          <div
                            style={{
                              fontSize: 13,
                              fontWeight: 600,
                              color: T.text,
                            }}
                          >
                            {sub.full_name}
                          </div>
                          <div
                            style={{
                              fontSize: 11,
                              color: T.faint,
                              fontFamily: mono,
                            }}
                          >
                            {sub.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: "12px 16px" }}>
                      <span
                        style={{
                          fontSize: 11,
                          color: T.muted,
                          background: T.bg,
                          border: `1px solid ${T.border}`,
                          borderRadius: 999,
                          padding: "3px 10px",
                          fontFamily: mono,
                        }}
                      >
                        {sub.tier_name || "no tier"}
                      </span>
                    </td>
                    <td style={{ padding: "12px 16px" }}>
                      <StatusBadge status={sub.subscription_status} />
                    </td>
                    <td style={{ padding: "12px 16px" }}>
                      <span style={{ fontSize: 12, color: T.muted }}>
                        {sub.city && sub.state_province
                          ? `${sub.city}, ${sub.state_province}`
                          : sub.country || "no address"}
                      </span>
                    </td>
                    <td style={{ padding: "12px 16px" }}>
                      <span
                        style={{
                          fontSize: 11,
                          color: T.faint,
                          fontFamily: mono,
                        }}
                      >
                        {fmtD(sub.signup_date)}
                      </span>
                    </td>
                    <td style={{ padding: "12px 16px" }}>
                      <span
                        style={{
                          fontSize: 13,
                          fontWeight: 700,
                          color: T.text,
                          fontFamily: serif,
                        }}
                      >
                        {fmt$(sub.total_spend_cents)}
                      </span>
                    </td>
                    <td style={{ padding: "12px 16px", textAlign: "right" }}>
                      <a
                        href={`/dashboard/subscribers/${sub.id}`}
                        style={{
                          fontSize: 12,
                          color: T.muted,
                          fontFamily: mono,
                          fontWeight: 500,
                        }}
                      >
                        view
                      </a>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardShell>
  );
}
