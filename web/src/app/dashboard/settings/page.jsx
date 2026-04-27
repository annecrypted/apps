"use client";

import { useState } from "react";
import {
  User,
  Bell,
  CreditCard,
  Globe,
  Lock,
  ChevronRight,
} from "lucide-react";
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

const SECTIONS = [
  {
    icon: User,
    label: "your profile",
    desc: "update your name, email, and studio bio",
  },
  {
    icon: Bell,
    label: "notifications",
    desc: "choose what updates you receive by email",
  },
  {
    icon: Globe,
    label: "public club page",
    desc: "edit how your club looks to new members",
  },
  {
    icon: CreditCard,
    label: "billing",
    desc: "manage your stamprly subscription",
  },
  {
    icon: Lock,
    label: "security",
    desc: "password and account access settings",
  },
];

export default function SettingsPage() {
  const [saved, setSaved] = useState(false);
  const [clubName, setClubName] = useState("wildflower press");
  const [senderName, setSenderName] = useState("wildflower press");
  const [bio, setBio] = useState(
    "a small studio shipping hand-made paper goods every month.",
  );
  const [country, setCountry] = useState("US");

  function handleSave(e) {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <DashboardShell activePage="settings">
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
            settings
          </h1>
          <p style={{ fontSize: 11, color: T.faint, fontFamily: mono }}>
            manage your club and account preferences
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "280px 1fr",
            gap: 24,
            alignItems: "start",
          }}
        >
          {/* sidebar nav */}
          <div
            style={{
              background: T.card,
              border: `1px solid ${T.border}`,
              borderRadius: 12,
              overflow: "hidden",
            }}
          >
            {SECTIONS.map((s, i) => {
              const Icon = s.icon;
              const isFirst = s.label === "your profile";
              return (
                <div
                  key={s.label}
                  style={{
                    padding: "14px 16px",
                    borderBottom:
                      i < SECTIONS.length - 1 ? `1px solid ${T.sub}` : "none",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    cursor: "pointer",
                    background: isFirst ? "#F5F3EE" : "transparent",
                  }}
                >
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 11 }}
                  >
                    <div
                      style={{
                        width: 28,
                        height: 28,
                        background: isFirst ? T.sub : "#F5F3EE",
                        border: `1px solid ${T.border}`,
                        borderRadius: 7,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <Icon size={13} color={T.muted} strokeWidth={1.8} />
                    </div>
                    <div>
                      <div
                        style={{
                          fontSize: 12,
                          fontWeight: isFirst ? 600 : 400,
                          color: T.text,
                        }}
                      >
                        {s.label}
                      </div>
                      <div
                        style={{
                          fontSize: 11,
                          color: T.faint,
                          fontFamily: mono,
                        }}
                      >
                        {s.desc}
                      </div>
                    </div>
                  </div>
                  <ChevronRight size={13} color={T.faint} />
                </div>
              );
            })}
          </div>

          {/* form */}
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
                  fontSize: 15,
                  fontWeight: 300,
                  color: T.text,
                  fontFamily: serif,
                }}
              >
                your profile
              </h2>
              <p
                style={{
                  fontSize: 11,
                  color: T.faint,
                  fontFamily: mono,
                  marginTop: 3,
                }}
              >
                how you and your club appear to your members
              </p>
            </div>
            <form onSubmit={handleSave} style={{ padding: "24px 22px" }}>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 20,
                  marginBottom: 20,
                }}
              >
                {[
                  {
                    label: "club name",
                    value: clubName,
                    setter: setClubName,
                    placeholder: "wildflower press",
                  },
                  {
                    label: "name on the envelope",
                    value: senderName,
                    setter: setSenderName,
                    placeholder: "your studio name",
                  },
                ].map((f) => (
                  <div key={f.label}>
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
                      value={f.value}
                      onChange={(e) => f.setter(e.target.value)}
                      placeholder={f.placeholder}
                      style={{
                        width: "100%",
                        padding: "9px 12px",
                        border: `1px solid ${T.border}`,
                        borderRadius: 8,
                        fontSize: 13,
                        color: T.text,
                        outline: "none",
                        background: "#FAFAF8",
                      }}
                    />
                  </div>
                ))}
              </div>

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
                  studio bio
                </label>
                <textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  rows={4}
                  placeholder="a few sentences about your club..."
                  style={{
                    width: "100%",
                    padding: "9px 12px",
                    border: `1px solid ${T.border}`,
                    borderRadius: 8,
                    fontSize: 13,
                    color: T.text,
                    outline: "none",
                    background: "#FAFAF8",
                    resize: "vertical",
                    lineHeight: 1.65,
                  }}
                />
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
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "9px 12px",
                    border: `1px solid ${T.border}`,
                    borderRadius: 8,
                    fontSize: 13,
                    color: T.text,
                    outline: "none",
                    background: "#FAFAF8",
                    cursor: "pointer",
                  }}
                >
                  <option value="US">united states</option>
                  <option value="CA">canada</option>
                  <option value="GB">united kingdom</option>
                  <option value="AU">australia</option>
                  <option value="DE">germany</option>
                  <option value="FR">france</option>
                </select>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <button
                  type="submit"
                  style={{
                    padding: "8px 20px",
                    background: T.text,
                    color: "#fff",
                    borderRadius: 8,
                    fontSize: 13,
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  save changes
                </button>
                {saved && (
                  <span
                    style={{ fontSize: 12, color: "#059669", fontFamily: mono }}
                  >
                    saved
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
