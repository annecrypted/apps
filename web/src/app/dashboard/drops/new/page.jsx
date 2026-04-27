"use client";

import { useState, useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import DashboardShell from "@/components/DashboardShell";

/**
 * New drop planner.
 * Creates a drop record in the database so packing can begin.
 */

const T = {
  pageBg: "#ECEAE3",
  card: "#FFFFFF",
  border: "#E2DED7",
  sub: "#EAE8E1",
  text: "#1C1917",
  muted: "#78716C",
  faint: "#A8A29E",
  red: "#DC2626",
};
const serif = "'Tiempos', Georgia, serif";
const mono = "'DM Mono', 'Courier New', monospace";
const gridBg = {
  backgroundImage:
    "linear-gradient(rgba(28,25,23,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(28,25,23,0.04) 1px,transparent 1px)",
  backgroundSize: "32px 32px",
};

function Field({ label, children }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <label
        style={{
          display: "block",
          fontSize: 11,
          fontWeight: 500,
          color: T.muted,
          marginBottom: 6,
          textTransform: "uppercase",
          letterSpacing: "0.06em",
          fontFamily: mono,
        }}
      >
        {label}
      </label>
      {children}
    </div>
  );
}

export default function NewDropPage() {
  const [title, setTitle] = useState("");
  const [month, setMonth] = useState("");
  const [description, setDesc] = useState("");
  const [items, setItems] = useState("");
  const [shipDate, setShipDate] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  async function handleCreate(e) {
    e.preventDefault();
    if (!title.trim()) {
      setError("give your drop a title");
      return;
    }
    setSaving(true);
    setError(null);
    try {
      const res = await fetch("/api/drops", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          month,
          description,
          includedItems: items,
          estimatedShipDate: shipDate,
        }),
      });
      if (!res.ok) throw new Error(`${res.status}`);
      window.location.href = "/dashboard/drops";
    } catch (err) {
      console.error("create drop error:", err);
      setError("something went wrong. please try again.");
    } finally {
      setSaving(false);
    }
  }

  const input = {
    width: "100%",
    padding: "9px 12px",
    border: `1px solid ${T.border}`,
    borderRadius: 8,
    fontSize: 13,
    color: T.text,
    outline: "none",
    background: "#FAFAF8",
    fontFamily: "inherit",
  };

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
        <div style={{ marginBottom: 28 }}>
          <a
            href="/dashboard/drops"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              fontSize: 12,
              color: T.faint,
              fontFamily: mono,
              marginBottom: 14,
            }}
          >
            <ArrowLeft size={13} />
            back to drops
          </a>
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
            plan a drop
          </h1>
          <p style={{ fontSize: 11, color: T.faint, fontFamily: mono }}>
            set up this month's mailing campaign
          </p>
        </div>

        <div style={{ maxWidth: 640 }}>
          <div
            style={{
              background: T.card,
              border: `1px solid ${T.border}`,
              borderRadius: 12,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                padding: "18px 22px",
                borderBottom: `1px solid ${T.sub}`,
              }}
            >
              <h2
                style={{
                  fontSize: 14,
                  fontWeight: 300,
                  color: T.text,
                  fontFamily: serif,
                }}
              >
                drop details
              </h2>
            </div>
            <form onSubmit={handleCreate} style={{ padding: "24px 22px" }}>
              {error && (
                <div
                  style={{
                    background: "#FEF2F2",
                    border: "1px solid #FECACA",
                    borderRadius: 8,
                    padding: "10px 14px",
                    fontSize: 12,
                    color: T.red,
                    marginBottom: 20,
                    fontFamily: mono,
                  }}
                >
                  {error}
                </div>
              )}

              <Field label="drop title">
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="may wildflower drop"
                  style={input}
                />
              </Field>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 20,
                }}
              >
                <Field label="month">
                  <input
                    type="text"
                    value={month}
                    onChange={(e) => setMonth(e.target.value)}
                    placeholder="may 2026"
                    style={input}
                  />
                </Field>
                <Field label="send date">
                  <input
                    type="date"
                    value={shipDate}
                    onChange={(e) => setShipDate(e.target.value)}
                    style={input}
                  />
                </Field>
              </div>

              <Field label="what is in this drop">
                <input
                  type="text"
                  value={items}
                  onChange={(e) => setItems(e.target.value)}
                  placeholder="6 postcards, 2 sticker sheets, 1 zine..."
                  style={input}
                />
              </Field>

              <Field label="notes for the packing desk">
                <textarea
                  value={description}
                  onChange={(e) => setDesc(e.target.value)}
                  rows={4}
                  placeholder="anything your team should know about this drop..."
                  style={{ ...input, resize: "vertical", lineHeight: 1.65 }}
                />
              </Field>

              <div style={{ display: "flex", gap: 10, paddingTop: 4 }}>
                <button
                  type="submit"
                  disabled={saving}
                  style={{
                    padding: "9px 20px",
                    background: T.text,
                    color: "#fff",
                    borderRadius: 8,
                    fontSize: 13,
                    fontWeight: 600,
                    cursor: saving ? "not-allowed" : "pointer",
                    opacity: saving ? 0.6 : 1,
                  }}
                >
                  {saving ? "creating..." : "create drop"}
                </button>
                <a
                  href="/dashboard/drops"
                  style={{
                    padding: "9px 20px",
                    background: "#F5F3EE",
                    color: T.muted,
                    borderRadius: 8,
                    fontSize: 13,
                    fontWeight: 500,
                    border: `1px solid ${T.border}`,
                  }}
                >
                  cancel
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
