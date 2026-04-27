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

/**
 * Members page — replaces "subscribers" language throughout.
 * Shows every person who has joined the club with their plan,
 * status, location, and lifetime value.
 */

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

const STATUS = {
  active: {
    icon: CheckCircle,
    color: "#059669",
    bg: "#ECFDF5",
    label: "active",
  },
  paused: { icon: Clock, color: "#D97706", bg: "#FFFBEB", label: "paused" },
  cancelled: {
    icon: XCircle,
    color: "#DC2626",
    bg: "#FEF2F2",
    label: "left club",
  },
};

// supporter-profile filter chips
const CHIPS = [
  "most active",
  "payment issue",
  "address needed",
  "at risk of leaving",
  "international",
  "joined this month",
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
      {s.label}
    </span>
  );
}

export default function MembersPage() {
  const [members, setMembers] = useState([]);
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
      .then((d) => setMembers(d.subscribers || []))
      .catch((e) => console.error("members error:", e))
      .finally(() => setLoading(false));
  }, [statusFilter]);

  const fmt$ = (c) => (c ? `$${(c / 100).toFixed(0)}` : "$0");
  const fmtDate = (d) =>
    d
      ? new Date(d).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "2-digit",
        })
      : "";

  const displayed = members.filter((m) => {
    if (!search) return true;
    const q = search.toLowerCase();
    return (
      m.full_name?.toLowerCase().includes(q) ||
      m.email?.toLowerCase().includes(q)
    );
  });

  return (
    <DashboardShell activePage="members">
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
              members
            </h1>
            <p style={{ fontSize: 11, color: T.faint, fontFamily: mono }}>
              everyone who has joined your club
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
              export list
            </button>
            <a
              href="/dashboard/members/new"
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
              add member
            </a>
          </div>
        </div>

        {/* search bar */}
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
              borderBottom: `1px solid ${T.sub}`,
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
                cursor: "pointer",
              }}
            >
              <option value="">all members</option>
              <option value="active">active</option>
              <option value="paused">paused</option>
              <option value="cancelled">left club</option>
            </select>
          </div>
          {/* filter chips */}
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
                  background: chip === f ? T.text : "#F5F3EE",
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
          {displayed.length} member{displayed.length !== 1 ? "s" : ""}
        </div>

        {/* table */}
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
                  "member",
                  "plan",
                  "status",
                  "location",
                  "joined",
                  "spent",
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
                      padding: 48,
                      textAlign: "center",
                      fontSize: 12,
                      color: T.faint,
                      fontFamily: mono,
                    }}
                  >
                    loading members...
                  </td>
                </tr>
              ) : displayed.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    style={{
                      padding: 48,
                      textAlign: "center",
                      fontSize: 12,
                      color: T.faint,
                      fontFamily: mono,
                    }}
                  >
                    no members found
                  </td>
                </tr>
              ) : (
                displayed.map((m, i) => (
                  <tr
                    key={m.id}
                    style={{
                      borderBottom:
                        i < displayed.length - 1
                          ? `1px solid ${T.sub}`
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
                            background: "#F5F3EE",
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
                            {m.full_name?.[0]?.toUpperCase()}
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
                            {m.full_name}
                          </div>
                          <div
                            style={{
                              fontSize: 11,
                              color: T.faint,
                              fontFamily: mono,
                            }}
                          >
                            {m.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: "12px 16px" }}>
                      <span
                        style={{
                          fontSize: 11,
                          color: T.muted,
                          background: "#F5F3EE",
                          border: `1px solid ${T.border}`,
                          borderRadius: 999,
                          padding: "3px 10px",
                          fontFamily: mono,
                        }}
                      >
                        {m.tier_name || "no plan"}
                      </span>
                    </td>
                    <td style={{ padding: "12px 16px" }}>
                      <StatusBadge status={m.subscription_status} />
                    </td>
                    <td style={{ padding: "12px 16px" }}>
                      <span style={{ fontSize: 12, color: T.muted }}>
                        {m.city && m.state_province
                          ? `${m.city}, ${m.state_province}`
                          : m.country || "no address"}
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
                        {fmtDate(m.signup_date)}
                      </span>
                    </td>
                    <td style={{ padding: "12px 16px" }}>
                      <span
                        style={{
                          fontSize: 13,
                          fontWeight: 300,
                          color: T.text,
                          fontFamily: serif,
                        }}
                      >
                        {fmt$(m.total_spend_cents)}
                      </span>
                    </td>
                    <td style={{ padding: "12px 16px", textAlign: "right" }}>
                      <a
                        href={`/dashboard/members/${m.id}`}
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
