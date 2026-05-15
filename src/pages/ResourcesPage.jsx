import React, { useState } from "react";
import { Card, SectionHeader, Btn, Pill, PageHeader, T, formatINR } from "../shared";
import { Users, UserCheck, Clock, Zap, UserPlus } from "lucide-react";

const RESOURCES = [
  { name: "Rohan Sharma", role: "Tech Lead", skills: ["React", "Node"], project: "PRJ-0098", allocation: 60, status: "On Project" },
  { name: "Anika Iyer", role: "Senior Dev", skills: ["Java", "Spring"], project: "PRJ-0098", allocation: 100, status: "On Project" },
  { name: "Sneha Kapoor", role: "Business Analyst", skills: ["Functional"], project: "PRJ-0091", allocation: 80, status: "On Project" },
  { name: "Vikram Patel", role: "QA Lead", skills: ["Selenium", "API"], project: "PRJ-0087", allocation: 40, status: "Partial" },
  { name: "Arjun Nair", role: "DevOps Engineer", skills: ["AWS", "Terraform"], project: "PRJ-0074", allocation: 100, status: "On Project" },
  { name: "Priya Das", role: "UI/UX Designer", skills: ["Figma", "React"], project: null, allocation: 0, status: "On Bench" },
  { name: "Ravi Menon", role: "Data Engineer", skills: ["Python", "Spark"], project: "PRJ-0058", allocation: 100, status: "On Project" },
  { name: "Kavya Reddy", role: "Full Stack Dev", skills: ["MERN"], project: "PRJ-0069", allocation: 100, status: "On Project" },
  { name: "Suresh Nambiar", role: "Senior Dev", skills: [".NET", "C#"], project: "PRJ-0047", allocation: 100, status: "On Project" },
  { name: "Deepika Singh", role: "QA Engineer", skills: ["Manual", "API"], project: null, allocation: 0, status: "On Bench" },
  { name: "Aman Gupta", role: "React Developer", skills: ["React", "TypeScript"], project: "PRJ-0043", allocation: 60, status: "Partial" },
  { name: "Pooja Krishnan", role: "Data Scientist", skills: ["Python", "ML"], project: "PRJ-0074", allocation: 80, status: "On Project" },
  { name: "Nikhil Joshi", role: "Backend Dev", skills: ["Node", "MongoDB"], project: null, allocation: 0, status: "On Bench" },
  { name: "Tanvi Shah", role: "Business Analyst", skills: ["SAP", "Functional"], project: "PRJ-0051", allocation: 20, status: "Partial" },
  { name: "Kunal Mehta", role: "iOS Developer", skills: ["Swift"], project: null, allocation: 0, status: "On Bench" },
  { name: "Ananya Patel", role: "Tech Lead", skills: ["Java", "Microservices"], project: "PRJ-0087", allocation: 100, status: "On Project" },
  { name: "Rahul Sethi", role: "Cloud Architect", skills: ["GCP", "Kubernetes"], project: "PRJ-0091", allocation: 60, status: "Partial" },
  { name: "Deepa Rao", role: "PM", skills: ["Agile", "Scrum"], project: "PRJ-0064", allocation: 100, status: "On Project" },
];

const CHART_RESOURCES = [...RESOURCES]
  .filter((r) => r.allocation > 0)
  .sort((a, b) => b.allocation - a.allocation)
  .slice(0, 8);

function getInitials(name) {
  return name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();
}

function avatarColor(name) {
  const colors = [
    "bg-blue-100 text-blue-700",
    "bg-violet-100 text-violet-700",
    "bg-emerald-100 text-emerald-700",
    "bg-amber-100 text-amber-700",
    "bg-rose-100 text-rose-700",
    "bg-teal-100 text-teal-700",
    "bg-indigo-100 text-indigo-700",
    "bg-orange-100 text-orange-700",
  ];
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash += name.charCodeAt(i);
  return colors[hash % colors.length];
}

function statusPill(status) {
  if (status === "On Project") return <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">On Project</span>;
  if (status === "Partial") return <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200">Partial</span>;
  return <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-500 border border-slate-200">On Bench</span>;
}

function allocationBarColor(pct) {
  if (pct === 100) return "bg-emerald-500";
  if (pct >= 60) return "bg-blue-500";
  if (pct >= 20) return "bg-amber-400";
  return "bg-slate-300";
}

export default function ResourcesPage() {
  const [search, setSearch] = useState("");

  const filtered = RESOURCES.filter(
    (r) =>
      r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.role.toLowerCase().includes(search.toLowerCase()) ||
      (r.project || "").toLowerCase().includes(search.toLowerCase())
  );

  const totalResources = RESOURCES.length;
  const onProject = RESOURCES.filter((r) => r.status === "On Project").length;
  const onBench = RESOURCES.filter((r) => r.status === "On Bench").length;
  const partial = RESOURCES.filter((r) => r.status === "Partial").length;
  const utilPct = Math.round((onProject / totalResources) * 100);

  return (
    <div className="p-6 space-y-6">
      <PageHeader
        title="Resources"
        sub="Manage team allocation and utilization"
        right={
          <Btn variant="primary" size="sm">
            <UserPlus className="w-4 h-4 mr-1" />
            Add Resource
          </Btn>
        }
      />

      {/* Stat cards */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center">
            <Users className="w-5 h-5 text-slate-600" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-medium">Total Resources</p>
            <p className="text-2xl font-bold text-slate-900">{totalResources}</p>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center">
            <UserCheck className="w-5 h-5 text-emerald-600" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-medium">Utilized</p>
            <p className="text-2xl font-bold text-emerald-600">{onProject} <span className="text-sm font-medium text-slate-400">({utilPct}%)</span></p>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center">
            <Clock className="w-5 h-5 text-slate-400" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-medium">On Bench</p>
            <p className="text-2xl font-bold text-slate-500">{onBench}</p>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-amber-50 flex items-center justify-center">
            <Zap className="w-5 h-5 text-amber-500" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-medium">Partial</p>
            <p className="text-2xl font-bold text-amber-500">{partial}</p>
          </div>
        </div>
      </div>

      {/* Search + Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-semibold text-slate-900">All Resources</h3>
          <input
            type="text"
            placeholder="Search by name, role, project..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="text-sm border border-slate-200 rounded-lg px-3 py-1.5 w-64 text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
          />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Resource</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Skills</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Current Project</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Allocation</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Status</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((r, idx) => (
                <tr key={idx} className="hover:bg-slate-50 transition-colors">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${avatarColor(r.name)}`}>
                        {getInitials(r.name)}
                      </div>
                      <div>
                        <p className="font-medium text-slate-900">{r.name}</p>
                        <p className="text-xs text-slate-500">{r.role}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1">
                      {r.skills.map((s) => (
                        <span key={s} className="text-xs bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">{s}</span>
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    {r.project ? (
                      <span className="font-mono text-xs text-slate-600 bg-slate-50 px-2 py-0.5 rounded border border-slate-200">{r.project}</span>
                    ) : (
                      <span className="text-slate-400">—</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${allocationBarColor(r.allocation)}`}
                          style={{ width: `${r.allocation}%` }}
                        />
                      </div>
                      <span className="text-xs font-medium text-slate-700">{r.allocation}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">{statusPill(r.status)}</td>
                  <td className="px-4 py-3">
                    <button className="text-xs px-3 py-1.5 rounded-lg border border-[#0B1F3A] text-[#0B1F3A] font-medium hover:bg-[#0B1F3A] hover:text-white transition-all">
                      Allocate
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Utilization chart */}
      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <h3 className="font-semibold text-slate-900 mb-4">Top Utilization</h3>
        <div className="space-y-3">
          {CHART_RESOURCES.map((r, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <div className="w-32 text-sm text-slate-700 font-medium truncate flex-shrink-0">{r.name}</div>
              <div className="flex-1 h-6 bg-slate-100 rounded-md overflow-hidden">
                <div
                  className={`h-full rounded-md flex items-center justify-end pr-2 transition-all ${allocationBarColor(r.allocation)}`}
                  style={{ width: `${r.allocation}%` }}
                >
                  {r.allocation >= 30 && (
                    <span className="text-xs font-bold text-white">{r.allocation}%</span>
                  )}
                </div>
              </div>
              {r.allocation < 30 && (
                <span className="text-xs font-medium text-slate-600 w-8">{r.allocation}%</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
