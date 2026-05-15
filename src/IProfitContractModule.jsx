import React, { useState, useEffect, useMemo } from "react";
import {
  LayoutDashboard,
  Briefcase,
  FolderKanban,
  Users,
  Wallet,
  UserCog,
  Settings,
  ChevronDown,
  ChevronRight,
  Search,
  Sparkles,
  Bell,
  FileUp,
  FileText,
  Check,
  AlertTriangle,
  X,
  ArrowRight,
  Plus,
  Trash2,
  Building2,
  Mail,
  Phone,
  Globe,
  Activity,
  Shield,
  HelpCircle,
  ClipboardList,
} from "lucide-react";

/* =====================================================================
   iProfit — Contract Capture & Project Initiation prototype (v2)
   Single-file React component. No required props.
   Cleaner IA, calmer visuals, AI tucked into a side drawer.
   ===================================================================== */

// ---------- Tokens ----------
const T = {
  navy: "#0B1F3A",
  navyMid: "#13294B",
  navyLight: "#1E3A5F",
  green: "#10B981",
  greenDeep: "#059669",
  amber: "#F59E0B",
  red: "#EF4444",
  surface: "#F8FAFC",
  border: "#E2E8F0",
  borderSoft: "#EEF2F6",
  textP: "#0F172A",
  textS: "#475569",
  textM: "#94A3B8",
};

// ---------- Helpers ----------
const formatINR = (n) => {
  if (n === null || n === undefined || n === "") return "";
  const num = typeof n === "string" ? parseInt(n.replace(/[^0-9]/g, ""), 10) : n;
  if (isNaN(num)) return "";
  const s = num.toString();
  if (s.length <= 3) return s;
  const last3 = s.slice(-3);
  const rest = s.slice(0, -3);
  return `${rest.replace(/\B(?=(\d{2})+(?!\d))/g, ",")},${last3}`;
};

// =====================================================================
// PRIMITIVES
// =====================================================================

const Card = ({ children, className = "", padding = "p-6" }) => (
  <section
    className={`bg-white rounded-xl border border-slate-200 ${padding} ${className}`}
  >
    {children}
  </section>
);

const SectionHeader = ({ icon: Icon, title, sub, right }) => (
  <header className="flex items-start justify-between mb-5 gap-4">
    <div className="flex items-start gap-3">
      {Icon && (
        <div className="w-9 h-9 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center shrink-0">
          <Icon size={17} className="text-slate-600" strokeWidth={1.75} />
        </div>
      )}
      <div>
        <h3 className="text-[16px] font-semibold text-slate-900 leading-tight">
          {title}
        </h3>
        {sub && <p className="text-[13px] text-slate-500 mt-1">{sub}</p>}
      </div>
    </div>
    {right}
  </header>
);

const Field = ({ label, hint, required, children, full }) => (
  <div className={full ? "col-span-2" : ""}>
    <div className="flex items-center justify-between mb-1.5">
      <label className="text-[13px] font-medium text-slate-700">
        {label}
        {required && <span className="text-rose-500 ml-0.5">*</span>}
      </label>
      {hint && (
        <span className="text-[11.5px] text-slate-400">{hint}</span>
      )}
    </div>
    {children}
  </div>
);

const Input = React.forwardRef(({ icon: Icon, className = "", ...props }, ref) => (
  <div className="relative">
    {Icon && (
      <Icon
        size={15}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
        strokeWidth={1.75}
      />
    )}
    <input
      ref={ref}
      {...props}
      className={`w-full h-10 ${Icon ? "pl-9" : "pl-3"} pr-3 text-[13.5px] rounded-lg border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 outline-none transition-all focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 ${className}`}
    />
  </div>
));

const Textarea = ({ className = "", ...props }) => (
  <textarea
    {...props}
    className={`w-full px-3 py-2.5 text-[13.5px] rounded-lg border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 outline-none transition-all leading-relaxed focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 ${className}`}
  />
);

const Select = ({ className = "", children, ...props }) => (
  <div className="relative">
    <select
      {...props}
      className={`w-full h-10 pl-3 pr-9 text-[13.5px] rounded-lg border border-slate-200 bg-white text-slate-900 outline-none appearance-none transition-all focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 ${className}`}
    >
      {children}
    </select>
    <ChevronDown
      size={15}
      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
    />
  </div>
);

const Btn = ({
  variant = "primary",
  size = "md",
  icon: Icon,
  iconRight: IconRight,
  children,
  className = "",
  ...props
}) => {
  const sizes = {
    sm: "h-8 px-3 text-[12.5px] gap-1.5",
    md: "h-10 px-4 text-[13.5px] gap-2",
    lg: "h-11 px-5 text-[14px] gap-2",
  };
  const variants = {
    primary:
      "bg-slate-900 text-white hover:bg-slate-800 active:bg-slate-900 shadow-sm",
    accent:
      "bg-emerald-600 text-white hover:bg-emerald-700 active:bg-emerald-700 shadow-sm",
    secondary:
      "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 hover:border-slate-300",
    ghost: "text-slate-600 hover:bg-slate-100",
    outline:
      "bg-white text-emerald-700 border border-emerald-200 hover:bg-emerald-50",
    danger:
      "bg-white text-rose-600 border border-rose-200 hover:bg-rose-50",
  };
  return (
    <button
      {...props}
      className={`inline-flex items-center justify-center rounded-lg font-medium transition-all whitespace-nowrap ${sizes[size]} ${variants[variant]} ${className}`}
    >
      {Icon && <Icon size={size === "sm" ? 14 : 16} strokeWidth={2} />}
      {children}
      {IconRight && <IconRight size={size === "sm" ? 14 : 16} strokeWidth={2} />}
    </button>
  );
};

const Pill = ({ children, tone = "neutral", icon: Icon, size = "md" }) => {
  const styles = {
    neutral: "bg-slate-100 text-slate-700 border border-slate-200",
    green: "bg-emerald-50 text-emerald-700 border border-emerald-200",
    amber: "bg-amber-50 text-amber-800 border border-amber-200",
    red: "bg-rose-50 text-rose-700 border border-rose-200",
    blue: "bg-blue-50 text-blue-700 border border-blue-200",
    navy: "bg-slate-900 text-white border border-slate-900",
  };
  const sz = size === "sm" ? "px-1.5 py-0.5 text-[10.5px]" : "px-2 py-0.5 text-[11.5px]";
  return (
    <span className={`inline-flex items-center gap-1 rounded-full font-medium ${sz} ${styles[tone]}`}>
      {Icon && <Icon size={size === "sm" ? 10 : 11} strokeWidth={2.2} />}
      {children}
    </span>
  );
};

const Toggle = ({ checked, onChange, label }) => (
  <button
    type="button"
    onClick={() => onChange(!checked)}
    className="flex items-center gap-2.5 group"
  >
    <span
      className={`relative w-9 h-5 rounded-full transition-colors ${
        checked ? "bg-emerald-500" : "bg-slate-300"
      }`}
    >
      <span
        className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${
          checked ? "translate-x-4" : ""
        }`}
      />
    </span>
    {label && <span className="text-[13px] text-slate-700">{label}</span>}
  </button>
);

const Toast = ({ message, onClose, tone = "success" }) => (
  <div
    className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-white rounded-xl px-4 py-3 border border-slate-200 shadow-lg animate-slide-up"
    style={{ boxShadow: "0 12px 32px rgba(15,23,42,.12)" }}
  >
    <span
      className={`w-7 h-7 rounded-full flex items-center justify-center text-white ${
        tone === "success" ? "bg-emerald-500" : "bg-slate-900"
      }`}
    >
      <Check size={15} strokeWidth={2.5} />
    </span>
    <span className="text-[13.5px] text-slate-800 font-medium">{message}</span>
    <button
      onClick={onClose}
      className="text-slate-400 hover:text-slate-600 ml-1"
    >
      <X size={15} />
    </button>
  </div>
);

// =====================================================================
// APP SHELL
// =====================================================================

const Sidebar = () => {
  const [contractsOpen, setContractsOpen] = useState(true);
  const item = (Icon, label, active = false) => (
    <button
      key={label}
      className={`w-full flex items-center gap-3 px-3 h-9 rounded-lg text-[13.5px] font-medium transition-colors ${
        active ? "bg-white/10 text-white" : "text-slate-300 hover:bg-white/5 hover:text-white"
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
        {item(LayoutDashboard, "Dashboard")}
        <button
          onClick={() => setContractsOpen(s => !s)}
          className="w-full flex items-center justify-between px-3 h-9 rounded-lg text-[13.5px] font-medium text-slate-300 hover:bg-white/5 hover:text-white"
        >
          <span className="flex items-center gap-3">
            <Briefcase size={16} strokeWidth={1.75} />
            Sales
          </span>
          <ChevronDown size={14} className={`transition-transform ${contractsOpen ? "" : "-rotate-90"}`} />
        </button>
        {contractsOpen && (
          <div className="ml-7 pl-3 border-l border-white/10 space-y-0.5">
            <button className="w-full text-left px-3 h-8 text-[13px] text-slate-400 hover:text-white rounded">Leads</button>
            <button className="w-full text-left px-3 h-8 text-[13px] text-white font-semibold rounded bg-white/10 relative">
              <span className="absolute -left-3 top-1/2 -translate-y-1/2 w-0.5 h-4 rounded-r bg-emerald-400" />
              Contracts
            </button>
            <div className="ml-3 space-y-0.5">
              <button className="w-full text-left px-3 h-7 text-[12.5px] text-white/85 rounded hover:bg-white/5">All Contracts</button>
              <button className="w-full text-left px-3 h-7 text-[12.5px] text-slate-400 hover:text-white rounded hover:bg-white/5">Templates</button>
              <button className="w-full text-left px-3 h-7 text-[12.5px] text-slate-400 hover:text-white rounded hover:bg-white/5">Approvals</button>
            </div>
          </div>
        )}
        {item(FolderKanban, "Projects")}
        {item(Users, "Resources")}
        {item(Wallet, "Finance")}
        {item(UserCog, "HRMS")}
        {item(Settings, "Settings")}
      </nav>
      <div className="p-4 border-t border-white/5">
        <div className="flex items-center gap-2 text-slate-400 text-[12px]">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          All systems operational
        </div>
      </div>
    </aside>
  );
};

const Topbar = ({ onOpenAI }) => (
  <div className="h-14 sticky top-0 z-30 flex items-center justify-between px-6 bg-white border-b border-slate-200">
    <div className="flex items-center gap-2 text-[13px]">
      <span className="text-slate-500">Contracts</span>
      <ChevronRight size={14} className="text-slate-300" />
      <span className="font-mono text-[12px] text-slate-700 bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">
        CTR-2026-0142
      </span>
      <ChevronRight size={14} className="text-slate-300" />
      <span className="font-semibold text-slate-900">Project Setup</span>
    </div>
    <div className="flex items-center gap-2">
      <div className="relative">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          placeholder="Search contracts, projects..."
          className="w-72 h-9 pl-9 pr-3 text-[13px] rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:border-slate-300"
        />
      </div>
      <button
        onClick={onOpenAI}
        className="h-9 px-3 rounded-lg flex items-center gap-1.5 text-[13px] font-medium text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-colors"
        title="Open AI Assist"
      >
        <Sparkles size={14} strokeWidth={2} />
        AI Assist
      </button>
      <button className="h-9 w-9 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-600 relative">
        <Bell size={16} strokeWidth={1.75} />
        <span className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-rose-500" />
      </button>
      <div className="h-9 w-9 rounded-full bg-slate-900 text-white text-[12.5px] font-semibold flex items-center justify-center">
        SF
      </div>
    </div>
  </div>
);

const Stepper = ({ current, completed, onSelect }) => {
  const steps = [
    { id: 1, title: "Contract Capture" },
    { id: 2, title: "Project Initiation" },
    { id: 3, title: "Scope & Backlog" },
    { id: 4, title: "Planning & Estimation" },
  ];
  return (
    <div className="sticky top-14 z-20 bg-white px-6 py-4 border-b border-slate-200">
      <div className="flex items-center max-w-5xl">
        {steps.map((s, idx) => {
          const isCurrent = current === s.id;
          const isComplete = completed.includes(s.id);
          return (
            <React.Fragment key={s.id}>
              <button
                onClick={() => onSelect(s.id)}
                className="flex items-center gap-2.5 group"
              >
                <span
                  className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-[12.5px] font-semibold transition-all ${
                    isComplete
                      ? "bg-emerald-500 text-white"
                      : isCurrent
                      ? "bg-slate-900 text-white"
                      : "bg-white text-slate-500 border border-slate-200"
                  }`}
                >
                  {isComplete ? <Check size={14} strokeWidth={2.5} /> : s.id}
                </span>
                <span
                  className={`text-[13.5px] font-medium ${
                    isCurrent ? "text-slate-900" : isComplete ? "text-slate-700" : "text-slate-500"
                  }`}
                >
                  {s.title}
                </span>
              </button>
              {idx < steps.length - 1 && (
                <div className="flex-1 mx-4">
                  <div
                    className={`h-px ${
                      completed.includes(s.id) ? "bg-emerald-300" : "bg-slate-200"
                    }`}
                  />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

const PageHeader = ({ title, sub, chip, right }) => (
  <div className="flex items-end justify-between gap-4 mb-6">
    <div>
      <div className="flex items-center gap-3">
        <h1 className="text-[26px] font-semibold tracking-[-0.01em] text-slate-900 leading-tight">
          {title}
        </h1>
        {chip}
      </div>
      {sub && <p className="text-[14px] text-slate-500 mt-1.5">{sub}</p>}
    </div>
    {right}
  </div>
);

// =====================================================================
// AI DRAWER (slide-over) — replaces always-visible AI panel
// =====================================================================

const AIDrawer = ({ open, onClose, onApplyTimeline, onExtract, extracted, applyField, appliedFields, riskAcked, setRiskAcked, timelineApplied }) => {
  const [uploadState, setUploadState] = useState("idle");
  const handleUpload = () => {
    if (uploadState !== "idle") return;
    setUploadState("uploading");
    setTimeout(() => {
      setUploadState("done");
      onExtract();
    }, 1500);
  };

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 bg-slate-900/30 z-40 animate-fade"
          onClick={onClose}
        />
      )}
      <aside
        className={`fixed top-0 right-0 h-screen w-[440px] bg-white z-50 border-l border-slate-200 shadow-2xl transition-transform ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="h-14 px-5 flex items-center justify-between border-b border-slate-200">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center">
              <Sparkles size={14} className="text-emerald-600" />
            </div>
            <h3 className="text-[14.5px] font-semibold text-slate-900">AI Assist</h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-500"
          >
            <X size={16} />
          </button>
        </div>

        <div className="overflow-y-auto h-[calc(100vh-3.5rem)] p-5 space-y-5">
          {/* Upload */}
          <div>
            <div className="text-[11.5px] uppercase tracking-wider font-semibold text-slate-500 mb-2">
              Extract from contract document
            </div>
            {uploadState === "idle" && (
              <button
                onClick={handleUpload}
                className="w-full rounded-lg py-8 flex flex-col items-center gap-2 border-2 border-dashed border-slate-200 hover:border-emerald-400 hover:bg-emerald-50/30 transition-colors"
              >
                <FileUp size={22} className="text-slate-400" />
                <span className="text-[13.5px] text-slate-700 font-medium">Drop PDF / DOCX or browse</span>
                <span className="text-[11.5px] text-slate-400">Up to 25 MB</span>
              </button>
            )}
            {uploadState !== "idle" && (
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 flex items-center gap-3">
                <FileText size={18} className="text-slate-500 shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="text-[13px] font-medium text-slate-800 truncate">
                    MSA_Acme_Industries_v3.pdf
                  </div>
                  <div className="text-[11.5px] text-slate-500">2.4 MB</div>
                  {uploadState === "uploading" && (
                    <div className="mt-2 h-1 rounded-full bg-slate-200 overflow-hidden relative">
                      <div className="absolute inset-y-0 left-0 w-1/3 bg-emerald-500 animate-shimmer" />
                    </div>
                  )}
                </div>
                {uploadState === "done" && <Pill tone="green" icon={Check} size="sm">Extracted</Pill>}
              </div>
            )}
          </div>

          {/* Extracted fields */}
          {uploadState === "done" && (
            <div>
              <div className="text-[11.5px] uppercase tracking-wider font-semibold text-slate-500 mb-2">
                Extracted fields ({extracted.length})
              </div>
              <div className="rounded-lg border border-slate-200 divide-y divide-slate-100">
                {extracted.map(e => (
                  <div key={e.key} className="flex items-center gap-3 px-3 py-2.5">
                    <div className="flex-1 min-w-0">
                      <div className="text-[11.5px] text-slate-500">{e.label}</div>
                      <div className="text-[13px] text-slate-900 font-medium truncate">{e.value}</div>
                    </div>
                    <Pill
                      tone={e.confidence === "High" ? "green" : e.confidence === "Medium" ? "amber" : "red"}
                      size="sm"
                    >
                      {e.pct}%
                    </Pill>
                    <button
                      onClick={() => applyField(e.key, e.value)}
                      disabled={appliedFields[e.key]}
                      className={`shrink-0 h-7 px-2.5 rounded-md text-[12px] font-medium transition-colors ${
                        appliedFields[e.key]
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200 cursor-default"
                          : "bg-slate-900 text-white hover:bg-slate-800"
                      }`}
                    >
                      {appliedFields[e.key] ? "Applied" : "Apply"}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Risks */}
          {uploadState === "done" && (
            <div>
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle size={14} className="text-amber-500" />
                <span className="text-[11.5px] uppercase tracking-wider font-semibold text-amber-700">
                  High-risk clauses (3)
                </span>
              </div>
              <div className="space-y-2">
                {[
                  { id: "r1", title: "Penalty: 2% of monthly fee per day of SLA breach", ref: "Sec 8.3" },
                  { id: "r2", title: "Uptime SLA: 99.95% — stricter than typical 99.5%", ref: "Sec 4.2" },
                  { id: "r3", title: "Termination for convenience with 15-day notice", ref: "Sec 11.1" },
                ].map(r => (
                  <div
                    key={r.id}
                    className={`rounded-lg p-3 border border-amber-200 bg-amber-50/60 transition-opacity ${
                      riskAcked[r.id] ? "opacity-50" : ""
                    }`}
                  >
                    <div className="text-[12.5px] text-amber-900 leading-snug">{r.title}</div>
                    <div className="flex items-center justify-between mt-1.5">
                      <span className="text-[10.5px] text-amber-700 font-mono">{r.ref}</span>
                      <button
                        onClick={() => setRiskAcked(s => ({ ...s, [r.id]: !s[r.id] }))}
                        className="text-[11.5px] font-medium text-amber-800 hover:text-amber-900 underline"
                      >
                        {riskAcked[r.id] ? "Reviewed ✓" : "Mark reviewed"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Timeline suggestion */}
          {uploadState === "done" && !timelineApplied && (
            <div className="rounded-lg border border-emerald-200 bg-emerald-50/60 p-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center text-white shrink-0">
                  <Sparkles size={14} />
                </div>
                <div className="flex-1">
                  <div className="text-[13px] font-semibold text-emerald-900">
                    Suggested: 14-week timeline
                  </div>
                  <p className="text-[12.5px] text-emerald-800 mt-1 leading-relaxed">
                    Based on scope (3 integrations, 2 UAT cycles, data migration), 14 weeks is more realistic than the 10 weeks proposed.
                  </p>
                  <div className="mt-3 flex gap-2">
                    <Btn size="sm" variant="accent" onClick={onApplyTimeline}>Apply</Btn>
                    <Btn size="sm" variant="ghost">Dismiss</Btn>
                  </div>
                </div>
              </div>
            </div>
          )}

          {uploadState === "idle" && (
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-center">
              <HelpCircle size={20} className="text-slate-400 mx-auto mb-2" />
              <div className="text-[13px] text-slate-700 font-medium">Upload a contract to begin</div>
              <p className="text-[12px] text-slate-500 mt-1 leading-relaxed">
                AI will extract fields, flag risk clauses, and suggest an optimal timeline.
              </p>
            </div>
          )}
        </div>
      </aside>
    </>
  );
};

// =====================================================================
// STEP 1 — CONTRACT CAPTURE  (restructured per user spec)
// =====================================================================

function Step1ContractCapture({ formState, setFormState, onConvert, openAI, aiSignals }) {
  const [flashField, setFlashField] = useState(null);
  useEffect(() => {
    if (!flashField) return;
    const t = setTimeout(() => setFlashField(null), 900);
    return () => clearTimeout(t);
  }, [flashField]);

  const set = (k, v) => setFormState(s => ({ ...s, [k]: v }));
  const fieldClass = (k) => (flashField === k ? "ring-2 ring-emerald-400 border-emerald-400 bg-emerald-50" : "");

  const isValid = formState.clientName && formState.clientEmail && formState.totalContractValue;

  return (
    <div>
      <PageHeader
        title="New Contract"
        sub="Capture client, account, billing, and project details to convert into a live project."
        chip={<Pill tone="neutral" icon={FileText} size="sm">CTR-2026-0142</Pill>}
        right={
          <div className="flex gap-2">
            <Btn variant="secondary" icon={Sparkles} onClick={openAI}>AI Assist</Btn>
            <Btn variant="secondary">Save draft</Btn>
          </div>
        }
      />

      {/* AI signals strip — only shows when AI has been used */}
      {(aiSignals.timeline || aiSignals.fieldsApplied > 0) && (
        <div className="mb-6 rounded-lg border border-emerald-200 bg-emerald-50/60 px-4 py-2.5 flex items-center gap-3">
          <Sparkles size={14} className="text-emerald-600" />
          <span className="text-[12.5px] text-emerald-800">
            AI applied{" "}
            {aiSignals.fieldsApplied > 0 && (
              <strong>{aiSignals.fieldsApplied} field{aiSignals.fieldsApplied !== 1 ? "s" : ""}</strong>
            )}
            {aiSignals.fieldsApplied > 0 && aiSignals.timeline && " and "}
            {aiSignals.timeline && <strong>14-week timeline</strong>}
            .
          </span>
          <button onClick={openAI} className="text-[12px] text-emerald-700 font-medium hover:underline ml-auto">
            View details
          </button>
        </div>
      )}

      <div className="space-y-5 max-w-5xl">
        {/* ---------- 1. CLIENT INFORMATION ---------- */}
        <Card>
          <SectionHeader
            icon={Building2}
            title="Client Information"
            sub="Company, primary point of contact, and basic profile."
          />
          <div className="grid grid-cols-2 gap-x-5 gap-y-4">
            <Field label="Client Name" required>
              <Input
                value={formState.clientName}
                onChange={e => set("clientName", e.target.value)}
                className={fieldClass("clientName")}
                placeholder="e.g. Acme Industries Pvt Ltd"
              />
            </Field>
            <Field label="Client Email ID" required>
              <Input
                icon={Mail}
                type="email"
                value={formState.clientEmail}
                onChange={e => set("clientEmail", e.target.value)}
                className={fieldClass("clientEmail")}
                placeholder="contact@company.in"
              />
            </Field>
            <Field label="Client Contact Number">
              <Input
                icon={Phone}
                value={formState.clientPhone}
                onChange={e => set("clientPhone", e.target.value)}
                placeholder="+91 98XXX XXXXX"
              />
            </Field>
            <Field label="Client Company">
              <Input
                icon={Building2}
                value={formState.clientCompany}
                onChange={e => set("clientCompany", e.target.value)}
                placeholder="Registered company name"
              />
            </Field>
            <Field label="Client Website">
              <Input
                icon={Globe}
                value={formState.clientWebsite}
                onChange={e => set("clientWebsite", e.target.value)}
                placeholder="https://company.in"
              />
            </Field>
            <Field label="Company Strength" hint="Total employees">
              <Select
                value={formState.companyStrength}
                onChange={e => set("companyStrength", e.target.value)}
              >
                <option value="">Select range</option>
                <option>1 – 50</option>
                <option>51 – 200</option>
                <option>201 – 500</option>
                <option>501 – 1,000</option>
                <option>1,000+</option>
              </Select>
            </Field>
            <Field label="Company Revenue (Annual)" hint="₹ INR">
              <Select
                value={formState.companyRevenue}
                onChange={e => set("companyRevenue", e.target.value)}
              >
                <option value="">Select range</option>
                <option>Under ₹10 Cr</option>
                <option>₹10 – 50 Cr</option>
                <option>₹50 – 250 Cr</option>
                <option>₹250 – 1,000 Cr</option>
                <option>₹1,000 Cr+</option>
              </Select>
            </Field>

            <div className="col-span-2 mt-1 pt-4 border-t border-slate-100">
              <div className="text-[12px] uppercase tracking-wider font-semibold text-slate-500 mb-3">
                Point of Contact
              </div>
              <div className="grid grid-cols-3 gap-x-5 gap-y-4">
                <Field label="POC Name">
                  <Input
                    value={formState.pocName}
                    onChange={e => set("pocName", e.target.value)}
                    placeholder="Full name"
                  />
                </Field>
                <Field label="POC Email ID">
                  <Input
                    icon={Mail}
                    type="email"
                    value={formState.pocEmail}
                    onChange={e => set("pocEmail", e.target.value)}
                    placeholder="poc@company.in"
                  />
                </Field>
                <Field label="POC Contact Number">
                  <Input
                    icon={Phone}
                    value={formState.pocPhone}
                    onChange={e => set("pocPhone", e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                  />
                </Field>
              </div>
            </div>
          </div>
        </Card>

        {/* ---------- 2. ACCOUNT DETAILS ---------- */}
        <Card>
          <SectionHeader
            icon={UserCog}
            title="Account Details"
            sub="Account-level email and contact for billing & support communication."
          />
          <div className="grid grid-cols-2 gap-x-5 gap-y-4">
            <Field label="Client Account Email ID" hint="For invoices & account notices" full>
              <Input
                icon={Mail}
                type="email"
                value={formState.accountEmail}
                onChange={e => set("accountEmail", e.target.value)}
                placeholder="accounts@company.in"
              />
            </Field>
            <Field label="Contact Person Name">
              <Input
                value={formState.accountContactName}
                onChange={e => set("accountContactName", e.target.value)}
                placeholder="Account contact"
              />
            </Field>
            <Field label="Contact Person Email">
              <Input
                icon={Mail}
                type="email"
                value={formState.accountContactEmail}
                onChange={e => set("accountContactEmail", e.target.value)}
                placeholder="finance@company.in"
              />
            </Field>
            <Field label="Contact Number" full>
              <Input
                icon={Phone}
                value={formState.accountContactPhone}
                onChange={e => set("accountContactPhone", e.target.value)}
                placeholder="+91 98XXX XXXXX"
              />
            </Field>
          </div>
        </Card>

        {/* ---------- 3. BILLING DETAILS ---------- */}
        <Card>
          <SectionHeader
            icon={Wallet}
            title="Billing Details"
            sub="Contract value, schedule, and payment terms."
            right={
              <div className="flex items-center gap-2 text-[12.5px] text-slate-500">
                <Toggle
                  checked={formState.useMilestoneBilling}
                  onChange={(v) => set("useMilestoneBilling", v)}
                />
                <span>Use payment milestones</span>
              </div>
            }
          />

          <div className="grid grid-cols-2 gap-x-5 gap-y-4">
            <Field label="Total Contract Value" required full>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-[18px] font-medium">₹</span>
                <input
                  value={formatINR(formState.totalContractValue)}
                  onChange={e => set("totalContractValue", e.target.value.replace(/[^\d]/g, ""))}
                  placeholder="52,00,000"
                  className={`w-full h-12 pl-9 pr-3 text-[20px] font-semibold rounded-lg border border-slate-200 bg-white text-slate-900 outline-none transition-all focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 ${fieldClass("totalContractValue")}`}
                />
              </div>
              <div className="flex items-center gap-3 mt-2">
                <Toggle
                  checked={formState.gstInclusive}
                  onChange={(v) => set("gstInclusive", v)}
                  label={formState.gstInclusive ? "Inclusive of 18% GST" : "Exclusive of GST"}
                />
              </div>
            </Field>

            <Field label="Start Date" required>
              <Input
                type="date"
                value={formState.startDate}
                onChange={e => set("startDate", e.target.value)}
              />
            </Field>
            <Field label="End Date" required>
              <Input
                type="date"
                value={formState.endDate}
                onChange={e => set("endDate", e.target.value)}
                className={fieldClass("endDate")}
              />
            </Field>

            <Field label="Tax Applicable" hint="GST / TDS">
              <Select
                value={formState.taxType}
                onChange={e => set("taxType", e.target.value)}
              >
                <option>GST 18% (Standard)</option>
                <option>GST 12% (Reduced)</option>
                <option>GST 5% (Essential)</option>
                <option>TDS 194J — 10% (Professional fees)</option>
                <option>Zero-rated (Export)</option>
              </Select>
            </Field>

            <Field label="Invoice Frequency">
              <Select
                value={formState.invoiceFrequency}
                onChange={e => set("invoiceFrequency", e.target.value)}
              >
                <option>Monthly</option>
                <option>On milestone</option>
                <option>Quarterly</option>
                <option>One-time</option>
              </Select>
            </Field>

            <Field label="Payment Terms">
              <Select
                value={formState.paymentTerms}
                onChange={e => set("paymentTerms", e.target.value)}
              >
                <option>Net 15</option>
                <option>Net 30</option>
                <option>Net 45</option>
                <option>Net 60</option>
                <option>Custom</option>
              </Select>
            </Field>

            <Field label="Invoice Issue Day" hint="Day of month">
              <Select
                value={formState.invoiceDate}
                onChange={e => set("invoiceDate", e.target.value)}
              >
                <option>1st of month</option>
                <option>15th of month</option>
                <option>End of month</option>
                <option>Custom</option>
              </Select>
            </Field>
          </div>

          {/* Milestones (collapsible) */}
          {formState.useMilestoneBilling && (
            <div className="mt-5 pt-5 border-t border-slate-100">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <div className="text-[13.5px] font-semibold text-slate-900">Payment / Project Milestones</div>
                  <div className="text-[12px] text-slate-500 mt-0.5">Cost is optional — leave blank for delivery-only milestones.</div>
                </div>
                <Btn
                  size="sm"
                  variant="secondary"
                  icon={Plus}
                  onClick={() => set("milestones", [...formState.milestones, { name: "", date: "", amount: "" }])}
                >
                  Add milestone
                </Btn>
              </div>
              <div className="rounded-lg border border-slate-200 overflow-hidden">
                <div className="grid grid-cols-12 gap-3 px-3 py-2.5 bg-slate-50 border-b border-slate-200 text-[11px] uppercase tracking-wider font-semibold text-slate-500">
                  <div className="col-span-1">#</div>
                  <div className="col-span-5">Milestone</div>
                  <div className="col-span-3">Target date</div>
                  <div className="col-span-2">Amount (₹)</div>
                  <div className="col-span-1"></div>
                </div>
                {formState.milestones.map((m, i) => (
                  <div
                    key={i}
                    className="grid grid-cols-12 gap-3 px-3 py-2.5 border-b border-slate-100 last:border-b-0 items-center"
                  >
                    <div className="col-span-1 font-mono text-[12px] text-slate-500">M{i + 1}</div>
                    <div className="col-span-5">
                      <input
                        value={m.name}
                        onChange={e => {
                          const next = [...formState.milestones];
                          next[i].name = e.target.value;
                          set("milestones", next);
                        }}
                        placeholder="e.g. Discovery sign-off"
                        className="w-full h-9 px-3 text-[13px] rounded-md border border-slate-200 outline-none focus:border-emerald-500"
                      />
                    </div>
                    <div className="col-span-3">
                      <input
                        type="date"
                        value={m.date}
                        onChange={e => {
                          const next = [...formState.milestones];
                          next[i].date = e.target.value;
                          set("milestones", next);
                        }}
                        className="w-full h-9 px-3 text-[13px] rounded-md border border-slate-200 outline-none focus:border-emerald-500"
                      />
                    </div>
                    <div className="col-span-2">
                      <input
                        value={m.amount}
                        onChange={e => {
                          const next = [...formState.milestones];
                          next[i].amount = e.target.value.replace(/[^\d]/g, "");
                          set("milestones", next);
                        }}
                        placeholder="Optional"
                        className="w-full h-9 px-3 text-[13px] rounded-md border border-slate-200 outline-none focus:border-emerald-500"
                      />
                    </div>
                    <div className="col-span-1 text-right">
                      <button
                        onClick={() => {
                          const next = formState.milestones.filter((_, idx) => idx !== i);
                          set("milestones", next);
                        }}
                        className="w-8 h-8 rounded-md text-slate-400 hover:text-rose-500 hover:bg-rose-50 inline-flex items-center justify-center"
                        title="Remove"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </Card>

        {/* ---------- 4. PROJECT DETAILS ---------- */}
        <ProjectDetailsSection
          formState={formState}
          set={set}
        />
      </div>

      {/* Footer CTA */}
      <div className="sticky bottom-0 -mx-6 mt-8 px-6 py-4 bg-white border-t border-slate-200 flex items-center justify-between max-w-none">
        <div className="flex items-center gap-3 text-[12.5px] text-slate-500">
          {!isValid ? (
            <>
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              Required fields: Client name, email, and contract value
            </>
          ) : (
            <>
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              Ready to convert to project
            </>
          )}
        </div>
        <div className="flex gap-2">
          <Btn variant="secondary">Save draft</Btn>
          <Btn
            variant="accent"
            size="lg"
            iconRight={ArrowRight}
            onClick={onConvert}
            disabled={!isValid}
            className={!isValid ? "opacity-50 cursor-not-allowed" : ""}
          >
            Convert to Project
          </Btn>
        </div>
      </div>
    </div>
  );
}

// ---------- Project Details Section (in Step 1) ----------
function ProjectDetailsSection({ formState, set }) {
  const skillRows = formState.skillAllocations;

  return (
    <Card>
      <SectionHeader
        icon={FolderKanban}
        title="Project Details"
        sub="Project metadata, organizational hierarchy, resourcing, and risk."
      />

      {/* Basics */}
      <div className="grid grid-cols-2 gap-x-5 gap-y-4">
        <Field label="Project Name" required full>
          <Input
            value={formState.projectName}
            onChange={e => set("projectName", e.target.value)}
            placeholder="e.g. Acme Industries — ERP Modernization"
          />
        </Field>

        <Field label="Industry">
          <Select value={formState.industry} onChange={e => set("industry", e.target.value)}>
            <option value="">Select industry</option>
            <option>Manufacturing</option>
            <option>BFSI</option>
            <option>Healthcare</option>
            <option>Retail & E-commerce</option>
            <option>Logistics</option>
            <option>IT/ITES</option>
            <option>Education</option>
            <option>Government</option>
          </Select>
        </Field>

        <Field label="Category">
          <Select value={formState.category} onChange={e => set("category", e.target.value)}>
            <option value="">Select category</option>
            <option>ERP Implementation</option>
            <option>Custom Development</option>
            <option>System Integration</option>
            <option>Cloud Migration</option>
            <option>Data & Analytics</option>
            <option>Managed Services</option>
          </Select>
        </Field>

        <Field label="Project Type">
          <Select value={formState.projectType} onChange={e => set("projectType", e.target.value)}>
            <option>Fixed Price</option>
            <option>Time & Materials</option>
            <option>Milestone-based</option>
            <option>Retainer (BYT)</option>
          </Select>
        </Field>

        <Field label="Suggested Project Model">
          <Select value={formState.projectModel} onChange={e => set("projectModel", e.target.value)}>
            <option>Waterfall</option>
            <option>Agile (Scrum)</option>
            <option>Agile (Kanban)</option>
            <option>Hybrid (Agile + Waterfall)</option>
          </Select>
        </Field>
      </div>

      {/* Warranty */}
      <div className="mt-6 pt-5 border-t border-slate-100">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Shield size={15} className="text-slate-500" />
            <div className="text-[13.5px] font-semibold text-slate-900">Warranty</div>
          </div>
          <Toggle
            checked={formState.warrantyEnabled}
            onChange={v => set("warrantyEnabled", v)}
            label={formState.warrantyEnabled ? "Included" : "Not included"}
          />
        </div>
        {formState.warrantyEnabled && (
          <div className="grid grid-cols-3 gap-5">
            <Field label="Warranty Period">
              <Select value={formState.warrantyPeriod} onChange={e => set("warrantyPeriod", e.target.value)}>
                <option>30 days</option>
                <option>60 days</option>
                <option>90 days</option>
                <option>6 months</option>
                <option>12 months</option>
              </Select>
            </Field>
            <Field label="Warranty Start Date">
              <Input
                type="date"
                value={formState.warrantyStart}
                onChange={e => set("warrantyStart", e.target.value)}
              />
            </Field>
            <Field label="Warranty End Date">
              <Input
                type="date"
                value={formState.warrantyEnd}
                onChange={e => set("warrantyEnd", e.target.value)}
              />
            </Field>
          </div>
        )}
      </div>

      {/* Org hierarchy */}
      <div className="mt-6 pt-5 border-t border-slate-100">
        <div className="flex items-center gap-2 mb-4">
          <Users size={15} className="text-slate-500" />
          <div className="text-[13.5px] font-semibold text-slate-900">Organizational Ownership</div>
        </div>
        <div className="grid grid-cols-2 gap-x-5 gap-y-4">
          <Field label="Division">
            <Select
              value={formState.division}
              onChange={e => {
                set("division", e.target.value);
                set("department", "");
              }}
            >
              <option value="">Select division</option>
              <option>Technology Services</option>
              <option>Managed Services</option>
              <option>Consulting</option>
              <option>Product Engineering</option>
            </Select>
          </Field>
          <Field label="Department">
            <Select
              value={formState.department}
              onChange={e => set("department", e.target.value)}
              disabled={!formState.division}
            >
              <option value="">{formState.division ? "Select department" : "Select division first"}</option>
              {(DEPT_BY_DIVISION[formState.division] || []).map(d => (
                <option key={d}>{d}</option>
              ))}
            </Select>
          </Field>
          <Field label="VP">
            <Select value={formState.vp} onChange={e => set("vp", e.target.value)} disabled={!formState.department}>
              <option value="">{formState.department ? "Select VP" : "Select department first"}</option>
              <option>Priya Menon — VP Data & AI</option>
              <option>Aditya Kulkarni — VP Data & AI</option>
              <option>Manish Saini — VP Web Engineering</option>
            </Select>
          </Field>
          <Field label="Project Manager">
            <Select value={formState.pm} onChange={e => set("pm", e.target.value)} disabled={!formState.vp}>
              <option value="">{formState.vp ? "Select PM" : "Select VP first"}</option>
              <option>Karthik Subramanian (3 active, 65% util)</option>
              <option>Meera Joshi (2 active, 48% util)</option>
              <option>Devansh Rao (5 active, 92% util)</option>
              <option>Fatima Sheikh (1 active, 30% util)</option>
            </Select>
          </Field>
        </div>
      </div>

      {/* Resource Allocation */}
      <div className="mt-6 pt-5 border-t border-slate-100">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Activity size={15} className="text-slate-500" />
            <div>
              <div className="text-[13.5px] font-semibold text-slate-900">Resource Allocation</div>
              <div className="text-[12px] text-slate-500">By skill — track allocation in % or hours per role.</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="inline-flex p-0.5 rounded-md bg-slate-100 border border-slate-200">
              {["Percentage", "Hours"].map(m => (
                <button
                  key={m}
                  onClick={() => set("allocationMode", m)}
                  className={`px-3 h-7 rounded text-[12px] font-medium transition-all ${
                    formState.allocationMode === m ? "bg-white text-slate-900 shadow-sm" : "text-slate-500"
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
            <Btn
              size="sm"
              variant="secondary"
              icon={Plus}
              onClick={() =>
                set("skillAllocations", [...skillRows, { skill: "", value: "", source: "HR Pool" }])
              }
            >
              Add skill
            </Btn>
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 overflow-hidden">
          <div className="grid grid-cols-12 gap-3 px-3 py-2.5 bg-slate-50 border-b border-slate-200 text-[11px] uppercase tracking-wider font-semibold text-slate-500">
            <div className="col-span-4">Skill / Role</div>
            <div className="col-span-3">Allocation ({formState.allocationMode === "Percentage" ? "%" : "hrs"})</div>
            <div className="col-span-4">Source</div>
            <div className="col-span-1"></div>
          </div>
          {skillRows.map((row, i) => (
            <div key={i} className="grid grid-cols-12 gap-3 px-3 py-2.5 border-b border-slate-100 last:border-b-0 items-center">
              <div className="col-span-4">
                <input
                  value={row.skill}
                  onChange={e => {
                    const next = [...skillRows];
                    next[i].skill = e.target.value;
                    set("skillAllocations", next);
                  }}
                  placeholder="e.g. React Developer"
                  className="w-full h-9 px-3 text-[13px] rounded-md border border-slate-200 outline-none focus:border-emerald-500"
                />
              </div>
              <div className="col-span-3 relative">
                <input
                  value={row.value}
                  onChange={e => {
                    const next = [...skillRows];
                    next[i].value = e.target.value.replace(/[^\d]/g, "");
                    set("skillAllocations", next);
                  }}
                  placeholder={formState.allocationMode === "Percentage" ? "60" : "240"}
                  className="w-full h-9 pl-3 pr-8 text-[13px] rounded-md border border-slate-200 outline-none focus:border-emerald-500"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[12px] text-slate-400">
                  {formState.allocationMode === "Percentage" ? "%" : "hrs"}
                </span>
              </div>
              <div className="col-span-4">
                <select
                  value={row.source}
                  onChange={e => {
                    const next = [...skillRows];
                    next[i].source = e.target.value;
                    set("skillAllocations", next);
                  }}
                  className="w-full h-9 pl-3 pr-9 text-[13px] rounded-md border border-slate-200 outline-none focus:border-emerald-500 appearance-none bg-white"
                >
                  <option>HR Pool</option>
                  <option>On Bench</option>
                  <option>Partial Available</option>
                  <option>External / Contractor</option>
                </select>
              </div>
              <div className="col-span-1 text-right">
                <button
                  onClick={() => set("skillAllocations", skillRows.filter((_, idx) => idx !== i))}
                  className="w-8 h-8 rounded-md text-slate-400 hover:text-rose-500 hover:bg-rose-50 inline-flex items-center justify-center"
                  title="Remove"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Suggested resources from HR pool */}
        <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <div className="flex items-center justify-between mb-3">
            <div>
              <div className="text-[13px] font-semibold text-slate-900">Suggested resources</div>
              <div className="text-[12px] text-slate-500 mt-0.5">From HR pool, on bench, or partially available.</div>
            </div>
            <Pill tone="green" size="sm">{Object.values(formState.assignedResources).filter(Boolean).length} assigned</Pill>
          </div>
          <div className="space-y-2">
            {SUGGESTED_RESOURCES.map(r => {
              const assigned = formState.assignedResources[r.name];
              return (
                <div
                  key={r.name}
                  className={`rounded-md bg-white border px-3 py-2.5 flex items-center gap-3 transition-colors ${
                    assigned ? "border-emerald-300 bg-emerald-50/40" : "border-slate-200"
                  }`}
                >
                  <div className="w-8 h-8 rounded-full bg-slate-200 text-slate-700 text-[11.5px] font-semibold flex items-center justify-center shrink-0">
                    {r.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[13px] font-medium text-slate-900 truncate">{r.name}</div>
                    <div className="text-[11.5px] text-slate-500 truncate">
                      {r.role} · {r.skill}
                    </div>
                  </div>
                  <Pill tone={r.statusTone} size="sm">{r.status}</Pill>
                  <Btn
                    size="sm"
                    variant={assigned ? "outline" : "primary"}
                    icon={assigned ? Check : Plus}
                    onClick={() =>
                      set("assignedResources", {
                        ...formState.assignedResources,
                        [r.name]: !assigned,
                      })
                    }
                  >
                    {assigned ? "Assigned" : "Assign"}
                  </Btn>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Risk Register */}
      <div className="mt-6 pt-5 border-t border-slate-100">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <AlertTriangle size={15} className="text-slate-500" />
            <div>
              <div className="text-[13.5px] font-semibold text-slate-900">Risk Register</div>
              <div className="text-[12px] text-slate-500">Track project risks and mitigations.</div>
            </div>
          </div>
          <Btn
            size="sm"
            variant="secondary"
            icon={Plus}
            onClick={() =>
              set("risks", [
                ...formState.risks,
                {
                  id: `R-${String(formState.risks.length + 1).padStart(2, "0")}`,
                  desc: "",
                  prob: "M",
                  impact: "M",
                  mitigation: "",
                  owner: "",
                },
              ])
            }
          >
            Add risk
          </Btn>
        </div>
        <div className="rounded-lg border border-slate-200 overflow-hidden">
          <div className="grid grid-cols-12 gap-3 px-3 py-2.5 bg-slate-50 border-b border-slate-200 text-[11px] uppercase tracking-wider font-semibold text-slate-500">
            <div className="col-span-1">ID</div>
            <div className="col-span-4">Description</div>
            <div className="col-span-1">Prob.</div>
            <div className="col-span-1">Impact</div>
            <div className="col-span-1">Score</div>
            <div className="col-span-3">Mitigation</div>
            <div className="col-span-1">Owner</div>
          </div>
          {formState.risks.map((r, i) => {
            const score = (r.prob === "H" ? 3 : r.prob === "M" ? 2 : 1) * (r.impact === "H" ? 3 : r.impact === "M" ? 2 : 1);
            const tone = score >= 6 ? "red" : score >= 3 ? "amber" : "green";
            return (
              <div key={i} className="grid grid-cols-12 gap-3 px-3 py-2.5 border-b border-slate-100 last:border-b-0 items-center">
                <div className="col-span-1 font-mono text-[12px] text-slate-500">{r.id}</div>
                <div className="col-span-4">
                  <input
                    value={r.desc}
                    onChange={e => {
                      const next = [...formState.risks];
                      next[i].desc = e.target.value;
                      set("risks", next);
                    }}
                    placeholder="Risk description"
                    className="w-full h-9 px-3 text-[13px] rounded-md border border-slate-200 outline-none focus:border-emerald-500"
                  />
                </div>
                <div className="col-span-1">
                  <select
                    value={r.prob}
                    onChange={e => {
                      const next = [...formState.risks];
                      next[i].prob = e.target.value;
                      set("risks", next);
                    }}
                    className="w-full h-9 px-2 text-[13px] rounded-md border border-slate-200 bg-white outline-none"
                  >
                    <option>H</option>
                    <option>M</option>
                    <option>L</option>
                  </select>
                </div>
                <div className="col-span-1">
                  <select
                    value={r.impact}
                    onChange={e => {
                      const next = [...formState.risks];
                      next[i].impact = e.target.value;
                      set("risks", next);
                    }}
                    className="w-full h-9 px-2 text-[13px] rounded-md border border-slate-200 bg-white outline-none"
                  >
                    <option>H</option>
                    <option>M</option>
                    <option>L</option>
                  </select>
                </div>
                <div className="col-span-1">
                  <Pill tone={tone} size="sm">{score}</Pill>
                </div>
                <div className="col-span-3">
                  <input
                    value={r.mitigation}
                    onChange={e => {
                      const next = [...formState.risks];
                      next[i].mitigation = e.target.value;
                      set("risks", next);
                    }}
                    placeholder="Plan"
                    className="w-full h-9 px-3 text-[13px] rounded-md border border-slate-200 outline-none focus:border-emerald-500"
                  />
                </div>
                <div className="col-span-1 flex items-center gap-1">
                  <input
                    value={r.owner}
                    onChange={e => {
                      const next = [...formState.risks];
                      next[i].owner = e.target.value;
                      set("risks", next);
                    }}
                    placeholder="Owner"
                    className="w-full h-9 px-2 text-[13px] rounded-md border border-slate-200 outline-none focus:border-emerald-500"
                  />
                  <button
                    onClick={() => set("risks", formState.risks.filter((_, idx) => idx !== i))}
                    className="text-slate-400 hover:text-rose-500"
                    title="Remove"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            );
          })}
          {formState.risks.length === 0 && (
            <div className="px-4 py-6 text-center text-[13px] text-slate-500">
              No risks added yet. Click <span className="font-medium">Add risk</span> to begin.
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}

const DEPT_BY_DIVISION = {
  "Technology Services": ["Web Engineering", "Data & AI", "Cloud Infra", "QA"],
  "Managed Services": ["L1 Support", "L2 Support", "Site Reliability"],
  Consulting: ["Strategy", "Process Excellence", "Change Management"],
  "Product Engineering": ["Mobile", "Platform", "DevTools"],
};

const SUGGESTED_RESOURCES = [
  { name: "Rohan Sharma", avatar: "RS", role: "Tech Lead", skill: "React/Node", status: "On Bench (12 days)", statusTone: "green" },
  { name: "Anika Iyer", avatar: "AI", role: "Senior Dev", skill: "Java/Spring", status: "Rolling off Aug 15", statusTone: "amber" },
  { name: "Sneha Kapoor", avatar: "SK", role: "Business Analyst", skill: "Functional", status: "On Bench", statusTone: "green" },
  { name: "Vikram Patel", avatar: "VP", role: "QA Lead", skill: "Selenium/API", status: "Partial Available (40%)", statusTone: "amber" },
];

// =====================================================================
// STEP 2 — PROJECT INITIATION (kept clean & minimal, post-conversion)
// =====================================================================

function Step2ProjectInitiation({ formState, onContinue }) {
  return (
    <div>
      <PageHeader
        title="Project Created"
        sub="Review the project shell auto-generated from the contract."
        chip={<Pill tone="green" icon={Check} size="sm">Auto-created</Pill>}
        right={
          <div className="flex gap-2">
            <Btn variant="secondary" icon={FileText}>View source contract</Btn>
            <Btn variant="primary" iconRight={ArrowRight} onClick={onContinue}>
              Continue to Scope
            </Btn>
          </div>
        }
      />

      <div className="grid grid-cols-3 gap-5 mb-6">
        {[
          { label: "Project Code", value: "PRJ-2026-0098", mono: true },
          { label: "Contract Value", value: `₹${formatINR(formState.totalContractValue || 5200000)}` },
          { label: "Duration", value: "14 weeks" },
        ].map(s => (
          <div key={s.label} className="bg-white border border-slate-200 rounded-xl p-5">
            <div className="text-[11.5px] uppercase tracking-wider font-semibold text-slate-500">{s.label}</div>
            <div className={`text-[22px] font-semibold text-slate-900 mt-2 ${s.mono ? "font-mono" : ""}`}>{s.value}</div>
          </div>
        ))}
      </div>

      <Card>
        <SectionHeader
          icon={ClipboardList}
          title="Project Summary"
          sub="Captured during contract setup."
        />
        <div className="grid grid-cols-2 gap-x-8 gap-y-3">
          {[
            ["Project Name", formState.projectName || "—"],
            ["Client", formState.clientName || formState.clientCompany || "—"],
            ["Industry", formState.industry || "—"],
            ["Category", formState.category || "—"],
            ["Project Type", formState.projectType],
            ["Project Model", formState.projectModel],
            ["Division", formState.division || "—"],
            ["Department", formState.department || "—"],
            ["VP", formState.vp || "—"],
            ["Project Manager", formState.pm || "—"],
            ["Start Date", formState.startDate || "—"],
            ["End Date", formState.endDate || "—"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-4 py-1.5 border-b border-slate-50 last:border-b-0">
              <span className="text-[12.5px] text-slate-500 shrink-0">{k}</span>
              <span className="text-[13px] text-slate-900 font-medium text-right truncate">{v}</span>
            </div>
          ))}
        </div>
      </Card>

      <div className="mt-5">
        <Card>
          <SectionHeader
            icon={Users}
            title="Assigned Resources"
            sub={`${Object.values(formState.assignedResources).filter(Boolean).length} resources assigned during contract setup.`}
          />
          <div className="space-y-2">
            {SUGGESTED_RESOURCES.filter(r => formState.assignedResources[r.name]).map(r => (
              <div key={r.name} className="rounded-lg border border-slate-200 px-3 py-2.5 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-slate-200 text-slate-700 text-[11.5px] font-semibold flex items-center justify-center">
                  {r.avatar}
                </div>
                <div className="flex-1">
                  <div className="text-[13px] font-medium text-slate-900">{r.name}</div>
                  <div className="text-[11.5px] text-slate-500">{r.role} · {r.skill}</div>
                </div>
                <Pill tone="green" size="sm" icon={Check}>Confirmed</Pill>
              </div>
            ))}
            {Object.values(formState.assignedResources).filter(Boolean).length === 0 && (
              <div className="text-[13px] text-slate-500 text-center py-6">
                No resources assigned yet. Add them in the previous step.
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}

// =====================================================================
// STEP 3 — SCOPE & BACKLOG (simplified)
// =====================================================================

function Step3ScopeBacklog({ onContinue }) {
  const tabs = ["Work Breakdown", "Milestones", "Risks"];
  const [active, setActive] = useState("Work Breakdown");

  return (
    <div>
      <PageHeader
        title="Scope & Backlog"
        sub="Define the work breakdown, milestones, and key risks."
        right={
          <div className="flex gap-2">
            <Btn variant="secondary">Save draft</Btn>
            <Btn variant="primary" iconRight={ArrowRight} onClick={onContinue}>
              Continue to Planning
            </Btn>
          </div>
        }
      />

      <Card padding="p-0">
        <div className="flex border-b border-slate-200 px-2">
          {tabs.map(t => (
            <button
              key={t}
              onClick={() => setActive(t)}
              className={`relative px-4 py-3.5 text-[13px] font-medium transition-colors ${
                active === t ? "text-slate-900" : "text-slate-500 hover:text-slate-700"
              }`}
            >
              {t}
              {active === t && (
                <span className="absolute bottom-0 left-3 right-3 h-0.5 rounded-t bg-slate-900" />
              )}
            </button>
          ))}
        </div>
        <div className="p-6">
          {active === "Work Breakdown" && <WBSView />}
          {active === "Milestones" && <MilestonesView />}
          {active === "Risks" && <RisksView />}
        </div>
      </Card>
    </div>
  );
}

const WBS_DATA = [
  { id: "1", title: "Discovery & Planning", hrs: 144, owner: "BA" },
  { id: "2", title: "Design", hrs: 176, owner: "Tech Lead" },
  { id: "3", title: "Build", hrs: 520, owner: "Sr Dev" },
  { id: "4", title: "UAT", hrs: 144, owner: "QA Lead" },
  { id: "5", title: "Go-live & Hypercare", hrs: 152, owner: "PM" },
];

function WBSView() {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div className="text-[13px] text-slate-600">5 phases · 1,136 estimated hours</div>
        <Btn variant="secondary" icon={Plus} size="sm">Add phase</Btn>
      </div>
      <div className="rounded-lg border border-slate-200 overflow-hidden">
        <div className="grid grid-cols-12 gap-3 px-4 py-2.5 bg-slate-50 border-b border-slate-200 text-[11px] uppercase tracking-wider font-semibold text-slate-500">
          <div className="col-span-1">#</div>
          <div className="col-span-7">Phase</div>
          <div className="col-span-2">Effort</div>
          <div className="col-span-2">Owner</div>
        </div>
        {WBS_DATA.map((p, i) => (
          <div
            key={p.id}
            className="grid grid-cols-12 gap-3 px-4 py-3 border-b border-slate-100 last:border-b-0 items-center"
          >
            <div className="col-span-1 font-mono text-[12px] text-slate-500">{p.id}</div>
            <div className="col-span-7 text-[13.5px] text-slate-900 font-medium">{p.title}</div>
            <div className="col-span-2 text-[13px] text-slate-700">{p.hrs} hrs</div>
            <div className="col-span-2 text-[13px] text-slate-600">{p.owner}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MilestonesView() {
  const ms = [
    { id: "M1", name: "Discovery sign-off", date: "Jun 5, 2026", pct: "15%" },
    { id: "M2", name: "Design freeze", date: "Jun 26, 2026", pct: "20%" },
    { id: "M3", name: "Build complete", date: "Jul 24, 2026", pct: "30%" },
    { id: "M4", name: "UAT pass", date: "Aug 14, 2026", pct: "20%" },
    { id: "M5", name: "Go-live", date: "Aug 31, 2026", pct: "15%" },
  ];
  return (
    <div className="rounded-lg border border-slate-200 overflow-hidden">
      <div className="grid grid-cols-12 gap-3 px-4 py-2.5 bg-slate-50 border-b border-slate-200 text-[11px] uppercase tracking-wider font-semibold text-slate-500">
        <div className="col-span-1">ID</div>
        <div className="col-span-6">Milestone</div>
        <div className="col-span-3">Target</div>
        <div className="col-span-2">Payment %</div>
      </div>
      {ms.map(m => (
        <div key={m.id} className="grid grid-cols-12 gap-3 px-4 py-3 border-b border-slate-100 last:border-b-0 items-center">
          <div className="col-span-1 font-mono text-[12px] text-slate-500">{m.id}</div>
          <div className="col-span-6 text-[13.5px] text-slate-900 font-medium">{m.name}</div>
          <div className="col-span-3 text-[13px] text-slate-600">{m.date}</div>
          <div className="col-span-2 text-[13px] text-slate-700 font-medium">{m.pct}</div>
        </div>
      ))}
    </div>
  );
}

function RisksView() {
  const r = [
    { id: "R-01", desc: "Client SME availability during UAT", prob: "H", impact: "H", score: 9 },
    { id: "R-02", desc: "Legacy data quality unknowns", prob: "M", impact: "H", score: 6 },
    { id: "R-03", desc: "Tally API rate limits", prob: "M", impact: "M", score: 4 },
    { id: "R-04", desc: "Resource churn (Sr Dev rolling off)", prob: "M", impact: "H", score: 6 },
  ];
  return (
    <div className="rounded-lg border border-slate-200 overflow-hidden">
      <div className="grid grid-cols-12 gap-3 px-4 py-2.5 bg-slate-50 border-b border-slate-200 text-[11px] uppercase tracking-wider font-semibold text-slate-500">
        <div className="col-span-1">ID</div>
        <div className="col-span-7">Risk</div>
        <div className="col-span-1">P</div>
        <div className="col-span-1">I</div>
        <div className="col-span-2">Score</div>
      </div>
      {r.map(x => (
        <div key={x.id} className="grid grid-cols-12 gap-3 px-4 py-3 border-b border-slate-100 last:border-b-0 items-center">
          <div className="col-span-1 font-mono text-[12px] text-slate-500">{x.id}</div>
          <div className="col-span-7 text-[13.5px] text-slate-900">{x.desc}</div>
          <div className="col-span-1 text-[13px] font-medium text-slate-700">{x.prob}</div>
          <div className="col-span-1 text-[13px] font-medium text-slate-700">{x.impact}</div>
          <div className="col-span-2"><Pill tone={x.score >= 7 ? "red" : x.score >= 4 ? "amber" : "green"} size="sm">{x.score}</Pill></div>
        </div>
      ))}
    </div>
  );
}

// =====================================================================
// STEP 4 — PLANNING (simplified)
// =====================================================================

function Step4Planning({ pushToast }) {
  const [methodology, setMethodology] = useState("Scrum");
  return (
    <div className="pb-24">
      <PageHeader
        title="Planning & Estimation"
        sub="Lock in the schedule, sprint plan, and effort estimates."
      />

      <div className="flex items-center gap-3 mb-6">
        <span className="text-[12px] uppercase tracking-wider font-semibold text-slate-500">Methodology:</span>
        <div className="inline-flex p-0.5 rounded-md bg-slate-100 border border-slate-200">
          {["Scrum", "Kanban", "Waterfall"].map(m => (
            <button
              key={m}
              onClick={() => setMethodology(m)}
              className={`px-4 h-8 rounded text-[13px] font-medium transition-all ${
                methodology === m ? "bg-white text-slate-900 shadow-sm" : "text-slate-500"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      {methodology === "Scrum" && <ScrumBoard />}
      {methodology === "Kanban" && <KanbanBoard />}
      {methodology === "Waterfall" && <WaterfallChart />}

      <div className="grid grid-cols-4 gap-3 mt-6">
        {[
          { l: "Total Effort", v: "1,840 hrs", s: "6 resources × 14 weeks" },
          { l: "Buffer (10%)", v: "184 hrs", s: "Built in" },
          { l: "Estimated Cost", v: "₹38,40,000", s: "Loaded cost" },
          { l: "Gross Margin", v: "26%", s: "vs 25% target", tone: "green" },
        ].map(s => (
          <div
            key={s.l}
            className={`rounded-xl border p-4 ${
              s.tone === "green"
                ? "border-emerald-200 bg-emerald-50"
                : "border-slate-200 bg-white"
            }`}
          >
            <div className="text-[11px] uppercase tracking-wider font-semibold text-slate-500">{s.l}</div>
            <div className="text-[20px] font-semibold text-slate-900 mt-1.5">{s.v}</div>
            <div className="text-[11.5px] text-slate-500 mt-0.5">{s.s}</div>
          </div>
        ))}
      </div>

      {/* Sticky bottom action bar */}
      <div className="fixed bottom-0 left-[240px] right-0 z-30 px-6 py-3 bg-white border-t border-slate-200 flex items-center justify-between">
        <div className="flex items-center gap-3 px-3 py-1.5 rounded-md text-[12.5px] bg-slate-50 border border-slate-200">
          <span className="font-mono text-slate-700">PRJ-2026-0098</span>
          <span className="text-slate-300">·</span>
          <span className="text-slate-700">14 weeks</span>
          <span className="text-slate-300">·</span>
          <span className="text-slate-900 font-semibold">₹52L</span>
        </div>
        <div className="flex items-center gap-2">
          <Btn variant="secondary">Save draft</Btn>
          <Btn variant="secondary">Send for approval</Btn>
          <Btn
            variant="accent"
            size="lg"
            iconRight={ArrowRight}
            onClick={() => pushToast("Project initiated — PRJ-2026-0098 is live")}
          >
            Initiate project
          </Btn>
        </div>
      </div>
    </div>
  );
}

function ScrumBoard() {
  const sprints = [
    { name: "Sprint 1", dates: "May 18 – May 31", cap: 40, used: 32, items: ["Stakeholder workshops", "As-is finance flow", "Architecture spike"] },
    { name: "Sprint 2", dates: "Jun 1 – Jun 14", cap: 40, used: 36, items: ["Solution architecture", "Data model v1", "Test strategy"] },
    { name: "Sprint 3", dates: "Jun 15 – Jun 28", cap: 40, used: 38, items: ["Core finance migration", "Tally adaptor", "Razorpay integration"] },
    { name: "Sprint 4", dates: "Jun 29 – Jul 12", cap: 40, used: 30, items: ["WMS adaptor", "UAT environment", "Cutover plan"] },
  ];
  return (
    <div className="grid grid-cols-4 gap-3">
      {sprints.map(s => (
        <div key={s.name} className="bg-slate-50 border border-slate-200 rounded-lg p-3">
          <div className="mb-3">
            <div className="text-[13px] font-semibold text-slate-900">{s.name}</div>
            <div className="text-[11px] text-slate-500 mt-0.5">{s.dates}</div>
            <div className="mt-2">
              <div className="flex items-center justify-between text-[11px] text-slate-600 mb-1">
                <span>Capacity</span>
                <span className="font-semibold">{s.used}/{s.cap} SP</span>
              </div>
              <div className="h-1 rounded-full bg-slate-200 overflow-hidden">
                <div className="h-full bg-emerald-500" style={{ width: `${(s.used / s.cap) * 100}%` }} />
              </div>
            </div>
          </div>
          <div className="space-y-2">
            {s.items.map((it, i) => (
              <div key={i} className="rounded-md bg-white border border-slate-200 p-2.5 text-[12.5px] text-slate-700">
                {it}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function KanbanBoard() {
  const cols = [
    { name: "Backlog", count: 24 },
    { name: "Ready", count: 8 },
    { name: "In Progress", count: 6 },
    { name: "Review", count: 3 },
    { name: "Done", count: 0 },
  ];
  return (
    <div className="grid grid-cols-5 gap-3">
      {cols.map(c => (
        <div key={c.name} className="bg-slate-50 border border-slate-200 rounded-lg p-3 min-h-[200px]">
          <div className="flex items-center justify-between mb-3">
            <div className="text-[13px] font-semibold text-slate-900">{c.name}</div>
            <Pill tone="neutral" size="sm">{c.count}</Pill>
          </div>
        </div>
      ))}
    </div>
  );
}

function WaterfallChart() {
  const phases = [
    { name: "Discovery", start: 0, dur: 2, color: "#3B82F6" },
    { name: "Design", start: 2, dur: 3, color: "#6366F1" },
    { name: "Build", start: 5, dur: 5, color: T.navy },
    { name: "UAT", start: 10, dur: 2, color: "#F59E0B" },
    { name: "Go-live", start: 12, dur: 2, color: T.green },
  ];
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5">
      <div className="flex text-[10.5px] text-slate-400 mb-2 ml-44">
        {Array.from({ length: 14 }).map((_, i) => (
          <div key={i} style={{ flex: 1 }} className="text-center">W{i + 1}</div>
        ))}
      </div>
      <div className="space-y-2">
        {phases.map(p => (
          <div key={p.name} className="flex items-center gap-3">
            <div className="w-44 text-[12.5px] font-medium text-slate-700 truncate">{p.name}</div>
            <div className="flex-1 relative h-7 bg-slate-100 rounded">
              <div
                className="absolute top-0 h-full rounded text-[10.5px] text-white font-medium flex items-center px-2"
                style={{
                  left: `${(p.start / 14) * 100}%`,
                  width: `${(p.dur / 14) * 100}%`,
                  backgroundColor: p.color,
                }}
              >
                {p.dur}w
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// =====================================================================
// ROOT
// =====================================================================

export default function IProfitContractModule() {
  const [step, setStep] = useState(1);
  const [completed, setCompleted] = useState([]);
  const [toast, setToast] = useState(null);
  const [aiOpen, setAiOpen] = useState(false);
  const [appliedFields, setAppliedFields] = useState({});
  const [riskAcked, setRiskAcked] = useState({});
  const [timelineApplied, setTimelineApplied] = useState(false);

  const [formState, setFormState] = useState({
    // Client
    clientName: "",
    clientEmail: "",
    clientPhone: "",
    clientCompany: "",
    clientWebsite: "",
    companyStrength: "",
    companyRevenue: "",
    pocName: "",
    pocEmail: "",
    pocPhone: "",
    // Account
    accountEmail: "",
    accountContactName: "",
    accountContactEmail: "",
    accountContactPhone: "",
    // Billing
    totalContractValue: "",
    startDate: "",
    endDate: "",
    taxType: "GST 18% (Standard)",
    invoiceFrequency: "On milestone",
    paymentTerms: "Net 30",
    invoiceDate: "1st of month",
    gstInclusive: true,
    useMilestoneBilling: true,
    milestones: [
      { name: "Discovery sign-off", date: "", amount: "" },
      { name: "Design freeze", date: "", amount: "" },
      { name: "Go-live", date: "", amount: "" },
    ],
    // Project
    projectName: "",
    industry: "",
    category: "",
    projectType: "Fixed Price",
    projectModel: "Hybrid (Agile + Waterfall)",
    warrantyEnabled: true,
    warrantyPeriod: "90 days",
    warrantyStart: "",
    warrantyEnd: "",
    division: "",
    department: "",
    vp: "",
    pm: "",
    allocationMode: "Percentage",
    skillAllocations: [
      { skill: "Tech Lead — React/Node", value: "60", source: "On Bench" },
      { skill: "Senior Dev — Java/Spring", value: "100", source: "Partial Available" },
      { skill: "QA Lead", value: "40", source: "Partial Available" },
    ],
    assignedResources: {},
    risks: [
      { id: "R-01", desc: "Client SME availability during UAT", prob: "H", impact: "H", mitigation: "Lock UAT calendar in week 1", owner: "PM" },
      { id: "R-02", desc: "Legacy data quality unknowns", prob: "M", impact: "H", mitigation: "Data profiling sprint", owner: "Tech Lead" },
    ],
  });

  const extracted = useMemo(() => [
    { key: "clientName", label: "Client Name", value: "Acme Industries Pvt Ltd", confidence: "High", pct: 94 },
    { key: "clientEmail", label: "Client Email", value: "rajesh.k@acme-industries.in", confidence: "High", pct: 91 },
    { key: "totalContractValue", label: "Contract Value", value: "5200000", display: "₹52,00,000", confidence: "High", pct: 92 },
    { key: "projectType", label: "Billing Model", value: "Fixed Price", confidence: "High", pct: 91 },
    { key: "startDate", label: "Effective Date", value: "2026-05-15", confidence: "High", pct: 95 },
    { key: "endDate", label: "Expiry Date", value: "2026-08-31", confidence: "Medium", pct: 76 },
    { key: "paymentTerms", label: "Payment Terms", value: "Net 45", confidence: "Medium", pct: 78 },
  ], []);

  const pushToast = (m) => {
    setToast(m);
    setTimeout(() => setToast(null), 3200);
  };

  const goToStep = (s) => {
    if (s > step && !completed.includes(step)) {
      setCompleted(c => Array.from(new Set([...c, step])));
    }
    setStep(s);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const applyField = (key, value) => {
    setFormState(s => ({ ...s, [key]: value }));
    setAppliedFields(s => ({ ...s, [key]: true }));
  };

  const handleConvert = () => {
    setCompleted(c => Array.from(new Set([...c, 1])));
    pushToast("Contract converted to project — PRJ-2026-0098 created");
    setStep(2);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const aiSignals = {
    fieldsApplied: Object.keys(appliedFields).length,
    timeline: timelineApplied,
  };

  return (
    <div
      className="min-h-screen flex bg-slate-50"
      style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif', color: T.textP }}
    >
      <style>{`
        @keyframes shimmer { 0% { transform: translateX(-100%); } 100% { transform: translateX(300%); } }
        .animate-shimmer { animation: shimmer 1.4s linear infinite; }
        @keyframes slide-up { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
        .animate-slide-up { animation: slide-up 220ms ease-out; }
        @keyframes fade { from { opacity: 0; } to { opacity: 1; } }
        .animate-fade { animation: fade 200ms ease-out; }
        body { font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; }
        input[type="date"] { color-scheme: light; }
      `}</style>

      <Sidebar />
      <main className="flex-1 min-w-0">
        <Topbar onOpenAI={() => setAiOpen(true)} />
        <Stepper current={step} completed={completed} onSelect={goToStep} />
        <div className="px-6 py-6">
          {step === 1 && (
            <Step1ContractCapture
              formState={formState}
              setFormState={setFormState}
              onConvert={handleConvert}
              openAI={() => setAiOpen(true)}
              aiSignals={aiSignals}
            />
          )}
          {step === 2 && (
            <Step2ProjectInitiation
              formState={formState}
              onContinue={() => goToStep(3)}
            />
          )}
          {step === 3 && <Step3ScopeBacklog onContinue={() => goToStep(4)} />}
          {step === 4 && <Step4Planning pushToast={pushToast} />}
        </div>
      </main>

      <AIDrawer
        open={aiOpen}
        onClose={() => setAiOpen(false)}
        onApplyTimeline={() => {
          setTimelineApplied(true);
          setFormState(s => ({ ...s, endDate: "2026-08-31" }));
          pushToast("14-week timeline applied");
        }}
        onExtract={() => {}}
        extracted={extracted}
        applyField={applyField}
        appliedFields={appliedFields}
        riskAcked={riskAcked}
        setRiskAcked={setRiskAcked}
        timelineApplied={timelineApplied}
      />

      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
    </div>
  );
}
