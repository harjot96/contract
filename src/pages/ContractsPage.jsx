import React, { useState, useEffect, useMemo } from "react";
import {
  Sparkles, FileUp, FileText, Check, AlertTriangle, X, ArrowRight, Plus, Trash2,
  Building2, Mail, Phone, Globe, Activity, Shield, HelpCircle,
  Users, Wallet, UserCog, FolderKanban,
} from "lucide-react";
import { formatINR, Card, SectionHeader, Field, Input, Select, Btn, Pill, Toggle, Toast, PageHeader } from "../shared";

// ─── AI Drawer ───────────────────────────────────────────────────────────────

const AIDrawer = ({ open, onClose, onApplyTimeline, onExtract, extracted, applyField, appliedFields, riskAcked, setRiskAcked, timelineApplied }) => {
  const [uploadState, setUploadState] = useState("idle");
  const handleUpload = () => {
    if (uploadState !== "idle") return;
    setUploadState("uploading");
    setTimeout(() => { setUploadState("done"); onExtract(); }, 1500);
  };
  return (
    <>
      {open && <div className="fixed inset-0 bg-slate-900/30 z-40 animate-fade" onClick={onClose} />}
      <aside className={`fixed top-0 right-0 h-screen w-[440px] bg-white z-50 border-l border-slate-200 shadow-2xl transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}>
        <div className="h-14 px-5 flex items-center justify-between border-b border-slate-200">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center">
              <Sparkles size={14} className="text-emerald-600" />
            </div>
            <h3 className="text-[14.5px] font-semibold text-slate-900">AI Assist</h3>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-500"><X size={16} /></button>
        </div>
        <div className="overflow-y-auto h-[calc(100vh-3.5rem)] p-5 space-y-5">
          <div>
            <div className="text-[11.5px] uppercase tracking-wider font-semibold text-slate-500 mb-2">Extract from contract document</div>
            {uploadState === "idle" && (
              <button onClick={handleUpload} className="w-full rounded-lg py-8 flex flex-col items-center gap-2 border-2 border-dashed border-slate-200 hover:border-emerald-400 hover:bg-emerald-50/30 transition-colors">
                <FileUp size={22} className="text-slate-400" />
                <span className="text-[13.5px] text-slate-700 font-medium">Drop PDF / DOCX or browse</span>
                <span className="text-[11.5px] text-slate-400">Up to 25 MB</span>
              </button>
            )}
            {uploadState !== "idle" && (
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 flex items-center gap-3">
                <FileText size={18} className="text-slate-500 shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="text-[13px] font-medium text-slate-800 truncate">MSA_Acme_Industries_v3.pdf</div>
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

          {uploadState === "done" && (
            <div>
              <div className="text-[11.5px] uppercase tracking-wider font-semibold text-slate-500 mb-2">Extracted fields ({extracted.length})</div>
              <div className="rounded-lg border border-slate-200 divide-y divide-slate-100">
                {extracted.map(e => (
                  <div key={e.key} className="flex items-center gap-3 px-3 py-2.5">
                    <div className="flex-1 min-w-0">
                      <div className="text-[11.5px] text-slate-500">{e.label}</div>
                      <div className="text-[13px] text-slate-900 font-medium truncate">{e.value}</div>
                    </div>
                    <Pill tone={e.confidence === "High" ? "green" : e.confidence === "Medium" ? "amber" : "red"} size="sm">{e.pct}%</Pill>
                    <button
                      onClick={() => applyField(e.key, e.value)}
                      disabled={appliedFields[e.key]}
                      className={`shrink-0 h-7 px-2.5 rounded-md text-[12px] font-medium transition-colors ${appliedFields[e.key] ? "bg-emerald-50 text-emerald-700 border border-emerald-200 cursor-default" : "bg-slate-900 text-white hover:bg-slate-800"}`}
                    >
                      {appliedFields[e.key] ? "Applied" : "Apply"}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {uploadState === "done" && (
            <div>
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle size={14} className="text-amber-500" />
                <span className="text-[11.5px] uppercase tracking-wider font-semibold text-amber-700">High-risk clauses (3)</span>
              </div>
              <div className="space-y-2">
                {[
                  { id: "r1", title: "Penalty: 2% of monthly fee per day of SLA breach", ref: "Sec 8.3" },
                  { id: "r2", title: "Uptime SLA: 99.95% — stricter than typical 99.5%", ref: "Sec 4.2" },
                  { id: "r3", title: "Termination for convenience with 15-day notice", ref: "Sec 11.1" },
                ].map(r => (
                  <div key={r.id} className={`rounded-lg p-3 border border-amber-200 bg-amber-50/60 transition-opacity ${riskAcked[r.id] ? "opacity-50" : ""}`}>
                    <div className="text-[12.5px] text-amber-900 leading-snug">{r.title}</div>
                    <div className="flex items-center justify-between mt-1.5">
                      <span className="text-[10.5px] text-amber-700 font-mono">{r.ref}</span>
                      <button onClick={() => setRiskAcked(s => ({ ...s, [r.id]: !s[r.id] }))} className="text-[11.5px] font-medium text-amber-800 hover:text-amber-900 underline">
                        {riskAcked[r.id] ? "Reviewed ✓" : "Mark reviewed"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {uploadState === "done" && !timelineApplied && (
            <div className="rounded-lg border border-emerald-200 bg-emerald-50/60 p-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center text-white shrink-0"><Sparkles size={14} /></div>
                <div className="flex-1">
                  <div className="text-[13px] font-semibold text-emerald-900">Suggested: 14-week timeline</div>
                  <p className="text-[12.5px] text-emerald-800 mt-1 leading-relaxed">Based on scope (3 integrations, 2 UAT cycles, data migration), 14 weeks is more realistic than the 10 weeks proposed.</p>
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
              <p className="text-[12px] text-slate-500 mt-1 leading-relaxed">AI will extract fields, flag risk clauses, and suggest an optimal timeline.</p>
            </div>
          )}
        </div>
      </aside>
    </>
  );
};

// ─── Constants ────────────────────────────────────────────────────────────────

const DEPT_BY_DIVISION = {
  "Technology Services": ["Web Engineering", "Data & AI", "Cloud Infra", "QA"],
  "Managed Services": ["L1 Support", "L2 Support", "Site Reliability"],
  "Consulting": ["Strategy", "Process Excellence", "Change Management"],
  "Product Engineering": ["Mobile", "Platform", "DevTools"],
};

const SUGGESTED_RESOURCES = [
  { name: "Rohan Sharma",  avatar: "RS", role: "Tech Lead",          skill: "React/Node",     status: "On Bench (12 days)",          statusTone: "green" },
  { name: "Anika Iyer",   avatar: "AI", role: "Senior Dev",          skill: "Java/Spring",    status: "Rolling off Aug 15",           statusTone: "amber" },
  { name: "Sneha Kapoor", avatar: "SK", role: "Business Analyst",    skill: "Functional",     status: "On Bench",                    statusTone: "green" },
  { name: "Vikram Patel", avatar: "VP", role: "QA Lead",             skill: "Selenium/API",   status: "Partial Available (40%)",     statusTone: "amber" },
];

// ─── Project Details Section ──────────────────────────────────────────────────

function ProjectDetailsSection({ formState, set }) {
  const skillRows = formState.skillAllocations;
  return (
    <Card>
      <SectionHeader icon={FolderKanban} title="Project Details" sub="Project metadata, organizational hierarchy, resourcing, and risk." />

      <div className="grid grid-cols-2 gap-x-5 gap-y-4">
        <Field label="Project Name" required full>
          <Input value={formState.projectName} onChange={e => set("projectName", e.target.value)} placeholder="e.g. Acme Industries — ERP Modernization" />
        </Field>
        <Field label="Industry">
          <Select value={formState.industry} onChange={e => set("industry", e.target.value)}>
            <option value="">Select industry</option>
            {["Manufacturing","BFSI","Healthcare","Retail & E-commerce","Logistics","IT/ITES","Education","Government"].map(o => <option key={o}>{o}</option>)}
          </Select>
        </Field>
        <Field label="Category">
          <Select value={formState.category} onChange={e => set("category", e.target.value)}>
            <option value="">Select category</option>
            {["ERP Implementation","Custom Development","System Integration","Cloud Migration","Data & Analytics","Managed Services"].map(o => <option key={o}>{o}</option>)}
          </Select>
        </Field>
        <Field label="Project Type">
          <Select value={formState.projectType} onChange={e => set("projectType", e.target.value)}>
            {["Fixed Price","Time & Materials","Milestone-based","Retainer (BYT)"].map(o => <option key={o}>{o}</option>)}
          </Select>
        </Field>
        <Field label="Suggested Project Model">
          <Select value={formState.projectModel} onChange={e => set("projectModel", e.target.value)}>
            {["Waterfall","Agile (Scrum)","Agile (Kanban)","Hybrid (Agile + Waterfall)"].map(o => <option key={o}>{o}</option>)}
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
          <Toggle checked={formState.warrantyEnabled} onChange={v => set("warrantyEnabled", v)} label={formState.warrantyEnabled ? "Included" : "Not included"} />
        </div>
        {formState.warrantyEnabled && (
          <div className="grid grid-cols-3 gap-5">
            <Field label="Warranty Period">
              <Select value={formState.warrantyPeriod} onChange={e => set("warrantyPeriod", e.target.value)}>
                {["30 days","60 days","90 days","6 months","12 months"].map(o => <option key={o}>{o}</option>)}
              </Select>
            </Field>
            <Field label="Warranty Start Date"><Input type="date" value={formState.warrantyStart} onChange={e => set("warrantyStart", e.target.value)} /></Field>
            <Field label="Warranty End Date"><Input type="date" value={formState.warrantyEnd} onChange={e => set("warrantyEnd", e.target.value)} /></Field>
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
            <Select value={formState.division} onChange={e => { set("division", e.target.value); set("department", ""); }}>
              <option value="">Select division</option>
              {["Technology Services","Managed Services","Consulting","Product Engineering"].map(o => <option key={o}>{o}</option>)}
            </Select>
          </Field>
          <Field label="Department">
            <Select value={formState.department} onChange={e => set("department", e.target.value)} disabled={!formState.division}>
              <option value="">{formState.division ? "Select department" : "Select division first"}</option>
              {(DEPT_BY_DIVISION[formState.division] || []).map(d => <option key={d}>{d}</option>)}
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
              {["Percentage","Hours"].map(m => (
                <button key={m} onClick={() => set("allocationMode", m)} className={`px-3 h-7 rounded text-[12px] font-medium transition-all ${formState.allocationMode === m ? "bg-white text-slate-900 shadow-sm" : "text-slate-500"}`}>{m}</button>
              ))}
            </div>
            <Btn size="sm" variant="secondary" icon={Plus} onClick={() => set("skillAllocations", [...skillRows, { skill: "", value: "", source: "HR Pool" }])}>Add skill</Btn>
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
                <input value={row.skill} onChange={e => { const n=[...skillRows]; n[i].skill=e.target.value; set("skillAllocations",n); }} placeholder="e.g. React Developer" className="w-full h-9 px-3 text-[13px] rounded-md border border-slate-200 outline-none focus:border-emerald-500" />
              </div>
              <div className="col-span-3 relative">
                <input value={row.value} onChange={e => { const n=[...skillRows]; n[i].value=e.target.value.replace(/[^\d]/g,""); set("skillAllocations",n); }} placeholder={formState.allocationMode==="Percentage"?"60":"240"} className="w-full h-9 pl-3 pr-8 text-[13px] rounded-md border border-slate-200 outline-none focus:border-emerald-500" />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[12px] text-slate-400">{formState.allocationMode==="Percentage"?"%":"hrs"}</span>
              </div>
              <div className="col-span-4">
                <select value={row.source} onChange={e => { const n=[...skillRows]; n[i].source=e.target.value; set("skillAllocations",n); }} className="w-full h-9 pl-3 pr-9 text-[13px] rounded-md border border-slate-200 outline-none appearance-none bg-white">
                  {["HR Pool","On Bench","Partial Available","External / Contractor"].map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div className="col-span-1 text-right">
                <button onClick={() => set("skillAllocations", skillRows.filter((_,idx)=>idx!==i))} className="w-8 h-8 rounded-md text-slate-400 hover:text-rose-500 hover:bg-rose-50 inline-flex items-center justify-center"><Trash2 size={14}/></button>
              </div>
            </div>
          ))}
        </div>

        {/* Suggested resources */}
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
                <div key={r.name} className={`rounded-md bg-white border px-3 py-2.5 flex items-center gap-3 transition-colors ${assigned ? "border-emerald-300 bg-emerald-50/40" : "border-slate-200"}`}>
                  <div className="w-8 h-8 rounded-full bg-slate-200 text-slate-700 text-[11.5px] font-semibold flex items-center justify-center shrink-0">{r.avatar}</div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[13px] font-medium text-slate-900 truncate">{r.name}</div>
                    <div className="text-[11.5px] text-slate-500 truncate">{r.role} · {r.skill}</div>
                  </div>
                  <Pill tone={r.statusTone} size="sm">{r.status}</Pill>
                  <Btn size="sm" variant={assigned ? "outline" : "primary"} icon={assigned ? Check : Plus} onClick={() => set("assignedResources", { ...formState.assignedResources, [r.name]: !assigned })}>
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
          <Btn size="sm" variant="secondary" icon={Plus} onClick={() => set("risks", [...formState.risks, { id: `R-${String(formState.risks.length+1).padStart(2,"0")}`, desc:"", prob:"M", impact:"M", mitigation:"", owner:"" }])}>Add risk</Btn>
        </div>
        <div className="rounded-lg border border-slate-200 overflow-hidden">
          <div className="grid grid-cols-12 gap-3 px-3 py-2.5 bg-slate-50 border-b border-slate-200 text-[11px] uppercase tracking-wider font-semibold text-slate-500">
            <div className="col-span-1">ID</div><div className="col-span-4">Description</div>
            <div className="col-span-1">Prob.</div><div className="col-span-1">Impact</div>
            <div className="col-span-1">Score</div><div className="col-span-3">Mitigation</div>
            <div className="col-span-1">Owner</div>
          </div>
          {formState.risks.map((r, i) => {
            const score = (r.prob==="H"?3:r.prob==="M"?2:1)*(r.impact==="H"?3:r.impact==="M"?2:1);
            const tone = score>=6?"red":score>=3?"amber":"green";
            return (
              <div key={i} className="grid grid-cols-12 gap-3 px-3 py-2.5 border-b border-slate-100 last:border-b-0 items-center">
                <div className="col-span-1 font-mono text-[12px] text-slate-500">{r.id}</div>
                <div className="col-span-4"><input value={r.desc} onChange={e => { const n=[...formState.risks]; n[i].desc=e.target.value; set("risks",n); }} placeholder="Risk description" className="w-full h-9 px-3 text-[13px] rounded-md border border-slate-200 outline-none focus:border-emerald-500" /></div>
                <div className="col-span-1"><select value={r.prob} onChange={e => { const n=[...formState.risks]; n[i].prob=e.target.value; set("risks",n); }} className="w-full h-9 px-2 text-[13px] rounded-md border border-slate-200 bg-white outline-none">{["H","M","L"].map(v => <option key={v}>{v}</option>)}</select></div>
                <div className="col-span-1"><select value={r.impact} onChange={e => { const n=[...formState.risks]; n[i].impact=e.target.value; set("risks",n); }} className="w-full h-9 px-2 text-[13px] rounded-md border border-slate-200 bg-white outline-none">{["H","M","L"].map(v => <option key={v}>{v}</option>)}</select></div>
                <div className="col-span-1"><Pill tone={tone} size="sm">{score}</Pill></div>
                <div className="col-span-3"><input value={r.mitigation} onChange={e => { const n=[...formState.risks]; n[i].mitigation=e.target.value; set("risks",n); }} placeholder="Plan" className="w-full h-9 px-3 text-[13px] rounded-md border border-slate-200 outline-none focus:border-emerald-500" /></div>
                <div className="col-span-1 flex items-center gap-1">
                  <input value={r.owner} onChange={e => { const n=[...formState.risks]; n[i].owner=e.target.value; set("risks",n); }} placeholder="Owner" className="w-full h-9 px-2 text-[13px] rounded-md border border-slate-200 outline-none focus:border-emerald-500" />
                  <button onClick={() => set("risks", formState.risks.filter((_,idx)=>idx!==i))} className="text-slate-400 hover:text-rose-500"><Trash2 size={13}/></button>
                </div>
              </div>
            );
          })}
          {formState.risks.length === 0 && (
            <div className="px-4 py-6 text-center text-[13px] text-slate-500">No risks added yet. Click <span className="font-medium">Add risk</span> to begin.</div>
          )}
        </div>
      </div>
    </Card>
  );
}

// ─── Main Export ──────────────────────────────────────────────────────────────

export default function ContractsPage({ aiOpen, setAiOpen }) {
  const [toast, setToast] = useState(null);
  const [appliedFields, setAppliedFields] = useState({});
  const [riskAcked, setRiskAcked] = useState({});
  const [timelineApplied, setTimelineApplied] = useState(false);
  const [flashField, setFlashField] = useState(null);

  useEffect(() => {
    if (!flashField) return;
    const t = setTimeout(() => setFlashField(null), 900);
    return () => clearTimeout(t);
  }, [flashField]);

  const [formState, setFormState] = useState({
    clientName: "", clientEmail: "", clientPhone: "", clientCompany: "", clientWebsite: "",
    companyStrength: "", companyRevenue: "", pocName: "", pocEmail: "", pocPhone: "",
    accountEmail: "", accountContactName: "", accountContactEmail: "", accountContactPhone: "",
    totalContractValue: "", startDate: "", endDate: "",
    taxType: "GST 18% (Standard)", invoiceFrequency: "On milestone",
    paymentTerms: "Net 30", invoiceDate: "1st of month",
    gstInclusive: true, useMilestoneBilling: true,
    milestones: [
      { name: "Discovery sign-off", date: "", amount: "" },
      { name: "Design freeze",      date: "", amount: "" },
      { name: "Go-live",            date: "", amount: "" },
    ],
    projectName: "", industry: "", category: "",
    projectType: "Fixed Price", projectModel: "Hybrid (Agile + Waterfall)",
    warrantyEnabled: true, warrantyPeriod: "90 days", warrantyStart: "", warrantyEnd: "",
    division: "", department: "", vp: "", pm: "",
    allocationMode: "Percentage",
    skillAllocations: [
      { skill: "Tech Lead — React/Node",   value: "60",  source: "On Bench" },
      { skill: "Senior Dev — Java/Spring", value: "100", source: "Partial Available" },
      { skill: "QA Lead",                  value: "40",  source: "Partial Available" },
    ],
    assignedResources: {},
    risks: [
      { id: "R-01", desc: "Client SME availability during UAT",   prob: "H", impact: "H", mitigation: "Lock UAT calendar in week 1", owner: "PM" },
      { id: "R-02", desc: "Legacy data quality unknowns",          prob: "M", impact: "H", mitigation: "Data profiling sprint",        owner: "Tech Lead" },
    ],
  });

  const extracted = useMemo(() => [
    { key: "clientName",         label: "Client Name",     value: "Acme Industries Pvt Ltd",        confidence: "High",   pct: 94 },
    { key: "clientEmail",        label: "Client Email",    value: "rajesh.k@acme-industries.in",    confidence: "High",   pct: 91 },
    { key: "totalContractValue", label: "Contract Value",  value: "5200000",                         confidence: "High",   pct: 92 },
    { key: "projectType",        label: "Billing Model",   value: "Fixed Price",                     confidence: "High",   pct: 91 },
    { key: "startDate",          label: "Effective Date",  value: "2026-05-15",                      confidence: "High",   pct: 95 },
    { key: "endDate",            label: "Expiry Date",     value: "2026-08-31",                      confidence: "Medium", pct: 76 },
    { key: "paymentTerms",       label: "Payment Terms",   value: "Net 45",                          confidence: "Medium", pct: 78 },
  ], []);

  const set = (k, v) => setFormState(s => ({ ...s, [k]: v }));
  const fieldClass = k => flashField === k ? "ring-2 ring-emerald-400 border-emerald-400 bg-emerald-50" : "";
  const pushToast = m => { setToast(m); setTimeout(() => setToast(null), 3200); };
  const applyField = (key, value) => {
    setFormState(s => ({ ...s, [key]: value }));
    setAppliedFields(s => ({ ...s, [key]: true }));
    setFlashField(key);
  };

  const isValid = formState.clientName && formState.clientEmail && formState.totalContractValue;
  const aiSignals = { fieldsApplied: Object.keys(appliedFields).length, timeline: timelineApplied };

  return (
    <div>
      <PageHeader
        title="New Contract"
        sub="Capture client, account, billing, and project details to convert into a live project."
        chip={<Pill tone="neutral" icon={FileText} size="sm">CTR-2026-0142</Pill>}
        right={
          <div className="flex gap-2">
            <Btn variant="secondary" icon={Sparkles} onClick={() => setAiOpen(true)}>AI Assist</Btn>
            <Btn variant="secondary">Save draft</Btn>
          </div>
        }
      />

      {(aiSignals.timeline || aiSignals.fieldsApplied > 0) && (
        <div className="mb-6 rounded-lg border border-emerald-200 bg-emerald-50/60 px-4 py-2.5 flex items-center gap-3">
          <Sparkles size={14} className="text-emerald-600" />
          <span className="text-[12.5px] text-emerald-800">
            AI applied{" "}
            {aiSignals.fieldsApplied > 0 && <strong>{aiSignals.fieldsApplied} field{aiSignals.fieldsApplied !== 1 ? "s" : ""}</strong>}
            {aiSignals.fieldsApplied > 0 && aiSignals.timeline && " and "}
            {aiSignals.timeline && <strong>14-week timeline</strong>}.
          </span>
          <button onClick={() => setAiOpen(true)} className="text-[12px] text-emerald-700 font-medium hover:underline ml-auto">View details</button>
        </div>
      )}

      <div className="space-y-5 max-w-5xl">
        {/* 1. CLIENT INFORMATION */}
        <Card>
          <SectionHeader icon={Building2} title="Client Information" sub="Company, primary point of contact, and basic profile." />
          <div className="grid grid-cols-2 gap-x-5 gap-y-4">
            <Field label="Client Name" required>
              <Input value={formState.clientName} onChange={e => set("clientName",e.target.value)} className={fieldClass("clientName")} placeholder="e.g. Acme Industries Pvt Ltd" />
            </Field>
            <Field label="Client Email ID" required>
              <Input icon={Mail} type="email" value={formState.clientEmail} onChange={e => set("clientEmail",e.target.value)} className={fieldClass("clientEmail")} placeholder="contact@company.in" />
            </Field>
            <Field label="Client Contact Number">
              <Input icon={Phone} value={formState.clientPhone} onChange={e => set("clientPhone",e.target.value)} placeholder="+91 98XXX XXXXX" />
            </Field>
            <Field label="Client Company">
              <Input icon={Building2} value={formState.clientCompany} onChange={e => set("clientCompany",e.target.value)} placeholder="Registered company name" />
            </Field>
            <Field label="Client Website">
              <Input icon={Globe} value={formState.clientWebsite} onChange={e => set("clientWebsite",e.target.value)} placeholder="https://company.in" />
            </Field>
            <Field label="Company Strength" hint="Total employees">
              <Select value={formState.companyStrength} onChange={e => set("companyStrength",e.target.value)}>
                <option value="">Select range</option>
                {["1 – 50","51 – 200","201 – 500","501 – 1,000","1,000+"].map(o => <option key={o}>{o}</option>)}
              </Select>
            </Field>
            <Field label="Company Revenue (Annual)" hint="₹ INR">
              <Select value={formState.companyRevenue} onChange={e => set("companyRevenue",e.target.value)}>
                <option value="">Select range</option>
                {["Under ₹10 Cr","₹10 – 50 Cr","₹50 – 250 Cr","₹250 – 1,000 Cr","₹1,000 Cr+"].map(o => <option key={o}>{o}</option>)}
              </Select>
            </Field>
            <div className="col-span-2 mt-1 pt-4 border-t border-slate-100">
              <div className="text-[12px] uppercase tracking-wider font-semibold text-slate-500 mb-3">Point of Contact</div>
              <div className="grid grid-cols-3 gap-x-5 gap-y-4">
                <Field label="POC Name"><Input value={formState.pocName} onChange={e => set("pocName",e.target.value)} placeholder="Full name" /></Field>
                <Field label="POC Email ID"><Input icon={Mail} type="email" value={formState.pocEmail} onChange={e => set("pocEmail",e.target.value)} placeholder="poc@company.in" /></Field>
                <Field label="POC Contact Number"><Input icon={Phone} value={formState.pocPhone} onChange={e => set("pocPhone",e.target.value)} placeholder="+91 98XXX XXXXX" /></Field>
              </div>
            </div>
          </div>
        </Card>

        {/* 2. ACCOUNT DETAILS */}
        <Card>
          <SectionHeader icon={UserCog} title="Account Details" sub="Account-level email and contact for billing & support communication." />
          <div className="grid grid-cols-2 gap-x-5 gap-y-4">
            <Field label="Client Account Email ID" hint="For invoices & account notices" full>
              <Input icon={Mail} type="email" value={formState.accountEmail} onChange={e => set("accountEmail",e.target.value)} placeholder="accounts@company.in" />
            </Field>
            <Field label="Contact Person Name"><Input value={formState.accountContactName} onChange={e => set("accountContactName",e.target.value)} placeholder="Account contact" /></Field>
            <Field label="Contact Person Email"><Input icon={Mail} type="email" value={formState.accountContactEmail} onChange={e => set("accountContactEmail",e.target.value)} placeholder="finance@company.in" /></Field>
            <Field label="Contact Number" full><Input icon={Phone} value={formState.accountContactPhone} onChange={e => set("accountContactPhone",e.target.value)} placeholder="+91 98XXX XXXXX" /></Field>
          </div>
        </Card>

        {/* 3. BILLING DETAILS */}
        <Card>
          <SectionHeader
            icon={Wallet} title="Billing Details" sub="Contract value, schedule, and payment terms."
            right={
              <div className="flex items-center gap-2 text-[12.5px] text-slate-500">
                <Toggle checked={formState.useMilestoneBilling} onChange={v => set("useMilestoneBilling",v)} />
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
                  onChange={e => set("totalContractValue", e.target.value.replace(/[^\d]/g,""))}
                  placeholder="52,00,000"
                  className={`w-full h-12 pl-9 pr-3 text-[20px] font-semibold rounded-lg border border-slate-200 bg-white text-slate-900 outline-none transition-all focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 ${fieldClass("totalContractValue")}`}
                />
              </div>
              <div className="flex items-center gap-3 mt-2">
                <Toggle checked={formState.gstInclusive} onChange={v => set("gstInclusive",v)} label={formState.gstInclusive ? "Inclusive of 18% GST" : "Exclusive of GST"} />
              </div>
            </Field>
            <Field label="Start Date" required><Input type="date" value={formState.startDate} onChange={e => set("startDate",e.target.value)} /></Field>
            <Field label="End Date" required><Input type="date" value={formState.endDate} onChange={e => set("endDate",e.target.value)} className={fieldClass("endDate")} /></Field>
            <Field label="Tax Applicable" hint="GST / TDS">
              <Select value={formState.taxType} onChange={e => set("taxType",e.target.value)}>
                {["GST 18% (Standard)","GST 12% (Reduced)","GST 5% (Essential)","TDS 194J — 10% (Professional fees)","Zero-rated (Export)"].map(o => <option key={o}>{o}</option>)}
              </Select>
            </Field>
            <Field label="Invoice Frequency">
              <Select value={formState.invoiceFrequency} onChange={e => set("invoiceFrequency",e.target.value)}>
                {["Monthly","On milestone","Quarterly","One-time"].map(o => <option key={o}>{o}</option>)}
              </Select>
            </Field>
            <Field label="Payment Terms">
              <Select value={formState.paymentTerms} onChange={e => set("paymentTerms",e.target.value)}>
                {["Net 15","Net 30","Net 45","Net 60","Custom"].map(o => <option key={o}>{o}</option>)}
              </Select>
            </Field>
            <Field label="Invoice Issue Day" hint="Day of month">
              <Select value={formState.invoiceDate} onChange={e => set("invoiceDate",e.target.value)}>
                {["1st of month","15th of month","End of month","Custom"].map(o => <option key={o}>{o}</option>)}
              </Select>
            </Field>
          </div>

          {formState.useMilestoneBilling && (
            <div className="mt-5 pt-5 border-t border-slate-100">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <div className="text-[13.5px] font-semibold text-slate-900">Payment / Project Milestones</div>
                  <div className="text-[12px] text-slate-500 mt-0.5">Cost is optional — leave blank for delivery-only milestones.</div>
                </div>
                <Btn size="sm" variant="secondary" icon={Plus} onClick={() => set("milestones",[...formState.milestones,{name:"",date:"",amount:""}])}>Add milestone</Btn>
              </div>
              <div className="rounded-lg border border-slate-200 overflow-hidden">
                <div className="grid grid-cols-12 gap-3 px-3 py-2.5 bg-slate-50 border-b border-slate-200 text-[11px] uppercase tracking-wider font-semibold text-slate-500">
                  <div className="col-span-1">#</div><div className="col-span-5">Milestone</div>
                  <div className="col-span-3">Target date</div><div className="col-span-2">Amount (₹)</div><div className="col-span-1"></div>
                </div>
                {formState.milestones.map((m,i) => (
                  <div key={i} className="grid grid-cols-12 gap-3 px-3 py-2.5 border-b border-slate-100 last:border-b-0 items-center">
                    <div className="col-span-1 font-mono text-[12px] text-slate-500">M{i+1}</div>
                    <div className="col-span-5"><input value={m.name} onChange={e => { const n=[...formState.milestones]; n[i].name=e.target.value; set("milestones",n); }} placeholder="e.g. Discovery sign-off" className="w-full h-9 px-3 text-[13px] rounded-md border border-slate-200 outline-none focus:border-emerald-500" /></div>
                    <div className="col-span-3"><input type="date" value={m.date} onChange={e => { const n=[...formState.milestones]; n[i].date=e.target.value; set("milestones",n); }} className="w-full h-9 px-3 text-[13px] rounded-md border border-slate-200 outline-none focus:border-emerald-500" /></div>
                    <div className="col-span-2"><input value={m.amount} onChange={e => { const n=[...formState.milestones]; n[i].amount=e.target.value.replace(/[^\d]/g,""); set("milestones",n); }} placeholder="Optional" className="w-full h-9 px-3 text-[13px] rounded-md border border-slate-200 outline-none focus:border-emerald-500" /></div>
                    <div className="col-span-1 text-right"><button onClick={() => set("milestones",formState.milestones.filter((_,idx)=>idx!==i))} className="w-8 h-8 rounded-md text-slate-400 hover:text-rose-500 hover:bg-rose-50 inline-flex items-center justify-center"><Trash2 size={14}/></button></div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </Card>

        {/* 4. PROJECT DETAILS */}
        <ProjectDetailsSection formState={formState} set={set} />
      </div>

      {/* Footer */}
      <div className="sticky bottom-0 -mx-6 mt-8 px-6 py-4 bg-white border-t border-slate-200 flex items-center justify-between">
        <div className="flex items-center gap-3 text-[12.5px] text-slate-500">
          {!isValid
            ? <><span className="w-2 h-2 rounded-full bg-amber-400" />Required fields: Client name, email, and contract value</>
            : <><span className="w-2 h-2 rounded-full bg-emerald-500" />Ready to convert to project</>
          }
        </div>
        <div className="flex gap-2">
          <Btn variant="secondary">Save draft</Btn>
          <Btn variant="accent" size="lg" iconRight={ArrowRight}
            onClick={() => pushToast("Contract converted to project — PRJ-2026-0098 created")}
            disabled={!isValid} className={!isValid ? "opacity-50 cursor-not-allowed" : ""}
          >
            Convert to Project
          </Btn>
        </div>
      </div>

      <AIDrawer
        open={aiOpen} onClose={() => setAiOpen(false)}
        onApplyTimeline={() => {
          setTimelineApplied(true);
          setFormState(s => ({ ...s, endDate: "2026-08-31" }));
          pushToast("14-week timeline applied");
        }}
        onExtract={() => {}} extracted={extracted}
        applyField={applyField} appliedFields={appliedFields}
        riskAcked={riskAcked} setRiskAcked={setRiskAcked}
        timelineApplied={timelineApplied}
      />

      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
    </div>
  );
}
