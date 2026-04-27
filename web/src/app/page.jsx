"use client";

import { useState } from "react";
import {
  Package,
  Users,
  BarChart3,
  Mail,
  Layers,
  Zap,
  Check,
  ArrowRight,
  Globe,
} from "lucide-react";

const T = {
  bg: "#ECEAE3",
  card: "#FFFFFF",
  border: "#E2DED7",
  text: "#1C1917",
  muted: "#78716C",
  faint: "#A8A29E",
};
const serif = "'Tiempos', Georgia, serif";
const mono = "'DM Mono', 'Courier New', monospace";

const grid = {
  background: T.bg,
  backgroundImage:
    "linear-gradient(rgba(28,25,23,0.055) 1px,transparent 1px),linear-gradient(90deg,rgba(28,25,23,0.055) 1px,transparent 1px)",
  backgroundSize: "40px 40px",
};

const FEATURES = [
  {
    icon: Users,
    title: "member hub",
    desc: "keep your club organized, manage renewals, update addresses, and help members stay subscribed.",
    points: [
      "supporter profiles",
      "smart address check",
      "most active members",
    ],
  },
  {
    icon: Package,
    title: "monthly mail drops",
    desc: "prepare each month's mail, pack with confidence, and send every drop smoothly.",
    points: ["drop planner", "packing desk", "print labels in batches"],
  },
  {
    icon: Mail,
    title: "mail labels",
    desc: "generate labels for thermal or sheet printers, sort by destination.",
    points: ["bulk label generation", "international support", "tracking"],
  },
  {
    icon: BarChart3,
    title: "club insights",
    desc: "see how your club is growing, how long members stay, and what's working best.",
    points: ["revenue overview", "growth over time", "member retention"],
  },
  {
    icon: Globe,
    title: "your public club page",
    desc: "share your story, show past mail drops, and welcome new members.",
    points: ["custom branding", "club plan showcase", "secure checkout"],
  },
  {
    icon: Layers,
    title: "club plans",
    desc: "offer monthly or yearly plans at whatever price feels right.",
    points: ["flexible pricing", "waitlist mode", "featured plans"],
  },
];

export default function HomePage() {
  const [hn, setHn] = useState(null);

  return (
    <div style={{ minHeight: "100vh", ...grid }}>
      {/* nav */}
      <nav
        style={{
          background: "rgba(252,251,249,0.88)",
          borderBottom: `1px solid ${T.border}`,
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
          position: "sticky",
          top: 0,
          zIndex: 50,
        }}
      >
        <div
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            padding: "0 28px",
            height: 54,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <a href="/" style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div
              style={{
                width: 28,
                height: 28,
                background: T.text,
                borderRadius: 7,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Package size={14} color="#fff" strokeWidth={2.2} />
            </div>
            <span
              style={{
                fontSize: 15,
                fontWeight: 700,
                color: T.text,
                letterSpacing: "-0.4px",
                fontFamily: serif,
              }}
            >
              stamprly
            </span>
          </a>
          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            {["features", "pricing", "about"].map((i) => (
              <a
                key={i}
                href={`#${i}`}
                onMouseEnter={() => setHn(i)}
                onMouseLeave={() => setHn(null)}
                style={{
                  fontSize: 13,
                  color: hn === i ? T.text : T.muted,
                  transition: "color 0.1s",
                }}
              >
                {i}
              </a>
            ))}
            <a
              href="/dashboard"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                background: T.text,
                color: "#fff",
                padding: "7px 16px",
                borderRadius: 8,
                fontSize: 13,
                fontWeight: 600,
              }}
            >
              open dashboard <ArrowRight size={13} />
            </a>
          </div>
        </div>
      </nav>

      {/* hero */}
      <section
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          padding: "96px 28px 80px",
          textAlign: "center",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            background: T.card,
            border: `1px solid ${T.border}`,
            borderRadius: 999,
            padding: "5px 14px",
            fontSize: 11,
            fontWeight: 500,
            color: T.muted,
            marginBottom: 28,
            fontFamily: mono,
          }}
        >
          <Zap size={11} color={T.muted} /> the operating system for physical
          mail
        </div>
        <h1
          style={{
            fontFamily: serif,
            fontSize: 58,
            fontWeight: 700,
            color: T.text,
            lineHeight: 1.05,
            letterSpacing: "-2px",
            marginBottom: 20,
            maxWidth: 680,
            margin: "0 auto 20px",
          }}
        >
          run your snailmail subscription like a real business
        </h1>
        <p
          style={{
            fontSize: 17,
            color: T.muted,
            lineHeight: 1.75,
            maxWidth: 480,
            margin: "0 auto 40px",
          }}
        >
          manage subscribers, print labels, track shipments, and grow your
          sticker club without the spreadsheet chaos.
        </p>
        <div style={{ display: "flex", justifyContent: "center", gap: 10 }}>
          <a
            href="/dashboard"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: T.text,
              color: "#fff",
              padding: "12px 26px",
              borderRadius: 9,
              fontSize: 14,
              fontWeight: 600,
            }}
          >
            start now (it's free) <ArrowRight size={14} />
          </a>
          <a
            href="#features"
            style={{
              display: "inline-flex",
              alignItems: "center",
              background: T.card,
              color: T.muted,
              border: `1px solid ${T.border}`,
              padding: "12px 26px",
              borderRadius: 9,
              fontSize: 14,
              fontWeight: 500,
            }}
          >
            see features
          </a>
        </div>
        {/* stats */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 56,
            marginTop: 72,
            paddingTop: 48,
            borderTop: `1px solid ${T.border}`,
            maxWidth: 480,
            margin: "72px auto 0",
          }}
        >
          {[
            { v: "1,200+", l: "active creators" },
            { v: "45k+", l: "members supported" },
            { v: "99.8%", l: "delivery success" },
          ].map((s) => (
            <div key={s.l} style={{ textAlign: "center" }}>
              <div
                style={{
                  fontSize: 26,
                  fontWeight: 700,
                  color: T.text,
                  letterSpacing: "-0.5px",
                  fontFamily: serif,
                }}
              >
                {s.v}
              </div>
              <div
                style={{
                  fontSize: 11,
                  color: T.faint,
                  marginTop: 4,
                  fontFamily: mono,
                }}
              >
                {s.l}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* features */}
      <section
        id="features"
        style={{ maxWidth: 1100, margin: "0 auto", padding: "0 28px 88px" }}
      >
        <div style={{ marginBottom: 36 }}>
          <h2
            style={{
              fontFamily: serif,
              fontSize: 36,
              fontWeight: 700,
              color: T.text,
              letterSpacing: "-0.8px",
              marginBottom: 10,
            }}
          >
            everything you need
          </h2>
          <p
            style={{
              fontSize: 15,
              color: T.muted,
              lineHeight: 1.65,
              maxWidth: 400,
            }}
          >
            from signup to every mail drop, stamprly handles every part of
            running your physical subscription club.
          </p>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3,1fr)",
            gap: 14,
          }}
        >
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                style={{
                  background: T.card,
                  border: `1px solid ${T.border}`,
                  borderRadius: 12,
                  padding: 22,
                }}
              >
                <div
                  style={{
                    width: 34,
                    height: 34,
                    background: T.bg,
                    border: `1px solid ${T.border}`,
                    borderRadius: 8,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 14,
                  }}
                >
                  <Icon size={15} color={T.text} strokeWidth={1.8} />
                </div>
                <h3
                  style={{
                    fontSize: 13,
                    fontWeight: 700,
                    color: T.text,
                    marginBottom: 6,
                    fontFamily: serif,
                  }}
                >
                  {f.title}
                </h3>
                <p
                  style={{
                    fontSize: 12,
                    color: T.muted,
                    lineHeight: 1.6,
                    marginBottom: 14,
                  }}
                >
                  {f.desc}
                </p>
                <div
                  style={{ display: "flex", flexDirection: "column", gap: 5 }}
                >
                  {f.points.map((pt) => (
                    <div
                      key={pt}
                      style={{ display: "flex", alignItems: "center", gap: 6 }}
                    >
                      <Check size={11} color="#059669" strokeWidth={2.5} />
                      <span style={{ fontSize: 12, color: T.muted }}>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* cta */}
      <section
        style={{
          background: T.text,
          padding: "80px 28px",
          textAlign: "center",
        }}
      >
        <h2
          style={{
            fontFamily: serif,
            fontSize: 38,
            fontWeight: 700,
            color: "#fff",
            letterSpacing: "-0.8px",
            marginBottom: 14,
          }}
        >
          ready to run your mail club the right way?
        </h2>
        <p
          style={{
            fontSize: 15,
            color: "rgba(255,255,255,0.55)",
            lineHeight: 1.7,
            marginBottom: 32,
            maxWidth: 400,
            margin: "0 auto 32px",
          }}
        >
          join hundreds of creators running sticker clubs, postcard
          subscriptions, and zine memberships.
        </p>
        <a
          href="/dashboard"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            background: "#fff",
            color: T.text,
            padding: "13px 28px",
            borderRadius: 9,
            fontSize: 14,
            fontWeight: 600,
          }}
        >
          start now (it's free) <ArrowRight size={14} />
        </a>
      </section>

      {/* footer */}
      <footer
        style={{
          background: T.text,
          borderTop: "1px solid rgba(255,255,255,0.07)",
          padding: "28px 28px",
        }}
      >
        <div
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
            <Package size={13} color="rgba(255,255,255,0.4)" />
            <span
              style={{
                fontSize: 12,
                color: "rgba(255,255,255,0.35)",
                fontFamily: mono,
              }}
            >
              stamprly 2026. all rights reserved.
            </span>
          </div>
          <div style={{ display: "flex", gap: 20 }}>
            {["features", "pricing", "about", "contact"].map((l) => (
              <span
                key={l}
                style={{
                  fontSize: 12,
                  color: "rgba(255,255,255,0.3)",
                  fontFamily: mono,
                }}
              >
                {l}
              </span>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
