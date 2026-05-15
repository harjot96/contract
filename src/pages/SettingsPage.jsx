import React, { useState } from "react";
import { Card, SectionHeader, Btn, Pill, PageHeader, Field, Input, Select, Toggle, T, formatINR } from "../shared";
import { Building2, Users, Plug, Bell, Upload, Trash2, UserPlus, ChevronRight } from "lucide-react";

const TABS = ["Company Profile", "Team & Permissions", "Integrations", "Notifications"];

const TEAM_USERS = [
  { name: "Sufi Pasricha", email: "sufipasricha@weexcel.in", role: "Admin", access: ["Full Access"], lastActive: "Just now", avatar: "SP", color: "bg-[#0B1F3A] text-white" },
  { name: "Karthik Subramanian", email: "karthik.s@iprofit.in", role: "Manager", access: ["Projects", "Contracts"], lastActive: "2h ago", avatar: "KS", color: "bg-blue-100 text-blue-700" },
  { name: "Meera Joshi", email: "meera.j@iprofit.in", role: "Manager", access: ["Projects", "Contracts"], lastActive: "5h ago", avatar: "MJ", color: "bg-violet-100 text-violet-700" },
  { name: "Devansh Rao", email: "devansh.r@iprofit.in", role: "Manager", access: ["Projects", "Contracts"], lastActive: "Yesterday", avatar: "DR", color: "bg-emerald-100 text-emerald-700" },
  { name: "Fatima Sheikh", email: "fatima.s@iprofit.in", role: "Manager", access: ["Projects", "Contracts"], lastActive: "Yesterday", avatar: "FS", color: "bg-amber-100 text-amber-700" },
  { name: "Priya Mathur", email: "priya.m@iprofit.in", role: "Viewer", access: ["Read-only"], lastActive: "3d ago", avatar: "PM", color: "bg-rose-100 text-rose-700" },
];

const INTEGRATIONS = [
  { name: "Tally Prime", desc: "Sync invoices and ledger data with Tally for accounting", icon: "T", connected: true, iconBg: "bg-blue-600" },
  { name: "Razorpay", desc: "Accept online payments and track transactions automatically", icon: "R", connected: true, iconBg: "bg-indigo-600" },
  { name: "Slack", desc: "Get real-time project and payment notifications in Slack", icon: "S", connected: false, iconBg: "bg-slate-400" },
  { name: "Google Workspace", desc: "SSO, Drive storage and Calendar sync for your team", icon: "G", connected: true, iconBg: "bg-emerald-600" },
  { name: "Zoho CRM", desc: "Sync leads and client data with your Zoho CRM pipeline", icon: "Z", connected: false, iconBg: "bg-slate-400" },
  { name: "AWS S3", desc: "Store contracts, documents and attachments on S3 buckets", icon: "A", connected: true, iconBg: "bg-orange-500" },
];

const NOTIF_SETTINGS = [
  { id: "new_contract", label: "New contract created", channels: { email: true, inApp: true, sms: false } },
  { id: "payment_due", label: "Payment milestone due", channels: { email: true, inApp: false, sms: true } },
  { id: "resource_bench", label: "Resource going off-bench", channels: { email: false, inApp: true, sms: false } },
  { id: "project_risk", label: "Project at risk", channels: { email: true, inApp: true, sms: false } },
  { id: "contract_expiry", label: "Contract expiring soon", channels: { email: true, inApp: false, sms: false } },
  { id: "lead_assigned", label: "New lead assigned", channels: { email: false, inApp: true, sms: false } },
];

function rolePillClass(role) {
  if (role === "Admin") return "bg-[#0B1F3A] text-white";
  if (role === "Manager") return "bg-blue-50 text-blue-700 border border-blue-200";
  return "bg-slate-100 text-slate-500 border border-slate-200";
}

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("Company Profile");

  // Company Profile state
  const [company, setCompany] = useState({
    name: "iProfit Business Solutions Pvt. Ltd.",
    gst: "27AAACI1234A1Z5",
    pan: "AAACI1234A",
    cin: "U74999MH2018PTC123456",
    address: "Unit 502, Techpark One, Andheri East",
    city: "Mumbai",
    state: "Maharashtra",
    pin: "400093",
    country: "India",
  });
  const [companySaved, setCompanySaved] = useState(false);

  // Notifications state
  const [notifState, setNotifState] = useState(() => {
    const init = {};
    NOTIF_SETTINGS.forEach((n) => { init[n.id] = { ...n.channels }; });
    return init;
  });

  function toggleNotif(id, channel) {
    setNotifState((prev) => ({
      ...prev,
      [id]: { ...prev[id], [channel]: !prev[id][channel] },
    }));
  }

  function handleCompanySave() {
    setCompanySaved(true);
    setTimeout(() => setCompanySaved(false), 2500);
  }

  return (
    <div className="p-6 space-y-6">
      <PageHeader
        title="Settings"
        sub="Manage company profile, team, integrations and preferences"
      />

      {/* Tabs */}
      <div className="flex items-center gap-1 border-b border-slate-200">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-all -mb-px flex items-center gap-1.5 ${
              activeTab === tab
                ? "border-[#10B981] text-[#10B981]"
                : "border-transparent text-slate-500 hover:text-slate-700"
            }`}
          >
            {tab === "Company Profile" && <Building2 className="w-3.5 h-3.5" />}
            {tab === "Team & Permissions" && <Users className="w-3.5 h-3.5" />}
            {tab === "Integrations" && <Plug className="w-3.5 h-3.5" />}
            {tab === "Notifications" && <Bell className="w-3.5 h-3.5" />}
            {tab}
          </button>
        ))}
      </div>

      {/* Company Profile */}
      {activeTab === "Company Profile" && (
        <div className="space-y-5 max-w-3xl">
          {/* Logo upload */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <h3 className="font-semibold text-slate-900 mb-3">Company Logo</h3>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-xl bg-[#0B1F3A] flex items-center justify-center">
                <span className="text-white font-bold text-xl">iP</span>
              </div>
              <div>
                <button className="flex items-center gap-2 text-sm px-4 py-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 transition-all font-medium">
                  <Upload className="w-4 h-4" />
                  Upload Logo
                </button>
                <p className="text-xs text-slate-400 mt-1.5">PNG or SVG, max 2 MB, min 200×200px</p>
              </div>
            </div>
          </div>

          {/* Company details */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <h3 className="font-semibold text-slate-900 mb-4">Company Details</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Company Name</label>
                <input
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
                  value={company.name}
                  onChange={(e) => setCompany({ ...company, name: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">GST Number</label>
                <input
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 font-mono focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
                  value={company.gst}
                  onChange={(e) => setCompany({ ...company, gst: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">PAN</label>
                <input
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 font-mono focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
                  value={company.pan}
                  onChange={(e) => setCompany({ ...company, pan: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">CIN</label>
                <input
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 font-mono focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
                  value={company.cin}
                  onChange={(e) => setCompany({ ...company, cin: e.target.value })}
                />
              </div>
            </div>
          </div>

          {/* Address */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <h3 className="font-semibold text-slate-900 mb-4">Registered Address</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Address Line</label>
                <input
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
                  value={company.address}
                  onChange={(e) => setCompany({ ...company, address: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">City</label>
                  <input className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent" value={company.city} onChange={(e) => setCompany({ ...company, city: e.target.value })} />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">State</label>
                  <input className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent" value={company.state} onChange={(e) => setCompany({ ...company, state: e.target.value })} />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">PIN Code</label>
                  <input className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 font-mono focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent" value={company.pin} onChange={(e) => setCompany({ ...company, pin: e.target.value })} />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Country</label>
                  <input className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:border-transparent" value={company.country} onChange={(e) => setCompany({ ...company, country: e.target.value })} />
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleCompanySave}
              className="px-5 py-2.5 rounded-lg bg-[#0B1F3A] text-white text-sm font-semibold hover:bg-[#162d4f] transition-all"
            >
              Save Changes
            </button>
            {companySaved && (
              <span className="text-sm text-emerald-600 font-medium">Saved successfully!</span>
            )}
          </div>
        </div>
      )}

      {/* Team & Permissions */}
      {activeTab === "Team & Permissions" && (
        <div className="space-y-4 max-w-4xl">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">{TEAM_USERS.length} members in your workspace</p>
            <button className="flex items-center gap-2 text-sm px-4 py-2 rounded-lg bg-[#0B1F3A] text-white font-medium hover:bg-[#162d4f] transition-all">
              <UserPlus className="w-4 h-4" />
              Invite User
            </button>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">User</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Role</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Access Level</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Last Active</th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {TEAM_USERS.map((user) => (
                  <tr key={user.email} className="hover:bg-slate-50 transition-colors">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${user.color}`}>
                          {user.avatar}
                        </div>
                        <div>
                          <p className="font-medium text-slate-900">{user.name}</p>
                          <p className="text-xs text-slate-400">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${rolePillClass(user.role)}`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-1">
                        {user.access.map((a) => (
                          <span key={a} className="text-xs bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded border border-slate-200">{a}</span>
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-slate-500">{user.lastActive}</td>
                    <td className="px-4 py-3">
                      {user.role !== "Admin" && (
                        <button className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Integrations */}
      {activeTab === "Integrations" && (
        <div className="max-w-3xl">
          <p className="text-sm text-slate-500 mb-4">Connect your business tools to sync data automatically.</p>
          <div className="grid grid-cols-2 gap-4">
            {INTEGRATIONS.map((intg) => (
              <div key={intg.name} className="bg-white rounded-xl border border-slate-200 p-5 flex items-start gap-4 hover:shadow-sm transition-shadow">
                <div className={`w-10 h-10 rounded-lg ${intg.iconBg} flex items-center justify-center flex-shrink-0`}>
                  <span className="text-white font-bold text-base">{intg.icon}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-semibold text-slate-900">{intg.name}</p>
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium flex-shrink-0 ${intg.connected ? "bg-emerald-50 text-emerald-700 border border-emerald-200" : "bg-slate-100 text-slate-500 border border-slate-200"}`}>
                      {intg.connected ? "Connected" : "Not connected"}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">{intg.desc}</p>
                  <button className={`mt-3 text-xs px-3 py-1.5 rounded-lg border font-medium transition-all ${intg.connected ? "border-slate-200 text-slate-600 hover:bg-slate-50" : "border-[#0B1F3A] text-[#0B1F3A] hover:bg-[#0B1F3A] hover:text-white"}`}>
                    {intg.connected ? "Configure" : "Connect"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Notifications */}
      {activeTab === "Notifications" && (
        <div className="max-w-3xl">
          <p className="text-sm text-slate-500 mb-5">Choose how you want to be notified for each event.</p>
          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            <div className="grid grid-cols-4 px-5 py-3 bg-slate-50 border-b border-slate-200">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide col-span-2">Event</p>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide text-center">Email</p>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide text-center">In-app / SMS</p>
            </div>
            <div className="divide-y divide-slate-100">
              {NOTIF_SETTINGS.map((notif) => (
                <div key={notif.id} className="grid grid-cols-4 items-center px-5 py-4 hover:bg-slate-50 transition-colors">
                  <div className="col-span-2">
                    <p className="text-sm font-medium text-slate-800">{notif.label}</p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {notifState[notif.id].email && notifState[notif.id].inApp
                        ? "Email + In-app"
                        : notifState[notif.id].email && notifState[notif.id].sms
                        ? "Email + SMS"
                        : notifState[notif.id].email
                        ? "Email only"
                        : notifState[notif.id].inApp
                        ? "In-app only"
                        : notifState[notif.id].sms
                        ? "SMS only"
                        : "All off"}
                    </p>
                  </div>
                  <div className="flex justify-center">
                    <button
                      onClick={() => toggleNotif(notif.id, "email")}
                      className={`relative inline-flex h-5 w-9 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ${notifState[notif.id].email ? "bg-[#10B981]" : "bg-slate-200"}`}
                    >
                      <span className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ${notifState[notif.id].email ? "translate-x-4" : "translate-x-0"}`} />
                    </button>
                  </div>
                  <div className="flex justify-center">
                    <button
                      onClick={() => toggleNotif(notif.id, notif.channels.sms !== undefined ? "sms" : "inApp")}
                      className={`relative inline-flex h-5 w-9 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ${notifState[notif.id][notif.channels.sms !== undefined ? "sms" : "inApp"] ? "bg-[#10B981]" : "bg-slate-200"}`}
                    >
                      <span className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ${notifState[notif.id][notif.channels.sms !== undefined ? "sms" : "inApp"] ? "translate-x-4" : "translate-x-0"}`} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
