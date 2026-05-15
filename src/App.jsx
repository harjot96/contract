import React, { useState } from "react";
import {
  LayoutDashboard, Briefcase, FolderKanban, Users, Wallet, UserCog, Settings,
  ChevronDown, ChevronRight, Search, Sparkles, Bell,
} from "lucide-react";
import { T } from "./shared";
import DashboardPage  from "./pages/DashboardPage";
import LeadsPage      from "./pages/LeadsPage";
import ContractsPage  from "./pages/ContractsPage";
import ProjectsPage   from "./pages/ProjectsPage";
import ResourcesPage  from "./pages/ResourcesPage";
import FinancePage    from "./pages/FinancePage";
import HrmsPage       from "./pages/HrmsPage";
import SettingsPage   from "./pages/SettingsPage";

const PAGE_META = {
  dashboard: { section: "Dashboard",  crumb: null },
  leads:     { section: "Sales",      crumb: "Leads" },
  contracts: { section: "Sales",      crumb: "Contracts" },
  projects:  { section: "Projects",   crumb: null },
  resources: { section: "Resources",  crumb: null },
  finance:   { section: "Finance",    crumb: null },
  hrms:      { section: "HRMS",       crumb: null },
  settings:  { section: "Settings",   crumb: null },
};

// ─── Sidebar ─────────────────────────────────────────────────────────────────

function Sidebar({ activePage, setActivePage }) {
  const [salesOpen, setSalesOpen] = useState(true);

  const navItem = (id, Icon, label) => (
    <button
      key={id}
      onClick={() => setActivePage(id)}
      className={`w-full flex items-center gap-3 px-3 h-9 rounded-lg text-[13.5px] font-medium transition-colors ${
        activePage === id ? "bg-white/10 text-white" : "text-slate-300 hover:bg-white/5 hover:text-white"
      }`}
    >
      <Icon size={16} strokeWidth={1.75} />
      {label}
    </button>
  );

  return (
    <aside className="w-[240px] shrink-0 h-screen sticky top-0 flex flex-col bg-[#0B1F3A]">
      <div className="h-14 px-5 flex items-center gap-2 border-b border-white/5">
        <span className="text-white font-semibold text-[18px] tracking-tight">iProfit</span>
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
      </div>

      <nav className="flex-1 overflow-y-auto p-3 space-y-0.5">
        {navItem("dashboard", LayoutDashboard, "Dashboard")}

        {/* Sales group */}
        <button
          onClick={() => setSalesOpen(s => !s)}
          className="w-full flex items-center justify-between px-3 h-9 rounded-lg text-[13.5px] font-medium text-slate-300 hover:bg-white/5 hover:text-white"
        >
          <span className="flex items-center gap-3">
            <Briefcase size={16} strokeWidth={1.75} />
            Sales
          </span>
          <ChevronDown size={14} className={`transition-transform ${salesOpen ? "" : "-rotate-90"}`} />
        </button>
        {salesOpen && (
          <div className="ml-7 pl-3 border-l border-white/10 space-y-0.5">
            <button
              onClick={() => setActivePage("leads")}
              className={`w-full text-left px-3 h-8 text-[13px] rounded transition-colors ${
                activePage === "leads" ? "text-white font-semibold bg-white/10" : "text-slate-400 hover:text-white hover:bg-white/5"
              }`}
            >
              Leads
            </button>
            <button
              onClick={() => setActivePage("contracts")}
              className={`w-full text-left px-3 h-8 text-[13px] rounded transition-colors relative ${
                activePage === "contracts" ? "text-white font-semibold bg-white/10" : "text-slate-400 hover:text-white hover:bg-white/5"
              }`}
            >
              {activePage === "contracts" && (
                <span className="absolute -left-3 top-1/2 -translate-y-1/2 w-0.5 h-4 rounded-r bg-emerald-400" />
              )}
              Contracts
            </button>
            {activePage === "contracts" && (
              <div className="ml-3 space-y-0.5">
                <button className="w-full text-left px-3 h-7 text-[12.5px] text-white/85 rounded hover:bg-white/5">All Contracts</button>
                <button className="w-full text-left px-3 h-7 text-[12.5px] text-slate-400 hover:text-white rounded hover:bg-white/5">Templates</button>
                <button className="w-full text-left px-3 h-7 text-[12.5px] text-slate-400 hover:text-white rounded hover:bg-white/5">Approvals</button>
              </div>
            )}
          </div>
        )}

        {navItem("projects",  FolderKanban, "Projects")}
        {navItem("resources", Users,        "Resources")}
        {navItem("finance",   Wallet,       "Finance")}
        {navItem("hrms",      UserCog,      "HRMS")}
        {navItem("settings",  Settings,     "Settings")}
      </nav>

      <div className="p-4 border-t border-white/5">
        <div className="flex items-center gap-2 text-slate-400 text-[12px]">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          All systems operational
        </div>
      </div>
    </aside>
  );
}

// ─── Topbar ───────────────────────────────────────────────────────────────────

function Topbar({ activePage, onOpenAI }) {
  const { section, crumb } = PAGE_META[activePage] || PAGE_META.dashboard;
  return (
    <div className="h-14 sticky top-0 z-30 flex items-center justify-between px-6 bg-white border-b border-slate-200">
      <div className="flex items-center gap-2 text-[13px]">
        <span className="text-slate-500">{section}</span>
        {crumb && (
          <>
            <ChevronRight size={14} className="text-slate-300" />
            <span className="font-semibold text-slate-900">{crumb}</span>
          </>
        )}
        {activePage === "contracts" && (
          <>
            <ChevronRight size={14} className="text-slate-300" />
            <span className="font-mono text-[12px] text-slate-700 bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">CTR-2026-0142</span>
          </>
        )}
      </div>
      <div className="flex items-center gap-2">
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            placeholder="Search..."
            className="w-72 h-9 pl-9 pr-3 text-[13px] rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:border-slate-300"
          />
        </div>
        {activePage === "contracts" && (
          <button
            onClick={onOpenAI}
            className="h-9 px-3 rounded-lg flex items-center gap-1.5 text-[13px] font-medium text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-colors"
          >
            <Sparkles size={14} strokeWidth={2} />
            AI Assist
          </button>
        )}
        <button className="h-9 w-9 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-600 relative">
          <Bell size={16} strokeWidth={1.75} />
          <span className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-rose-500" />
        </button>
        <div className="h-9 w-9 rounded-full bg-slate-900 text-white text-[12.5px] font-semibold flex items-center justify-center">SF</div>
      </div>
    </div>
  );
}

// ─── App Root ─────────────────────────────────────────────────────────────────

export default function App() {
  const [activePage, setActivePage] = useState("contracts");
  const [aiOpen, setAiOpen] = useState(false);

  return (
    <div
      className="min-h-screen flex bg-slate-50"
      style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif', color: T.textP }}
    >
      <style>{`
        @keyframes shimmer { 0%{transform:translateX(-100%)} 100%{transform:translateX(300%)} }
        .animate-shimmer { animation: shimmer 1.4s linear infinite; }
        @keyframes slide-up { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }
        .animate-slide-up { animation: slide-up 220ms ease-out; }
        @keyframes fade { from{opacity:0} to{opacity:1} }
        .animate-fade { animation: fade 200ms ease-out; }
        input[type="date"] { color-scheme: light; }
      `}</style>

      <Sidebar activePage={activePage} setActivePage={setActivePage} />

      <main className="flex-1 min-w-0">
        <Topbar activePage={activePage} onOpenAI={() => setAiOpen(true)} />
        <div className="px-6 py-6">
          {activePage === "dashboard" && <DashboardPage setActivePage={setActivePage} />}
          {activePage === "leads"     && <LeadsPage />}
          {activePage === "contracts" && <ContractsPage aiOpen={aiOpen} setAiOpen={setAiOpen} />}
          {activePage === "projects"  && <ProjectsPage />}
          {activePage === "resources" && <ResourcesPage />}
          {activePage === "finance"   && <FinancePage />}
          {activePage === "hrms"      && <HrmsPage />}
          {activePage === "settings"  && <SettingsPage />}
        </div>
      </main>
    </div>
  );
}
