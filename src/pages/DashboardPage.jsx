import React from "react";
import { FileText, FolderKanban, Users, TrendingUp, ArrowRight, Plus, AlertTriangle, Clock } from "lucide-react";
import { Card, SectionHeader, Btn, Pill, PageHeader } from "../shared";

const RECENT_CONTRACTS = [
  { id: "CTR-2026-0142", client: "Acme Industries",    value: "₹52,00,000", status: "Active",           pm: "Karthik S." },
  { id: "CTR-2026-0139", client: "TechNova Systems",   value: "₹18,50,000", status: "Pending Approval", pm: "Meera J."   },
  { id: "CTR-2026-0134", client: "GreenLeaf FMCG",     value: "₹31,25,000", status: "Active",           pm: "Fatima S."  },
  { id: "CTR-2026-0128", client: "UrbanEdge Retail",   value: "₹8,75,000",  status: "Expiring Soon",    pm: "Devansh R." },
  { id: "CTR-2026-0121", client: "PrimeCare Health",   value: "₹44,00,000", status: "Draft",            pm: "—"          },
];

const MILESTONES = [
  { project: "PRJ-0091", name: "Design Freeze",     date: "May 22, 2026", amount: "₹6,20,000",  status: "Due soon"  },
  { project: "PRJ-0087", name: "UAT Sign-off",      date: "May 28, 2026", amount: "₹12,50,000", status: "On track"  },
  { project: "PRJ-0098", name: "Discovery Sign-off",date: "Jun 5, 2026",  amount: "₹7,80,000",  status: "Upcoming"  },
  { project: "PRJ-0079", name: "Go-live",           date: "Jun 12, 2026", amount: "₹18,00,000", status: "At risk"   },
];

const BAR_DATA = [
  { month: "Nov", val: 38 }, { month: "Dec", val: 52 }, { month: "Jan", val: 45 },
  { month: "Feb", val: 61 }, { month: "Mar", val: 57 }, { month: "Apr", val: 74 },
  { month: "May", val: 68, current: true },
];

const TONE = {
  "Active": "green", "Pending Approval": "amber", "Expiring Soon": "red", "Draft": "neutral",
  "On track": "green", "Due soon": "amber", "Upcoming": "blue", "At risk": "red",
};

export default function DashboardPage({ setActivePage }) {
  return (
    <div>
      <PageHeader
        title="Dashboard"
        sub="Welcome back, Sufi. Here's your business snapshot for today."
        right={<Btn variant="accent" icon={Plus} onClick={() => setActivePage("contracts")}>New Contract</Btn>}
      />

      {/* KPI row */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total Contract Value (FY)", value: "₹3.8 Cr",  change: "+12% vs last quarter", up: true,  Icon: FileText,    color: "blue"   },
          { label: "Active Projects",           value: "14",        change: "2 at risk · 1 on hold", up: null,  Icon: FolderKanban,color: "purple" },
          { label: "Resources Utilized",        value: "78%",       change: "6 on bench",            up: false, Icon: Users,       color: "amber"  },
          { label: "Revenue MTD",               value: "₹68 L",    change: "+8% vs last month",     up: true,  Icon: TrendingUp,  color: "green"  },
        ].map(k => (
          <Card key={k.label} padding="p-5">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-[11.5px] uppercase tracking-wider font-semibold text-slate-500">{k.label}</div>
                <div className="text-[28px] font-semibold text-slate-900 mt-2 leading-none">{k.value}</div>
                <div className={`text-[12px] mt-2 ${k.up === true ? "text-emerald-600" : k.up === false ? "text-rose-500" : "text-slate-500"}`}>{k.change}</div>
              </div>
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                k.color === "blue" ? "bg-blue-50 text-blue-600" :
                k.color === "purple" ? "bg-purple-50 text-purple-600" :
                k.color === "amber" ? "bg-amber-50 text-amber-600" : "bg-emerald-50 text-emerald-600"
              }`}>
                <k.Icon size={18} strokeWidth={1.75} />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <Card className="col-span-2">
          <SectionHeader title="Revenue trend" sub="Monthly invoiced (₹ Lakhs)" />
          <div className="flex items-end gap-2 h-40">
            {BAR_DATA.map(b => (
              <div key={b.month} className="flex-1 flex flex-col items-center gap-1.5">
                <div className="text-[10.5px] text-slate-600 font-medium">{b.val}L</div>
                <div className={`w-full rounded-t-md ${b.current ? "bg-emerald-500" : "bg-slate-200"}`} style={{ height: `${(b.val / 80) * 120}px` }} />
                <div className={`text-[10.5px] ${b.current ? "text-slate-900 font-semibold" : "text-slate-400"}`}>{b.month}</div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <SectionHeader title="Deal pipeline" sub="By stage" />
          <div className="space-y-3 mt-1">
            {[
              { stage: "Leads",       count: 34, val: "₹1.2 Cr", pct: 100, color: "bg-slate-200"    },
              { stage: "Qualified",   count: 18, val: "₹87 L",   pct: 70,  color: "bg-blue-300"     },
              { stage: "Proposal",    count: 11, val: "₹62 L",   pct: 52,  color: "bg-indigo-400"   },
              { stage: "Negotiation", count: 6,  val: "₹44 L",   pct: 38,  color: "bg-violet-500"   },
              { stage: "Won",         count: 4,  val: "₹31 L",   pct: 28,  color: "bg-emerald-500"  },
            ].map(s => (
              <div key={s.stage}>
                <div className="flex items-center justify-between text-[12px] mb-1">
                  <span className="text-slate-700 font-medium">{s.stage}</span>
                  <span className="text-slate-500">{s.count} · {s.val}</span>
                </div>
                <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div className={`h-full rounded-full ${s.color}`} style={{ width: `${s.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Tables row */}
      <div className="grid grid-cols-2 gap-4">
        <Card padding="p-0">
          <div className="px-5 py-4 flex items-center justify-between border-b border-slate-100">
            <div>
              <div className="text-[15px] font-semibold text-slate-900">Recent contracts</div>
              <div className="text-[12.5px] text-slate-500 mt-0.5">Last 5 created</div>
            </div>
            <Btn size="sm" variant="ghost" iconRight={ArrowRight} onClick={() => setActivePage("contracts")}>View all</Btn>
          </div>
          {RECENT_CONTRACTS.map(c => (
            <div key={c.id} className="px-5 py-3 flex items-center gap-3 border-b border-slate-50 last:border-b-0 hover:bg-slate-50 transition-colors cursor-pointer" onClick={() => setActivePage("contracts")}>
              <div className="flex-1 min-w-0">
                <div className="text-[13px] font-medium text-slate-900 truncate">{c.client}</div>
                <div className="text-[11.5px] text-slate-400 font-mono">{c.id} · {c.pm}</div>
              </div>
              <div className="text-[13px] font-semibold text-slate-800">{c.value}</div>
              <Pill tone={TONE[c.status] || "neutral"} size="sm">{c.status}</Pill>
            </div>
          ))}
        </Card>

        <Card padding="p-0">
          <div className="px-5 py-4 flex items-center justify-between border-b border-slate-100">
            <div>
              <div className="text-[15px] font-semibold text-slate-900">Upcoming milestones</div>
              <div className="text-[12.5px] text-slate-500 mt-0.5">Next 30 days · ₹44.5 L pending</div>
            </div>
            <Btn size="sm" variant="ghost" iconRight={ArrowRight} onClick={() => setActivePage("finance")}>Finance</Btn>
          </div>
          {MILESTONES.map(m => (
            <div key={m.name} className="px-5 py-3 flex items-center gap-3 border-b border-slate-50 last:border-b-0 hover:bg-slate-50 transition-colors">
              <div className="flex-1 min-w-0">
                <div className="text-[13px] font-medium text-slate-900 truncate">{m.name}</div>
                <div className="text-[11.5px] text-slate-400">{m.project} · {m.date}</div>
              </div>
              <div className="text-[13px] font-semibold text-slate-800">{m.amount}</div>
              <Pill tone={TONE[m.status] || "neutral"} size="sm">{m.status}</Pill>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}
