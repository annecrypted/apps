"use client";

import { useState } from "react";
import { Mail, Plus, Search, Clock, CheckCircle } from "lucide-react";
import DashboardShell from "@/components/DashboardShell";

/**
 * Messages page stub.
 * Lets creators send notes to their members.
 * Full send flow to be built in a later pass.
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

const SAMPLE_MESSAGES = [
  {
    id: 1,
    subject: "may drop is on its way",
    status: "sent",
    recipients: 47,
    opened: 32,
    sent_at: "2026-04-28T10:00:00Z",
  },
  {
    id: 2,
    subject: "april drop recap + what's coming in may",
    status: "sent",
    recipients: 44,
    opened: 38,
    sent_at: "2026-04-10T09:00:00Z",
  },
  {
    id: 3,
    subject: "welcome to wildflower press",
    status: "draft",
    recipients: 0,
    opened: 0,
    sent_at: null,
  },
];

export default function MessagesPage() {
  const [search, setSearch] = useState("");
  const fmtDate = (d) =>
    d
      ? new Date(d).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        })
      : "";
  const openRate = (m) =>
    m.recipients > 0 ? `${Math.round((m.opened / m.recipients) * 100)}%` : "-";

  return (
    <DashboardShell activePage="messages">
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
              messages
            </h1>
            <p style={{ fontSize: 11, color: T.faint, fontFamily: mono }}>
              send notes, updates, and love letters to your members
            </p>
          </div>
          <a
            href="/dashboard/messages/new"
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
            write a message
          </a>
        </div>

        {/* search */}
        <div style={{ position: "relative", marginBottom: 20 }}>
          <Search
            size={13}
            color={T.faint}
            style={{
              position: "absolute",
              left: 12,
              top: "50%",
              transform: "translateY(-50%)",
            }}
          />
          <input
            type="text"
            placeholder="search messages..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: "100%",
              paddingLeft: 34,
              paddingRight: 14,
              height: 38,
              border: `1px solid ${T.border}`,
              borderRadius: 9,
              fontSize: 12,
              color: T.text,
              outline: "none",
              background: T.card,
              fontFamily: "inherit",
            }}
          />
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
                {["subject", "status", "sent to", "opened", "sent", ""].map(
                  (c) => (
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
                        fontFamily: mono,
                      }}
                    >
                      {c}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {SAMPLE_MESSAGES.filter(
                (m) => !search || m.subject.includes(search.toLowerCase()),
              ).map((msg, i, arr) => (
                <tr
                  key={msg.id}
                  style={{
                    borderBottom:
                      i < arr.length - 1 ? `1px solid ${T.sub}` : "none",
                  }}
                >
                  <td style={{ padding: "13px 16px" }}>
                    <div
                      style={{ display: "flex", alignItems: "center", gap: 10 }}
                    >
                      <div
                        style={{
                          width: 30,
                          height: 30,
                          background: "#F5F3EE",
                          border: `1px solid ${T.border}`,
                          borderRadius: 7,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        <Mail size={13} color={T.faint} strokeWidth={1.8} />
                      </div>
                      <span
                        style={{ fontSize: 13, fontWeight: 500, color: T.text }}
                      >
                        {msg.subject}
                      </span>
                    </div>
                  </td>
                  <td style={{ padding: "13px 16px" }}>
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 5,
                        borderRadius: 999,
                        padding: "3px 10px",
                        fontSize: 11,
                        fontWeight: 600,
                        fontFamily: mono,
                        background:
                          msg.status === "sent" ? "#ECFDF5" : "#FFFBEB",
                        color: msg.status === "sent" ? "#059669" : "#D97706",
                      }}
                    >
                      {msg.status === "sent" ? (
                        <CheckCircle size={10} strokeWidth={2.5} />
                      ) : (
                        <Clock size={10} strokeWidth={2.5} />
                      )}
                      {msg.status}
                    </span>
                  </td>
                  <td style={{ padding: "13px 16px" }}>
                    <span
                      style={{ fontSize: 12, color: T.muted, fontFamily: mono }}
                    >
                      {msg.recipients > 0 ? msg.recipients : "-"}
                    </span>
                  </td>
                  <td style={{ padding: "13px 16px" }}>
                    <span
                      style={{ fontSize: 12, color: T.muted, fontFamily: mono }}
                    >
                      {openRate(msg)}
                    </span>
                  </td>
                  <td style={{ padding: "13px 16px" }}>
                    <span
                      style={{ fontSize: 11, color: T.faint, fontFamily: mono }}
                    >
                      {fmtDate(msg.sent_at) || "not sent"}
                    </span>
                  </td>
                  <td style={{ padding: "13px 16px", textAlign: "right" }}>
                    <a
                      href={`/dashboard/messages/${msg.id}`}
                      style={{ fontSize: 12, color: T.muted, fontFamily: mono }}
                    >
                      view
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardShell>
  );
}
