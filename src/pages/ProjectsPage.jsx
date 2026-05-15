import React, { useState } from "react";
import { Card, SectionHeader, Btn, Pill, PageHeader, T, formatINR } from "../shared";
import { Eye, Briefcase, AlertTriangle, CheckCircle, PauseCircle } from "lucide-react";

const PROJECTS = [
  { code: "PRJ-0098", client: "Acme Industries", title: "ERP Modernization", pm: "Karthik S.", industry: "Manufacturing", status: "Active", budgetUsed: 3800000, budgetTotal: 5200000, start: "May 15, 2025", end: "Aug 31, 2025" },
  { code: "PRJ-0091", client: "TechNova", title: "Cloud Migration", pm: "Meera J.", industry: "IT/ITES", status: "Active", budgetUsed: 1220000, budgetTotal: 1850000, start: "Mar 1, 2025", end: "Jun 30, 2025" },
  { code: "PRJ-0087", client: "GreenLeaf FMCG", title: "Analytics Platform", pm: "Fatima S.", industry: "Retail", status: "At Risk", budgetUsed: 2400000, budgetTotal: 3125000, start: "Jan 10, 2025", end: "May 30, 2025" },
  { code: "PRJ-0079", client: "UrbanEdge", title: "Mobile App", pm: "Devansh R.", industry: "Retail", status: "At Risk", budgetUsed: 840000, budgetTotal: 875000, start: "Nov 2025", end: "May 2026" },
  { code: "PRJ-0074", client: "PrimeCare", title: "EMR System", pm: "Karthik S.", industry: "Healthcare", status: "Active", budgetUsed: 1800000, budgetTotal: 4400000, start: "Apr 1, 2025", end: "Oct 31, 2025" },
  { code: "PRJ-0069", client: "Nexus Pharma", title: "QMS Implementation", pm: "Meera J.", industry: "Healthcare", status: "Active", budgetUsed: 1400000, budgetTotal: 2200000, start: "Feb 15, 2025", end: "Jul 31, 2025" },
  { code: "PRJ-0064", client: "Optima Health", title: "BI Dashboard", pm: "Fatima S.", industry: "Healthcare", status: "Completed", budgetUsed: 720000, budgetTotal: 1200000, start: "Dec 2025", end: "Mar 2026" },
  { code: "PRJ-0058", client: "Starfield", title: "WMS Integration", pm: "Devansh R.", industry: "Logistics", status: "Active", budgetUsed: 1900000, budgetTotal: 2400000, start: "Mar 10, 2025", end: "Jul 15, 2025" },
  { code: "PRJ-0051", client: "BlueChip Finance", title: "Risk Module", pm: "Karthik S.", industry: "BFSI", status: "On Hold", budgetUsed: 1100000, budgetTotal: 3800000, start: "Jan 20, 2025", end: "Sep 30, 2025" },
  { code: "PRJ-0047", client: "Vertex Auto", title: "DMS Implementation", pm: "Meera J.", industry: "Manufacturing", status: "Active", budgetUsed: 880000, budgetTotal: 1200000, start: "Apr 5, 2025", end: "Jun 30, 2025" },
  { code: "PRJ-0043", client: "Greenfield Edu", title: "LMS Build", pm: "Fatima S.", industry: "Education", status: "Active", budgetUsed: 600000, budgetTotal: 950000, start: "Mar 25, 2025", end: "Jun 25, 2025" },
  { code: "PRJ-0039", client: "Metro Power", title: "Asset Management", pm: "Devansh R.", industry: "Government", status: "Completed", budgetUsed: 2100000, budgetTotal: 3200000, start: "Oct 2025", end: "Feb 2026" },
];

const STATUS_FILTERS = ["All", "Active", "On Hold", "At Risk", "Completed"];

function statusPillColor(status) {
  if (status === "Active") return "green";
  if (status === "On Hold") return "amber";
  if (status === "At Risk") return "red";
  if (status === "Completed") return "neutral";
  return "neutral";
}

function budgetBarColor(pct) {
  if (pct > 95) return "bg-red-500";
  if (pct >= 80) return "bg-amber-400";
  return "bg-emerald-500";
}

function industryColor(industry) {
  const map = {
    Manufacturing: "bg-blue-50 text-blue-700 border border-blue-200",
    "IT/ITES": "bg-violet-50 text-violet-700 border border-violet-200",
    Retail: "bg-orange-50 text-orange-700 border border-orange-200",
    Healthcare: "bg-teal-50 text-teal-700 border border-teal-200",
    BFSI: "bg-indigo-50 text-indigo-700 border border-indigo-200",
    Logistics: "bg-yellow-50 text-yellow-700 border border-yellow-200",
    Education: "bg-pink-50 text-pink-700 border border-pink-200",
    Government: "bg-slate-100 text-slate-700 border border-slate-200",
  };
  return map[industry] || "bg-slate-100 text-slate-600 border border-slate-200";
}

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered = activeFilter === "All" ? PROJECTS : PROJECTS.filter((p) => p.status === activeFilter);

  const totalProjects = PROJECTS.length;
  const activeCount = PROJECTS.filter((p) => p.status === "Active").length;
  const atRiskCount = PROJECTS.filter((p) => p.status === "At Risk").length;
  const completedCount = PROJECTS.filter((p) => p.status === "Completed").length;

  return (
    <div className="p-6 space-y-6">
      <PageHeader
        title="Projects"
        sub="Track all active and completed engagements"
        right={
          <Btn variant="primary" size="sm">
            + New Project
          </Btn>
        }
      />

      {/* Summary stats */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center">
            <Briefcase className="w-5 h-5 text-slate-600" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-medium">Total Projects</p>
            <p className="text-2xl font-bold text-slate-900">{totalProjects}</p>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center">
            <CheckCircle className="w-5 h-5 text-emerald-600" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-medium">Active</p>
            <p className="text-2xl font-bold text-emerald-600">{activeCount}</p>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-red-50 flex items-center justify-center">
            <AlertTriangle className="w-5 h-5 text-red-500" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-medium">At Risk</p>
            <p className="text-2xl font-bold text-red-500">{atRiskCount}</p>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center">
            <PauseCircle className="w-5 h-5 text-slate-500" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-medium">Completed</p>
            <p className="text-2xl font-bold text-slate-600">{completedCount}</p>
          </div>
        </div>
      </div>

      {/* Filter pills */}
      <div className="flex items-center gap-2">
        <span className="text-sm text-slate-500 mr-1">Filter:</span>
        {STATUS_FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setActiveFilter(f)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all border ${
              activeFilter === f
                ? "bg-[#0B1F3A] text-white border-[#0B1F3A]"
                : "bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:bg-slate-50"
            }`}
          >
            {f}
          </button>
        ))}
        <span className="ml-auto text-sm text-slate-400">{filtered.length} project{filtered.length !== 1 ? "s" : ""}</span>
      </div>

      {/* Project grid */}
      <div className="grid grid-cols-3 gap-5">
        {filtered.map((project) => {
          const pct = Math.round((project.budgetUsed / project.budgetTotal) * 100);
          return (
            <div key={project.code} className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col gap-3 hover:shadow-md transition-shadow">
              {/* Top row */}
              <div className="flex items-start justify-between">
                <span className="font-mono text-xs text-slate-400 bg-slate-50 px-2 py-0.5 rounded border border-slate-100">
                  {project.code}
                </span>
                <Pill color={statusPillColor(project.status)}>{project.status}</Pill>
              </div>

              {/* Title */}
              <div>
                <p className="font-bold text-slate-900 text-base leading-tight">{project.client}</p>
                <p className="text-slate-500 text-sm mt-0.5">{project.title}</p>
              </div>

              {/* Meta row */}
              <div className="flex items-center gap-2">
                <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${industryColor(project.industry)}`}>
                  {project.industry}
                </span>
                <span className="text-xs text-slate-400">PM: <span className="text-slate-600 font-medium">{project.pm}</span></span>
              </div>

              {/* Budget */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500">Budget Utilization</span>
                  <span className="font-semibold text-slate-700">{pct}%</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${budgetBarColor(pct)}`}
                    style={{ width: `${Math.min(pct, 100)}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>{formatINR(project.budgetUsed)}</span>
                  <span className="text-slate-400">/ {formatINR(project.budgetTotal)}</span>
                </div>
              </div>

              {/* Timeline */}
              <div className="text-xs text-slate-500 border-t border-slate-100 pt-2.5">
                <span className="font-medium text-slate-400">Timeline: </span>
                <span className="text-slate-600">{project.start}</span>
                <span className="text-slate-400 mx-1">→</span>
                <span className="text-slate-600">{project.end}</span>
              </div>

              {/* Action */}
              <button className="mt-auto w-full py-2 rounded-lg border border-slate-200 text-slate-600 text-sm font-medium flex items-center justify-center gap-1.5 hover:bg-slate-50 hover:border-slate-300 transition-all">
                <Eye className="w-4 h-4" />
                View Project
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
