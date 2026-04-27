"use client";

import { useState, useEffect } from "react";
import {
  Users,
  DollarSign,
  Package,
  Heart,
  UserPlus,
  AlertCircle,
  MapPin,
  Calendar,
  Plus,
  Printer,
  MessageSquare,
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
  green: "#059669",
  greenBg: "#ECFDF5",
  red: "#DC2626",
  redBg: "#FEF2F2",
  amber: "#D97706",
  amberBg: "#FFFBEB",
};
const serif = "'Tiempos', Georgia, serif";
const mono = "'DM Mono', 'Courier New', monospace";
const gridBg = {
  backgroundImage:
    "linear-gradient(rgba(28,25,23,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(28,25,23,0.04) 1px,transparent 1px)",
  backgroundSize: "32px 32px",
};

function MetricCard({ label, value, note, icon: Icon, iconBg, iconColor }) {
  return (
    <div
      style={{
        background: T.card,
        border: `1px solid ${T.border}`,
        borderRadius: 12,
        padding: 20,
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
        <span
          style={{
            fontSize: 10,
            fontWeight: 500,
            color: T.faint,
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            fontFamily: mono,
          }}
        >
          {label}
        </span>
        <div
          style={{
            width: 30,
            height: 30,
            background: iconBg || "#F5F3EE",
            border: `1px solid ${T.sub}`,
            borderRadius: 7,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Icon size={13} color={iconColor || T.muted} strokeWidth={1.8} />
        </div>
      </div>
      <div
        style={{
          fontSize: 28,
          fontWeight: 300,
          color: T.text,
          letterSpacing: "-0.5px",
          fontFamily: serif,
          lineHeight: 1,
        }}
      >
        {value}
      </div>
      {note && (
        <div
          style={{
            fontSize: 11,
            color: T.faint,
            fontFamily: mono,
            marginTop: 6,
          }}
        >
          {note}
        </div>
      )}
    </div>
  );
}

function QuickBtn({ href, label, icon: Icon, primary }) {
  const [hov, setHov] = useState(false);
  return (
    <a
      href={href}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        padding: "7px 14px",
        borderRadius: 8,
        fontSize: 12,
        fontWeight: 500,
        background: primary
          ? hov
            ? "#111"
            : T.text
          : hov
            ? "#E7E5DE"
            : T.card,
        color: primary ? "#fff" : T.muted,
        border: primary ? "none" : `1px solid ${T.border}`,
      }}
    >
      <Icon size={13} strokeWidth={1.8} />
      {label}
    </a>
  );
}

const ACTIVITY_COPY = {
  subscription_started: "joined",
  tier_upgraded: "changed plan",
  address_updated: "updated address",
  payment_succeeded: "payment received",
  subscription_cancelled: "left the club",
  subscription_paused: "paused membership",
};

export default function StudioDashboard() {
  const [metrics, setMetrics] = useState(null);
  const [activity, setActivity] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("/api/dashboard/metrics"),
      fetch("/api/activity?limit=8"),
    ])
      .then(([m, a]) => Promise.all([m.json(), a.json()]))
      .then(([m, a]) => {
        setMetrics(m);
        setActivity(a.activity || []);
      })
      .catch((e) => console.error("studio error:", e))
      .finally(() => setLoading(false));
  }, []);

  const fmt$ = (c) => (c ? `$${(c / 100).toLocaleString()}` : "$0");
  const fmtDate = (d) =>
    d
      ? new Date(d).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        })
      : "";

  return (
    <DashboardShell activePage="studio">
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
            your studio
          </h1>
          <p style={{ fontSize: 11, color: T.faint, fontFamily: mono }}>
            a snapshot of how your club is doing
          </p>
        </div>

        <div
          style={{
            display: "flex",
            gap: 8,
            marginBottom: 32,
            flexWrap: "wrap",
          }}
        >
          <QuickBtn
            href="/dashboard/drops/new"
            label="plan a drop"
            icon={Plus}
            primary
          />
          <QuickBtn
            href="/dashboard/plans/new"
            label="add a plan"
            icon={Plus}
          />
          <QuickBtn
            href="/dashboard/drops"
            label="print mail labels"
            icon={Printer}
          />
          <QuickBtn
            href="/dashboard/members/new"
            label="add a member"
            icon={UserPlus}
          />
          <QuickBtn
            href="/dashboard/messages/new"
            label="send a message"
            icon={MessageSquare}
          />
        </div>

        {!loading && (
          <>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4,1fr)",
                gap: 14,
                marginBottom: 14,
              }}
            >
              <MetricCard
                label="active members"
                value={metrics?.activeSubscribers ?? 0}
                note={`+${metrics?.newSubscribers ?? 0} joined this month`}
                icon={Users}
              />
              <MetricCard
                label="monthly revenue"
                value={fmt$(metrics?.mrrCents)}
                note="this month"
                icon={DollarSign}
                iconBg={T.greenBg}
                iconColor={T.green}
              />
              <MetricCard
                label="drops to pack"
                value={metrics?.pendingShipments ?? 0}
                note="at the packing desk"
                icon={Package}
                iconBg={T.amberBg}
                iconColor={T.amber}
              />
              <MetricCard
                label="members who left"
                value={`${metrics?.churnRate ?? 0}%`}
                note="last 30 days"
                icon={Heart}
                iconBg={T.redBg}
                iconColor={T.red}
              />
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4,1fr)",
                gap: 14,
                marginBottom: 32,
              }}
            >
              <MetricCard
                label="joined this month"
                value={metrics?.newSubscribers ?? 0}
                icon={UserPlus}
                iconBg={T.greenBg}
                iconColor={T.green}
              />
              <MetricCard
                label="payment issues"
                value={metrics?.failedPayments ?? 0}
                icon={AlertCircle}
                iconBg={T.redBg}
                iconColor={T.red}
              />
              <MetricCard
                label="address check needed"
                value={metrics?.addressChangesPending ?? 0}
                icon={MapPin}
                iconBg={T.amberBg}
                iconColor={T.amber}
              />
              <MetricCard
                label="renewing this week"
                value={metrics?.upcomingRenewals ?? 0}
                icon={Calendar}
                iconBg={T.greenBg}
                iconColor={T.green}
              />
            </div>
          </>
        )}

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
              padding: "16px 22px",
              borderBottom: `1px solid ${T.sub}`,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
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
              recent activity
            </span>
            <a
              href="/dashboard/members"
              style={{ fontSize: 11, color: T.faint, fontFamily: mono }}
            >
              see all members
            </a>
          </div>
          {loading ? (
            <div
              style={{
                padding: 40,
                textAlign: "center",
                fontSize: 12,
                color: T.faint,
                fontFamily: mono,
              }}
            >
              loading...
            </div>
          ) : activity.length === 0 ? (
            <div
              style={{
                padding: 40,
                textAlign: "center",
                fontSize: 12,
                color: T.faint,
                fontFamily: mono,
              }}
            >
              no activity yet
            </div>
          ) : (
            activity.map((item, i) => (
              <div
                key={item.id}
                style={{
                  padding: "13px 22px",
                  borderBottom:
                    i < activity.length - 1 ? `1px solid ${T.sub}` : "none",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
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
                      style={{ fontSize: 11, fontWeight: 700, color: T.muted }}
                    >
                      {item.subscriber_name?.[0]?.toUpperCase() || "?"}
                    </span>
                  </div>
                  <div>
                    <div
                      style={{ display: "flex", alignItems: "center", gap: 8 }}
                    >
                      <span
                        style={{ fontSize: 13, fontWeight: 500, color: T.text }}
                      >
                        {item.subscriber_name}
                      </span>
                      <span
                        style={{
                          fontSize: 10,
                          color: T.faint,
                          background: "#F5F3EE",
                          border: `1px solid ${T.border}`,
                          borderRadius: 999,
                          padding: "2px 9px",
                          fontFamily: mono,
                        }}
                      >
                        {ACTIVITY_COPY[item.activity_type] ||
                          item.activity_type?.replace(/_/g, " ")}
                      </span>
                    </div>
                    {item.details && (
                      <div
                        style={{
                          fontSize: 11,
                          color: T.faint,
                          marginTop: 1,
                          fontFamily: mono,
                        }}
                      >
                        {item.details}
                      </div>
                    )}
                  </div>
                </div>
                <span
                  style={{
                    fontSize: 11,
                    color: T.faint,
                    fontFamily: mono,
                    flexShrink: 0,
                  }}
                >
                  {fmtDate(item.created_at)}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </DashboardShell>
  );
}
