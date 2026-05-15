import React, { useState } from "react";
import { Card, SectionHeader, Btn, Pill, PageHeader, T, formatINR } from "../shared";
import { TrendingUp, CreditCard, Clock, AlertCircle, Download, Filter } from "lucide-react";

const INVOICES = [
  { id: "INV-2026-0058", project: "PRJ-0098", client: "Acme Industries", amount: 780000, issueDate: "May 5, 2026", dueDate: "May 20, 2026", status: "Pending" },
  { id: "INV-2026-0057", project: "PRJ-0087", client: "GreenLeaf FMCG", amount: 1250000, issueDate: "Apr 30, 2026", dueDate: "May 15, 2026", status: "Overdue" },
  { id: "INV-2026-0056", project: "PRJ-0091", client: "TechNova", amount: 462500, issueDate: "Apr 28, 2026", dueDate: "May 13, 2026", status: "Paid" },
  { id: "INV-2026-0055", project: "PRJ-0074", client: "PrimeCare", amount: 1100000, issueDate: "Apr 15, 2026", dueDate: "Apr 30, 2026", status: "Paid" },
  { id: "INV-2026-0054", project: "PRJ-0058", client: "Starfield", amount: 600000, issueDate: "Apr 10, 2026", dueDate: "Apr 25, 2026", status: "Paid" },
  { id: "INV-2026-0053", project: "PRJ-0069", client: "Nexus Pharma", amount: 550000, issueDate: "Apr 5, 2026", dueDate: "Apr 20, 2026", status: "Paid" },
  { id: "INV-2026-0052", project: "PRJ-0047", client: "Vertex Auto", amount: 300000, issueDate: "Mar 31, 2026", dueDate: "Apr 15, 2026", status: "Paid" },
  { id: "INV-2026-0051", project: "PRJ-0043", client: "Greenfield Edu", amount: 237500, issueDate: "Mar 25, 2026", dueDate: "Apr 9, 2026", status: "Overdue" },
  { id: "INV-2026-0050", project: "PRJ-0051", client: "BlueChip Finance", amount: 950000, issueDate: "Mar 20, 2026", dueDate: "Apr 4, 2026", status: "Pending" },
  { id: "INV-2026-0049", project: "PRJ-0079", client: "UrbanEdge", amount: 218750, issueDate: "Mar 15, 2026", dueDate: "Mar 30, 2026", status: "Paid" },
  { id: "INV-2026-0048", project: "PRJ-0039", client: "Metro Power", amount: 800000, issueDate: "Mar 10, 2026", dueDate: "Mar 25, 2026", status: "Paid" },
  { id: "INV-2026-0047", project: "PRJ-0064", client: "Optima Health", amount: 300000, issueDate: "Mar 5, 2026", dueDate: "Mar 20, 2026", status: "Paid" },
  { id: "INV-2026-0046", project: "PRJ-0074", client: "PrimeCare", amount: 1100000, issueDate: "Feb 28, 2026", dueDate: "Mar 15, 2026", status: "Paid" },
  { id: "INV-2026-0045", project: "PRJ-0091", client: "TechNova", amount: 462500, issueDate: "Feb 25, 2026", dueDate: "Mar 12, 2026", status: "Paid" },
  { id: "INV-2026-0044", project: "PRJ-0058", client: "Starfield", amount: 600000, issueDate: "Feb 20, 2026", dueDate: "Mar 7, 2026", status: "Paid" },
];

const MONTHLY_REVENUE = [
  { month: "Jun", value: 22 },
  { month: "Jul", value: 28 },
  { month: "Aug", value: 19 },
  { month: "Sep", value: 31 },
  { month: "Oct", value: 25 },
  { month: "Nov", value: 35 },
  { month: "Dec", value: 29 },
  { month: "Jan", value: 38 },
  { month: "Feb", value: 32 },
  { month: "Mar", value: 41 },
  { month: "Apr", value: 45 },
  { month: "May", value: 33 },
];

const MAX_REVENUE = Math.max(...MONTHLY_REVENUE.map((m) => m.value));
const STATUS_FILTERS = ["All", "Paid", "Pending", "Overdue", "Draft"];

function statusPillClass(status) {
  if (status === "Paid") return "bg-emerald-50 text-emerald-700 border border-emerald-200";
  if (status === "Pending") return "bg-amber-50 text-amber-700 border border-amber-200";
  if (status === "Overdue") return "bg-red-50 text-red-700 border border-red-200";
  return "bg-slate-100 text-slate-500 border border-slate-200";
}

function barColor(month) {
  if (month === "May") return "bg-emerald-500";
  return "bg-[#0B1F3A]";
}

export default function FinancePage() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered = activeFilter === "All" ? INVOICES : INVOICES.filter((inv) => inv.status === activeFilter);

  return (
    <div className="p-6 space-y-6">
      <PageHeader
        title="Finance"
        sub="Revenue, invoicing and payment tracking"
        right={
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-1.5 text-sm px-3 py-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 transition-all">
              <Download className="w-4 h-4" />
              Export
            </button>
            <Btn variant="primary" size="sm">
              + New Invoice
            </Btn>
          </div>
        }
      />

      {/* KPI cards */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-[#0B1F3A] flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-white" />
            </div>
            <span className="text-xs text-slate-500 font-medium">Revenue (FY)</span>
          </div>
          <p className="text-2xl font-bold text-slate-900">₹3.8 Cr</p>
          <p className="text-xs text-emerald-600 mt-1 font-medium">↑ 18% vs last FY</p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center">
              <CreditCard className="w-4 h-4 text-emerald-600" />
            </div>
            <span className="text-xs text-slate-500 font-medium">Collected YTD</span>
          </div>
          <p className="text-2xl font-bold text-emerald-600">₹2.4 Cr</p>
          <p className="text-xs text-slate-400 mt-1">63.2% of annual target</p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center">
              <Clock className="w-4 h-4 text-amber-500" />
            </div>
            <span className="text-xs text-slate-500 font-medium">Outstanding</span>
          </div>
          <p className="text-2xl font-bold text-amber-500">₹1.1 Cr</p>
          <p className="text-xs text-slate-400 mt-1">Across 3 invoices</p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center">
              <AlertCircle className="w-4 h-4 text-red-500" />
            </div>
            <span className="text-xs text-slate-500 font-medium">Overdue</span>
          </div>
          <p className="text-2xl font-bold text-red-500">₹28.5 L</p>
          <p className="text-xs text-red-400 mt-1">2 invoices past due</p>
        </div>
      </div>

      {/* Revenue chart */}
      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-semibold text-slate-900">Monthly Revenue (₹ Lakhs)</h3>
          <span className="text-xs text-slate-400">Jun 2025 – May 2026</span>
        </div>
        <div className="flex items-end gap-2 h-40">
          {MONTHLY_REVENUE.map((m) => {
            const heightPct = (m.value / MAX_REVENUE) * 100;
            return (
              <div key={m.month} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-xs text-slate-400">{m.value}L</span>
                <div className="w-full flex items-end" style={{ height: "100px" }}>
                  <div
                    className={`w-full rounded-t-md transition-all ${barColor(m.month)}`}
                    style={{ height: `${heightPct}%` }}
                  />
                </div>
                <span className="text-xs text-slate-500">{m.month}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Invoice table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between flex-wrap gap-3">
          <h3 className="font-semibold text-slate-900">Invoices</h3>
          <div className="flex items-center gap-2">
            {STATUS_FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-all border ${
                  activeFilter === f
                    ? "bg-[#0B1F3A] text-white border-[#0B1F3A]"
                    : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Invoice #</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Project</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Client</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Amount</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Issue Date</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Due Date</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Status</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((inv) => (
                <tr key={inv.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-5 py-3 font-mono text-xs text-slate-700 font-medium">{inv.id}</td>
                  <td className="px-4 py-3">
                    <span className="font-mono text-xs text-slate-500 bg-slate-50 px-1.5 py-0.5 rounded border border-slate-200">{inv.project}</span>
                  </td>
                  <td className="px-4 py-3 font-medium text-slate-800">{inv.client}</td>
                  <td className="px-4 py-3 text-right font-semibold text-slate-900">{formatINR(inv.amount)}</td>
                  <td className="px-4 py-3 text-slate-600">{inv.issueDate}</td>
                  <td className="px-4 py-3 text-slate-600">{inv.dueDate}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${statusPillClass(inv.status)}`}>
                      {inv.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <button className="text-xs text-slate-500 hover:text-slate-700 font-medium px-2 py-1 rounded hover:bg-slate-100 transition-all">
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-5 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
          <p className="text-xs text-slate-500">Showing {filtered.length} of {INVOICES.length} invoices</p>
          <p className="text-xs font-semibold text-slate-700">
            Total: {formatINR(filtered.reduce((s, i) => s + i.amount, 0))}
          </p>
        </div>
      </div>
    </div>
  );
}
