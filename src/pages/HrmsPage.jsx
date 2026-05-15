import React, { useState } from "react";
import { Card, SectionHeader, Btn, Pill, PageHeader, Toggle, T, formatINR } from "../shared";
import { Users, CalendarCheck, LayoutGrid, Check, X, UserPlus } from "lucide-react";

const EMPLOYEES = [
  { id: "EMP-001", name: "Karthik Subramanian", designation: "Project Manager", dept: "Technology Services", email: "karthik.s@iprofit.in", joining: "Jan 12, 2022", status: "Active" },
  { id: "EMP-002", name: "Meera Joshi", designation: "Project Manager", dept: "Technology Services", email: "meera.j@iprofit.in", joining: "Mar 5, 2021", status: "Active" },
  { id: "EMP-003", name: "Devansh Rao", designation: "Senior PM", dept: "Managed Services", email: "devansh.r@iprofit.in", joining: "Aug 20, 2020", status: "Active" },
  { id: "EMP-004", name: "Fatima Sheikh", designation: "Project Manager", dept: "Consulting", email: "fatima.s@iprofit.in", joining: "Jun 15, 2022", status: "Active" },
  { id: "EMP-005", name: "Rohan Sharma", designation: "Tech Lead", dept: "Technology Services", email: "rohan.s@iprofit.in", joining: "Nov 3, 2021", status: "Active" },
  { id: "EMP-006", name: "Anika Iyer", designation: "Senior Developer", dept: "Technology Services", email: "anika.i@iprofit.in", joining: "Feb 18, 2022", status: "Active" },
  { id: "EMP-007", name: "Sneha Kapoor", designation: "Business Analyst", dept: "Consulting", email: "sneha.k@iprofit.in", joining: "Apr 10, 2023", status: "Active" },
  { id: "EMP-008", name: "Vikram Patel", designation: "QA Lead", dept: "Technology Services", email: "vikram.p@iprofit.in", joining: "Jul 7, 2022", status: "Active" },
  { id: "EMP-009", name: "Arjun Nair", designation: "DevOps Engineer", dept: "Cloud Infra", email: "arjun.n@iprofit.in", joining: "Sep 14, 2023", status: "Active" },
  { id: "EMP-010", name: "Priya Das", designation: "UI/UX Designer", dept: "Product Engineering", email: "priya.d@iprofit.in", joining: "Dec 1, 2023", status: "Active" },
  { id: "EMP-011", name: "Ravi Menon", designation: "Data Engineer", dept: "Data & AI", email: "ravi.m@iprofit.in", joining: "May 22, 2022", status: "On Notice" },
  { id: "EMP-012", name: "Kavya Reddy", designation: "Full Stack Dev", dept: "Technology Services", email: "kavya.r@iprofit.in", joining: "Mar 30, 2024", status: "Contract" },
];

const LEAVE_REQUESTS = [
  { id: "LR-001", employee: "Ravi Menon", type: "Casual Leave", from: "May 18, 2026", to: "May 19, 2026", days: 2, status: "Pending" },
  { id: "LR-002", employee: "Sneha Kapoor", type: "Sick Leave", from: "May 12, 2026", to: "May 13, 2026", days: 2, status: "Approved" },
  { id: "LR-003", employee: "Arjun Nair", type: "Earned Leave", from: "May 22, 2026", to: "May 26, 2026", days: 5, status: "Pending" },
  { id: "LR-004", employee: "Vikram Patel", type: "Casual Leave", from: "May 8, 2026", to: "May 8, 2026", days: 1, status: "Approved" },
  { id: "LR-005", employee: "Priya Das", type: "Earned Leave", from: "Jun 2, 2026", to: "Jun 6, 2026", days: 5, status: "Pending" },
  { id: "LR-006", employee: "Kavya Reddy", type: "Sick Leave", from: "May 6, 2026", to: "May 7, 2026", days: 2, status: "Approved" },
  { id: "LR-007", employee: "Anika Iyer", type: "Casual Leave", from: "May 28, 2026", to: "May 29, 2026", days: 2, status: "Rejected" },
  { id: "LR-008", employee: "Rohan Sharma", type: "Earned Leave", from: "Jun 9, 2026", to: "Jun 13, 2026", days: 5, status: "Pending" },
];

// 5 weeks × 5 days, 4 visible weeks
const ATTENDANCE_WEEKS = [
  { week: "Apr 21–25", days: ["present","present","wfh","present","present"] },
  { week: "Apr 28–May 2", days: ["present","wfh","present","present","wfh"] },
  { week: "May 5–9", days: ["present","present","present","absent","present"] },
  { week: "May 12–16", days: ["wfh","present","present","present","present"] },
];
const DAY_LABELS = ["Mon","Tue","Wed","Thu","Fri"];

function getInitials(name) {
  return name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();
}

function avatarColor(name) {
  const colors = ["bg-blue-100 text-blue-700","bg-violet-100 text-violet-700","bg-emerald-100 text-emerald-700","bg-amber-100 text-amber-700","bg-rose-100 text-rose-700","bg-teal-100 text-teal-700","bg-indigo-100 text-indigo-700","bg-orange-100 text-orange-700"];
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash += name.charCodeAt(i);
  return colors[hash % colors.length];
}

function empStatusClass(status) {
  if (status === "Active") return "bg-emerald-50 text-emerald-700 border border-emerald-200";
  if (status === "On Notice") return "bg-amber-50 text-amber-700 border border-amber-200";
  if (status === "Contract") return "bg-blue-50 text-blue-700 border border-blue-200";
  return "bg-slate-100 text-slate-500 border border-slate-200";
}

function leaveStatusClass(status) {
  if (status === "Approved") return "bg-emerald-50 text-emerald-700 border border-emerald-200";
  if (status === "Pending") return "bg-amber-50 text-amber-700 border border-amber-200";
  if (status === "Rejected") return "bg-red-50 text-red-700 border border-red-200";
  return "bg-slate-100 text-slate-500";
}

function attendanceCell(type) {
  if (type === "present") return "bg-emerald-400";
  if (type === "wfh") return "bg-amber-400";
  if (type === "absent") return "bg-red-400";
  return "bg-slate-200";
}

const TABS = ["Employees", "Leave Requests", "Attendance"];

export default function HrmsPage() {
  const [activeTab, setActiveTab] = useState("Employees");
  const [leaveActions, setLeaveActions] = useState({});

  function handleLeaveAction(id, action) {
    setLeaveActions((prev) => ({ ...prev, [id]: action }));
  }

  return (
    <div className="p-6 space-y-6">
      <PageHeader
        title="HRMS"
        sub="Human resource management — employees, leave and attendance"
        right={
          <Btn variant="primary" size="sm">
            <UserPlus className="w-4 h-4 mr-1" />
            Add Employee
          </Btn>
        }
      />

      {/* Tabs */}
      <div className="flex items-center gap-1 border-b border-slate-200">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-all -mb-px ${
              activeTab === tab
                ? "border-[#10B981] text-[#10B981]"
                : "border-transparent text-slate-500 hover:text-slate-700"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Employees tab */}
      {activeTab === "Employees" && (
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Employee</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Designation</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Department</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Email</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Joining Date</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {EMPLOYEES.map((emp) => (
                  <tr key={emp.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${avatarColor(emp.name)}`}>
                          {getInitials(emp.name)}
                        </div>
                        <div>
                          <p className="font-medium text-slate-900">{emp.name}</p>
                          <p className="text-xs text-slate-400 font-mono">{emp.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-slate-700">{emp.designation}</td>
                    <td className="px-4 py-3 text-slate-500">{emp.dept}</td>
                    <td className="px-4 py-3 text-slate-500 text-xs">{emp.email}</td>
                    <td className="px-4 py-3 text-slate-600">{emp.joining}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${empStatusClass(emp.status)}`}>
                        {emp.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Leave Requests tab */}
      {activeTab === "Leave Requests" && (
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-semibold text-slate-900">Leave Requests</h3>
            <div className="flex gap-3 text-xs text-slate-500">
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block" />Approved</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" />Pending</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-red-400 inline-block" />Rejected</span>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Employee</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Type</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">From</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">To</th>
                  <th className="text-center px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Days</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Status</th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {LEAVE_REQUESTS.map((lr) => {
                  const actionStatus = leaveActions[lr.id];
                  const displayStatus = actionStatus || lr.status;
                  return (
                    <tr key={lr.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-2">
                          <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${avatarColor(lr.employee)}`}>
                            {getInitials(lr.employee)}
                          </div>
                          <span className="font-medium text-slate-800">{lr.employee}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-slate-600">{lr.type}</td>
                      <td className="px-4 py-3 text-slate-600">{lr.from}</td>
                      <td className="px-4 py-3 text-slate-600">{lr.to}</td>
                      <td className="px-4 py-3 text-center">
                        <span className="font-medium text-slate-700">{lr.days}d</span>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${leaveStatusClass(displayStatus)}`}>
                          {displayStatus}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        {displayStatus === "Pending" && (
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleLeaveAction(lr.id, "Approved")}
                              className="flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100 transition-all font-medium"
                            >
                              <Check className="w-3 h-3" />Approve
                            </button>
                            <button
                              onClick={() => handleLeaveAction(lr.id, "Rejected")}
                              className="flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg bg-red-50 text-red-700 border border-red-200 hover:bg-red-100 transition-all font-medium"
                            >
                              <X className="w-3 h-3" />Reject
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Attendance tab */}
      {activeTab === "Attendance" && (
        <div className="space-y-5">
          {/* Stat cards */}
          <div className="grid grid-cols-4 gap-4">
            {[
              { label: "Present Today", value: 15, color: "text-emerald-600", bg: "bg-emerald-50", dot: "bg-emerald-400" },
              { label: "On Leave", value: 2, color: "text-amber-600", bg: "bg-amber-50", dot: "bg-amber-400" },
              { label: "WFH", value: 4, color: "text-blue-600", bg: "bg-blue-50", dot: "bg-blue-400" },
              { label: "Absent", value: 1, color: "text-red-600", bg: "bg-red-50", dot: "bg-red-400" },
            ].map((stat) => (
              <div key={stat.label} className="bg-white rounded-xl border border-slate-200 p-4">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`w-2.5 h-2.5 rounded-full ${stat.dot}`} />
                  <span className="text-xs text-slate-500 font-medium">{stat.label}</span>
                </div>
                <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
              </div>
            ))}
          </div>

          {/* Heatmap */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-slate-900">4-Week Attendance Heatmap</h3>
              <div className="flex items-center gap-4 text-xs text-slate-500">
                <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-emerald-400 inline-block" />Present</span>
                <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-amber-400 inline-block" />WFH</span>
                <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-red-400 inline-block" />Absent</span>
                <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-slate-200 inline-block" />Weekend</span>
              </div>
            </div>

            {/* Header */}
            <div className="grid grid-cols-6 gap-2 mb-2">
              <div className="text-xs text-slate-400 font-medium" />
              {DAY_LABELS.map((d) => (
                <div key={d} className="text-center text-xs font-semibold text-slate-500">{d}</div>
              ))}
            </div>

            {/* Rows */}
            <div className="space-y-2">
              {ATTENDANCE_WEEKS.map((week) => (
                <div key={week.week} className="grid grid-cols-6 gap-2 items-center">
                  <div className="text-xs text-slate-500 font-medium leading-tight">{week.week}</div>
                  {week.days.map((day, idx) => (
                    <div
                      key={idx}
                      className={`h-10 rounded-lg ${attendanceCell(day)} transition-all hover:opacity-80 cursor-default`}
                      title={day.charAt(0).toUpperCase() + day.slice(1)}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
