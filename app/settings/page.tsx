import { companySettings } from "@/lib/data";
import { Building, Lock, Bell } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold text-slate-900">Company Settings</h1>
        <p className="text-slate-500">Manage your organization preferences.</p>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl shadow-sm divide-y divide-slate-200">
        <div className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <Building className="w-5 h-5 text-slate-400" />
            <h2 className="font-semibold text-slate-900">
              General Information
            </h2>
          </div>
          <div className="grid gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Company Name
              </label>
              <input
                type="text"
                className="w-full border-slate-300 rounded-lg shadow-sm focus:border-blue-500 focus:ring-blue-500 bg-slate-50 text-slate-500 cursor-not-allowed"
                value={companySettings.companyName}
                disabled
              />
            </div>
          </div>
        </div>

        <div className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <Lock className="w-5 h-5 text-slate-400" />
            <h2 className="font-semibold text-slate-900">Security</h2>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-slate-900">SSO Enforcement</p>
              <p className="text-sm text-slate-500">
                Require all users to log in via SAML.
              </p>
            </div>
            <div className="w-11 h-6 bg-slate-200 rounded-full cursor-not-allowed relative">
              <div className="w-4 h-4 bg-white rounded-full absolute top-1 left-1 shadow-sm"></div>
            </div>
          </div>
        </div>

        <div className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <Bell className="w-5 h-5 text-slate-400" />
            <h2 className="font-semibold text-slate-900">Notifications</h2>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-slate-900">Email All Admins</p>
              <p className="text-sm text-slate-500">
                Send summary reports weekly.
              </p>
            </div>
            <div className="w-11 h-6 bg-blue-600 rounded-full cursor-pointer relative">
              <div className="w-4 h-4 bg-white rounded-full absolute top-1 right-1 shadow-sm"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
