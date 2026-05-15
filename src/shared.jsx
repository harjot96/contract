import React from "react";
import { ChevronDown, Check, X } from "lucide-react";

export const T = {
  navy: "#0B1F3A", navyMid: "#13294B", navyLight: "#1E3A5F",
  green: "#10B981", greenDeep: "#059669", amber: "#F59E0B", red: "#EF4444",
  surface: "#F8FAFC", border: "#E2E8F0", borderSoft: "#EEF2F6",
  textP: "#0F172A", textS: "#475569", textM: "#94A3B8",
};

export const formatINR = (n) => {
  if (n === null || n === undefined || n === "") return "";
  const num = typeof n === "string" ? parseInt(n.replace(/[^0-9]/g, ""), 10) : n;
  if (isNaN(num)) return "";
  const s = num.toString();
  if (s.length <= 3) return s;
  const last3 = s.slice(-3);
  const rest = s.slice(0, -3);
  return `${rest.replace(/\B(?=(\d{2})+(?!\d))/g, ",")},${last3}`;
};

export const Card = ({ children, className = "", padding = "p-6" }) => (
  <section className={`bg-white rounded-xl border border-slate-200 ${padding} ${className}`}>{children}</section>
);

export const SectionHeader = ({ icon: Icon, title, sub, right }) => (
  <header className="flex items-start justify-between mb-5 gap-4">
    <div className="flex items-start gap-3">
      {Icon && (
        <div className="w-9 h-9 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center shrink-0">
          <Icon size={17} className="text-slate-600" strokeWidth={1.75} />
        </div>
      )}
      <div>
        <h3 className="text-[16px] font-semibold text-slate-900 leading-tight">{title}</h3>
        {sub && <p className="text-[13px] text-slate-500 mt-1">{sub}</p>}
      </div>
    </div>
    {right}
  </header>
);

export const Field = ({ label, hint, required, children, full }) => (
  <div className={full ? "col-span-2" : ""}>
    <div className="flex items-center justify-between mb-1.5">
      <label className="text-[13px] font-medium text-slate-700">
        {label}{required && <span className="text-rose-500 ml-0.5">*</span>}
      </label>
      {hint && <span className="text-[11.5px] text-slate-400">{hint}</span>}
    </div>
    {children}
  </div>
);

export const Input = React.forwardRef(({ icon: Icon, className = "", ...props }, ref) => (
  <div className="relative">
    {Icon && <Icon size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" strokeWidth={1.75} />}
    <input
      ref={ref} {...props}
      className={`w-full h-10 ${Icon ? "pl-9" : "pl-3"} pr-3 text-[13.5px] rounded-lg border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 outline-none transition-all focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 ${className}`}
    />
  </div>
));
Input.displayName = "Input";

export const Textarea = ({ className = "", ...props }) => (
  <textarea {...props} className={`w-full px-3 py-2.5 text-[13.5px] rounded-lg border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 outline-none transition-all leading-relaxed focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 ${className}`} />
);

export const Select = ({ className = "", children, ...props }) => (
  <div className="relative">
    <select {...props} className={`w-full h-10 pl-3 pr-9 text-[13.5px] rounded-lg border border-slate-200 bg-white text-slate-900 outline-none appearance-none transition-all focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 ${className}`}>
      {children}
    </select>
    <ChevronDown size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
  </div>
);

export const Btn = ({ variant = "primary", size = "md", icon: Icon, iconRight: IconRight, children, className = "", ...props }) => {
  const sizes = { sm: "h-8 px-3 text-[12.5px] gap-1.5", md: "h-10 px-4 text-[13.5px] gap-2", lg: "h-11 px-5 text-[14px] gap-2" };
  const variants = {
    primary:   "bg-slate-900 text-white hover:bg-slate-800 shadow-sm",
    accent:    "bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm",
    secondary: "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 hover:border-slate-300",
    ghost:     "text-slate-600 hover:bg-slate-100",
    outline:   "bg-white text-emerald-700 border border-emerald-200 hover:bg-emerald-50",
    danger:    "bg-white text-rose-600 border border-rose-200 hover:bg-rose-50",
  };
  return (
    <button {...props} className={`inline-flex items-center justify-center rounded-lg font-medium transition-all whitespace-nowrap ${sizes[size]} ${variants[variant]} ${className}`}>
      {Icon && <Icon size={size === "sm" ? 14 : 16} strokeWidth={2} />}
      {children}
      {IconRight && <IconRight size={size === "sm" ? 14 : 16} strokeWidth={2} />}
    </button>
  );
};

export const Pill = ({ children, tone = "neutral", icon: Icon, size = "md" }) => {
  const styles = {
    neutral: "bg-slate-100 text-slate-700 border border-slate-200",
    green:   "bg-emerald-50 text-emerald-700 border border-emerald-200",
    amber:   "bg-amber-50 text-amber-800 border border-amber-200",
    red:     "bg-rose-50 text-rose-700 border border-rose-200",
    blue:    "bg-blue-50 text-blue-700 border border-blue-200",
    navy:    "bg-slate-900 text-white border border-slate-900",
    purple:  "bg-purple-50 text-purple-700 border border-purple-200",
  };
  const sz = size === "sm" ? "px-1.5 py-0.5 text-[10.5px]" : "px-2 py-0.5 text-[11.5px]";
  return (
    <span className={`inline-flex items-center gap-1 rounded-full font-medium ${sz} ${styles[tone]}`}>
      {Icon && <Icon size={size === "sm" ? 10 : 11} strokeWidth={2.2} />}
      {children}
    </span>
  );
};

export const Toggle = ({ checked, onChange, label }) => (
  <button type="button" onClick={() => onChange(!checked)} className="flex items-center gap-2.5">
    <span className={`relative w-9 h-5 rounded-full transition-colors ${checked ? "bg-emerald-500" : "bg-slate-300"}`}>
      <span className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${checked ? "translate-x-4" : ""}`} />
    </span>
    {label && <span className="text-[13px] text-slate-700">{label}</span>}
  </button>
);

export const Toast = ({ message, onClose, tone = "success" }) => (
  <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-white rounded-xl px-4 py-3 border border-slate-200 shadow-lg animate-slide-up" style={{ boxShadow: "0 12px 32px rgba(15,23,42,.12)" }}>
    <span className={`w-7 h-7 rounded-full flex items-center justify-center text-white ${tone === "success" ? "bg-emerald-500" : "bg-slate-900"}`}>
      <Check size={15} strokeWidth={2.5} />
    </span>
    <span className="text-[13.5px] text-slate-800 font-medium">{message}</span>
    <button onClick={onClose} className="text-slate-400 hover:text-slate-600 ml-1"><X size={15} /></button>
  </div>
);

export const PageHeader = ({ title, sub, chip, right }) => (
  <div className="flex items-end justify-between gap-4 mb-6">
    <div>
      <div className="flex items-center gap-3">
        <h1 className="text-[26px] font-semibold tracking-[-0.01em] text-slate-900 leading-tight">{title}</h1>
        {chip}
      </div>
      {sub && <p className="text-[14px] text-slate-500 mt-1.5">{sub}</p>}
    </div>
    {right}
  </div>
);
