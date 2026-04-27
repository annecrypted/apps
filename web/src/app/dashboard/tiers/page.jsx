"use client";

import { useState, useEffect } from "react";
import {
  Plus,
  Users,
  DollarSign,
  Edit,
  Copy,
  MoreVertical,
} from "lucide-react";
import DashboardShell from "@/components/DashboardShell";

/**
 * Club plans page — replaces "tiers" language.
 * A plan is a price point members can subscribe to.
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

function PlanCard({ plan, fmt$ }) {
  return (
    <div
      style={{
        background: T.card,
        border: `1px solid ${T.border}`,
        borderRadius: 12,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          padding: "20px 20px 16px",
          borderBottom: `1px solid ${T.sub}`,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            marginBottom: 10,
          }}
        >
          <div>
            <h3
              style={{
                fontSize: 16,
                fontWeight: 300,
                color: T.text,
                fontFamily: serif,
                marginBottom: 6,
              }}
            >
              {plan.name}
            </h3>
            {plan.is_featured && (
              <span
                style={{
                  fontSize: 10,
                  fontWeight: 600,
                  color: "#92400E",
                  background: "#FEF3C7",
                  border: "1px solid #FDE68A",
                  borderRadius: 999,
                  padding: "2px 9px",
                  fontFamily: mono,
                }}
              >
                featured
              </span>
            )}
          </div>
          <button
            style={{
              width: 28,
              height: 28,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 6,
              cursor: "pointer",
              color: T.faint,
              background: "transparent",
              border: `1px solid ${T.sub}`,
            }}
          >
            <MoreVertical size={13} />
          </button>
        </div>
        <p
          style={{
            fontSize: 12,
            color: T.muted,
            lineHeight: 1.65,
            marginBottom: 14,
            fontFamily: mono,
          }}
        >
          {plan.description || "no description added"}
        </p>
        <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
          <span
            style={{
              fontSize: 30,
              fontWeight: 300,
              color: T.text,
              letterSpacing: "-1px",
              fontFamily: serif,
            }}
          >
            {fmt$(plan.monthly_price_cents)}
          </span>
          <span style={{ fontSize: 11, color: T.faint, fontFamily: mono }}>
            / {plan.billing_frequency || "month"}
          </span>
        </div>
      </div>

      <div
        style={{
          padding: "14px 20px",
          background: "#FAFAF8",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 12,
          borderBottom: `1px solid ${T.sub}`,
        }}
      >
        <div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 5,
              marginBottom: 3,
            }}
          >
            <Users size={11} color={T.faint} strokeWidth={1.8} />
            <span
              style={{
                fontSize: 10,
                color: T.faint,
                fontFamily: mono,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
              }}
            >
              members
            </span>
          </div>
          <span
            style={{
              fontSize: 20,
              fontWeight: 300,
              color: T.text,
              fontFamily: serif,
            }}
          >
            {plan.member_count || 0}
          </span>
        </div>
        <div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 5,
              marginBottom: 3,
            }}
          >
            <DollarSign size={11} color={T.faint} strokeWidth={1.8} />
            <span
              style={{
                fontSize: 10,
                color: T.faint,
                fontFamily: mono,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
              }}
            >
              monthly
            </span>
          </div>
          <span
            style={{
              fontSize: 20,
              fontWeight: 300,
              color: T.text,
              fontFamily: serif,
            }}
          >
            {fmt$((plan.member_count || 0) * (plan.monthly_price_cents || 0))}
          </span>
        </div>
      </div>

      <div
        style={{
          padding: "14px 20px",
          flex: 1,
          borderBottom: `1px solid ${T.sub}`,
        }}
      >
        {plan.included_items ? (
          <p style={{ fontSize: 12, color: T.muted, lineHeight: 1.65 }}>
            {plan.included_items}
          </p>
        ) : (
          <p style={{ fontSize: 12, color: T.faint, fontFamily: mono }}>
            no items listed yet
          </p>
        )}
        <div
          style={{
            marginTop: 8,
            fontSize: 11,
            color: T.faint,
            fontFamily: mono,
          }}
        >
          ships {plan.shipment_frequency || "monthly"}
        </div>
      </div>

      <div style={{ padding: "13px 20px", display: "flex", gap: 8 }}>
        <a
          href={`/dashboard/plans/${plan.id}/edit`}
          style={{
            flex: 1,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 6,
            padding: "7px 12px",
            borderRadius: 8,
            fontSize: 12,
            fontWeight: 500,
            background: "#F5F3EE",
            color: T.muted,
            border: `1px solid ${T.border}`,
          }}
        >
          <Edit size={12} strokeWidth={1.8} />
          edit
        </a>
        <button
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "7px 10px",
            borderRadius: 8,
            background: "#F5F3EE",
            color: T.muted,
            border: `1px solid ${T.border}`,
            cursor: "pointer",
          }}
        >
          <Copy size={12} strokeWidth={1.8} />
        </button>
      </div>
    </div>
  );
}

export default function ClubPlansPage() {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/tiers")
      .then((r) => {
        if (!r.ok) throw new Error(`${r.status}`);
        return r.json();
      })
      .then((d) => setPlans(d.tiers || []))
      .catch((e) => console.error("plans error:", e))
      .finally(() => setLoading(false));
  }, []);

  const fmt$ = (c) => (c || c === 0 ? `$${(c / 100).toFixed(0)}` : "$0");

  return (
    <DashboardShell activePage="plans">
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
              club plans
            </h1>
            <p style={{ fontSize: 11, color: T.faint, fontFamily: mono }}>
              the options people can subscribe to
            </p>
          </div>
          <a
            href="/dashboard/plans/new"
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
            add a plan
          </a>
        </div>

        {loading ? (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3,1fr)",
              gap: 16,
            }}
          >
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                style={{
                  background: T.card,
                  border: `1px solid ${T.border}`,
                  borderRadius: 12,
                  height: 280,
                }}
              />
            ))}
          </div>
        ) : plans.length === 0 ? (
          <div
            style={{
              background: T.card,
              border: `1px solid ${T.border}`,
              borderRadius: 12,
              padding: 64,
              textAlign: "center",
            }}
          >
            <h3
              style={{
                fontSize: 20,
                fontWeight: 300,
                color: T.text,
                fontFamily: serif,
                marginBottom: 10,
              }}
            >
              no plans yet
            </h3>
            <p
              style={{
                fontSize: 12,
                color: T.faint,
                marginBottom: 24,
                fontFamily: mono,
              }}
            >
              create your first plan to start welcoming members
            </p>
            <a
              href="/dashboard/plans/new"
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
              add a plan
            </a>
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3,1fr)",
              gap: 16,
            }}
          >
            {plans.map((plan) => (
              <PlanCard key={plan.id} plan={plan} fmt$={fmt$} />
            ))}
            <a
              href="/dashboard/plans/new"
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
                border: `2px dashed ${T.border}`,
                borderRadius: 12,
                padding: 32,
                color: T.faint,
                cursor: "pointer",
                minHeight: 240,
                textDecoration: "none",
              }}
            >
              <Plus size={20} color={T.faint} strokeWidth={1.5} />
              <span style={{ fontSize: 12, fontFamily: mono }}>
                add new plan
              </span>
            </a>
          </div>
        )}
      </div>
    </DashboardShell>
  );
}
