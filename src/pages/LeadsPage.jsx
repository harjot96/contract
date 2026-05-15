import React, { useState } from "react";
import { Card, SectionHeader, Btn, Pill, PageHeader, T, formatINR } from "../shared";
import { User, Calendar, MoreVertical, Plus, TrendingUp, Target, Send, Handshake, Trophy } from "lucide-react";

const LEADS = {
  "New Lead": [
    { id: "L-041", company: "Nexus Pharma", contact: "Arun Tiwari", value: 2200000, source: "Referral", daysIn: 3 },
    { id: "L-039", company: "Starfield", contact: "Preethi Nair", value: 1400000, source: "Inbound", daysIn: 7 },
    { id: "L-037", company: "BlueChip Finance", contact: "Rohit K.", value: 3800000, source: "Event", daysIn: 12 },
  ],
  "Qualified": [
    { id: "L-031", company: "TechNova", contact: "Meera J.", value: 1850000, source: "Outbound", daysIn: 19 },
    { id: "L-028", company: "Optima Health", contact: "Kiran D.", value: 2700000, source: "Partner", daysIn: 24 },
  ],
  "Proposal Sent": [
    { id: "L-022", company: "GreenLeaf FMCG", contact: "Suresh K.", value: 3125000, source: "Referral", daysIn: 33 },
    { id: "L-019", company: "Vertex Auto", contact: "Pooja S.", value: 1200000, source: "Inbound", daysIn: 41 },
  ],
  "Negotiation": [
    { id: "L-012", company: "PrimeCare", contact: "Dr. R. Mehta", value: 4400000, source: "Outbound", daysIn: 58 },
  ],
  "Won": [
    { id: "L-008", company: "Acme Industries", contact: "Rajesh K.", value: 5200000, source: "Referral", daysIn: 72 },
  ],
};

const STAGES = ["New Lead", "Qualified", "Proposal Sent", "Negotiation", "Won"];

const STAGE_ICONS = {
  "New Lead": TrendingUp,
  "Qualified": Target,
  "Proposal Sent": Send,
  "Negotiation": Handshake,
  "Won": Trophy,
};

const STAGE_COLORS = {
  "New Lead": { header: "bg-slate-50 border-slate-200", accent: "border-t-slate-400", count: "bg-slate-100 text-slate-600", icon: "text-slate-500" },
  "Qualified": { header: "bg-blue-50 border-blue-200", accent: "border-t-blue-500", count: "bg-blue-100 text-blue-700", icon: "text-blue-500" },
  "Proposal Sent": { header: "bg-violet-50 border-violet-200", accent: "border-t-violet-500", count: "bg-violet-100 text-violet-700", icon: "text-violet-500" },
  "Negotiation": { header: "bg-amber-50 border-amber-200", accent: "border-t-amber-500", count: "bg-amber-100 text-amber-700", icon: "text-amber-500" },
  "Won": { header: "bg-emerald-50 border-emerald-200", accent: "border-t-emerald-500", count: "bg-emerald-100 text-emerald-700", icon: "text-emerald-600" },
};

const SOURCE_PILL = {
  Referral: "bg-emerald-50 text-emerald-700 border border-emerald-200",
  Inbound: "bg-blue-50 text-blue-700 border border-blue-200",
  Outbound: "bg-slate-100 text-slate-600 border border-slate-200",
  Event: "bg-amber-50 text-amber-700 border border-amber-200",
  Partner: "bg-purple-50 text-purple-700 border border-purple-200",
};

function CardMenu({ leadId }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="p-1 rounded text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-all"
      >
        <MoreVertical className="w-4 h-4" />
      </button>
      {open && (
        <div className="absolute right-0 top-6 z-10 bg-white border border-slate-200 rounded-lg shadow-lg py-1 w-36">
          {["Edit", "Move Stage", "Add Note", "Delete"].map((action) => (
            <button
              key={action}
              onClick={() => setOpen(false)}
              className={`w-full text-left text-xs px-3 py-2 hover:bg-slate-50 transition-colors font-medium ${action === "Delete" ? "text-red-600" : "text-slate-700"}`}
            >
              {action}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function LeadsPage() {
  const [leads, setLeads] = useState(LEADS);

  const totalCount = STAGES.reduce((sum, s) => sum + leads[s].length, 0);
  const totalValue = STAGES.reduce((sum, s) => sum + leads[s].reduce((a, l) => a + l.value, 0), 0);
  const wonValue = leads["Won"].reduce((s, l) => s + l.value, 0);

  return (
    <div className="p-6 space-y-6">
      <PageHeader
        title="Leads Pipeline"
        sub="Track and manage your sales opportunities"
        right={
          <Btn variant="primary" size="sm">
            <Plus className="w-4 h-4 mr-1" />
            New Lead
          </Btn>
        }
      />

      {/* Header stats */}
      <div className="grid grid-cols-5 gap-3">
        {STAGES.map((stage) => {
          const Icon = STAGE_ICONS[stage];
          const col = STAGE_COLORS[stage];
          const stageLeads = leads[stage];
          const stageValue = stageLeads.reduce((s, l) => s + l.value, 0);
          return (
            <div key={stage} className={`bg-white rounded-xl border p-4 ${col.header}`}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-slate-600">{stage}</span>
                <div className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold ${col.count}`}>
                  <span>{stageLeads.length}</span>
                </div>
              </div>
              <p className="text-sm font-bold text-slate-800">{formatINR(stageValue)}</p>
            </div>
          );
        })}
      </div>

      {/* Summary bar */}
      <div className="flex items-center gap-6 px-4 py-3 bg-[#0B1F3A] rounded-xl text-white">
        <div>
          <p className="text-xs text-blue-200">Total Pipeline</p>
          <p className="font-bold text-lg">{formatINR(totalValue)}</p>
        </div>
        <div className="w-px h-8 bg-white/20" />
        <div>
          <p className="text-xs text-blue-200">Leads</p>
          <p className="font-bold text-lg">{totalCount}</p>
        </div>
        <div className="w-px h-8 bg-white/20" />
        <div>
          <p className="text-xs text-blue-200">Won Value</p>
          <p className="font-bold text-lg text-emerald-400">{formatINR(wonValue)}</p>
        </div>
        <div className="w-px h-8 bg-white/20" />
        <div>
          <p className="text-xs text-blue-200">Win Rate</p>
          <p className="font-bold text-lg text-emerald-400">{Math.round((leads["Won"].length / totalCount) * 100)}%</p>
        </div>
        <div className="ml-auto text-xs text-blue-300">FY 2026</div>
      </div>

      {/* Kanban board */}
      <div className="grid grid-cols-5 gap-4 min-h-96">
        {STAGES.map((stage) => {
          const col = STAGE_COLORS[stage];
          const Icon = STAGE_ICONS[stage];
          return (
            <div key={stage} className="flex flex-col gap-3">
              {/* Column header */}
              <div className={`rounded-xl border px-3 py-2.5 flex items-center gap-2 ${col.header}`}>
                <Icon className={`w-4 h-4 ${col.icon}`} />
                <span className="text-xs font-bold text-slate-700 flex-1">{stage}</span>
                <span className={`text-xs font-bold px-1.5 py-0.5 rounded-full ${col.count}`}>
                  {leads[stage].length}
                </span>
              </div>

              {/* Lead cards */}
              <div className="flex flex-col gap-3">
                {leads[stage].map((lead) => (
                  <div
                    key={lead.id}
                    className={`bg-white rounded-xl border border-slate-200 border-t-4 ${col.accent} p-4 shadow-sm hover:shadow-md transition-shadow`}
                  >
                    {/* Top row */}
                    <div className="flex items-start justify-between mb-2">
                      <span className="font-mono text-xs text-slate-400">{lead.id}</span>
                      <CardMenu leadId={lead.id} />
                    </div>

                    {/* Company */}
                    <p className="font-bold text-slate-900 text-sm leading-tight mb-1">{lead.company}</p>

                    {/* Contact */}
                    <div className="flex items-center gap-1 text-xs text-slate-500 mb-2.5">
                      <User className="w-3 h-3 flex-shrink-0" />
                      <span>{lead.contact}</span>
                    </div>

                    {/* Value */}
                    <p className="text-base font-bold text-[#0B1F3A] mb-2.5">{formatINR(lead.value)}</p>

                    {/* Source + days */}
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${SOURCE_PILL[lead.source]}`}>
                        {lead.source}
                      </span>
                      <span className="flex items-center gap-0.5 text-xs text-slate-400 ml-auto">
                        <Calendar className="w-3 h-3" />
                        <span>{lead.daysIn}d</span>
                      </span>
                    </div>
                  </div>
                ))}

                {/* Add card button */}
                <button className="w-full py-2.5 rounded-xl border border-dashed border-slate-200 text-slate-400 text-xs font-medium hover:border-slate-300 hover:text-slate-500 hover:bg-slate-50 transition-all flex items-center justify-center gap-1.5">
                  <Plus className="w-3.5 h-3.5" />
                  Add lead
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
