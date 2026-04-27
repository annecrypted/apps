"use client";

import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import DashboardShell from "@/components/DashboardShell";

/**
 * New member form.
 * Adds a member directly to the club without Stripe.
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

function Field({ label, children, half }) {
  return (
    <div style={{ marginBottom: 18, gridColumn: half ? "span 1" : "span 2" }}>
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

export default function NewMemberPage() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    stateProvince: "",
    postalCode: "",
    country: "US",
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  const update = (key) => (e) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.fullName || !form.email) {
      setError("name and email are required");
      return;
    }
    setSaving(true);
    setError(null);
    try {
      const res = await fetch("/api/subscribers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error(`${res.status}`);
      window.location.href = "/dashboard/members";
    } catch (err) {
      console.error("add member error:", err);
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
    <DashboardShell activePage="members">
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
            href="/dashboard/members"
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
            back to members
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
            add a member
          </h1>
          <p style={{ fontSize: 11, color: T.faint, fontFamily: mono }}>
            manually add someone to your club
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
                supporter details
              </h2>
            </div>
            <form onSubmit={handleSubmit} style={{ padding: "24px 22px" }}>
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

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 20,
                  marginBottom: 0,
                }}
              >
                <Field label="full name" half>
                  <input
                    type="text"
                    value={form.fullName}
                    onChange={update("fullName")}
                    placeholder="maya chen"
                    style={input}
                  />
                </Field>
                <Field label="email address" half>
                  <input
                    type="email"
                    value={form.email}
                    onChange={update("email")}
                    placeholder="maya@example.com"
                    style={input}
                  />
                </Field>
                <Field label="phone (optional)" half>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={update("phone")}
                    placeholder="+1 503 555 0100"
                    style={input}
                  />
                </Field>
                <div />
              </div>

              <div
                style={{
                  marginTop: 4,
                  paddingTop: 20,
                  borderTop: `1px solid ${T.sub}`,
                }}
              >
                <p
                  style={{
                    fontSize: 11,
                    color: T.faint,
                    fontFamily: mono,
                    marginBottom: 16,
                  }}
                >
                  shipping address
                </p>
                <Field label="street address">
                  <input
                    type="text"
                    value={form.addressLine1}
                    onChange={update("addressLine1")}
                    placeholder="123 main st"
                    style={input}
                  />
                </Field>
                <Field label="apartment / unit">
                  <input
                    type="text"
                    value={form.addressLine2}
                    onChange={update("addressLine2")}
                    placeholder="apt 2b"
                    style={input}
                  />
                </Field>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr 1fr",
                    gap: 16,
                    marginBottom: 18,
                  }}
                >
                  {[
                    { label: "city", key: "city", placeholder: "portland" },
                    { label: "state", key: "stateProvince", placeholder: "OR" },
                    {
                      label: "postal code",
                      key: "postalCode",
                      placeholder: "97201",
                    },
                  ].map((f) => (
                    <div key={f.key}>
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
                        {f.label}
                      </label>
                      <input
                        type="text"
                        value={form[f.key]}
                        onChange={update(f.key)}
                        placeholder={f.placeholder}
                        style={input}
                      />
                    </div>
                  ))}
                </div>
                <div style={{ marginBottom: 28 }}>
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
                    country
                  </label>
                  <select
                    value={form.country}
                    onChange={update("country")}
                    style={{ ...input, cursor: "pointer" }}
                  >
                    <option value="US">united states</option>
                    <option value="CA">canada</option>
                    <option value="GB">united kingdom</option>
                    <option value="AU">australia</option>
                  </select>
                </div>
              </div>

              <div style={{ display: "flex", gap: 10 }}>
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
                  {saving ? "adding..." : "add member"}
                </button>
                <a
                  href="/dashboard/members"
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
