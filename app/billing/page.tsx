import { companySettings } from "@/lib/data";
import { CreditCard, Calendar, Check } from "lucide-react";

export default function BillingPage() {
  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold text-slate-900">
          Billing & Subscription
        </h1>
        <p className="text-slate-500">
          Manage your company's plan and payment methods.
        </p>
      </div>

      <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl p-8 text-white shadow-xl">
        <div className="flex justify-between items-start mb-8">
          <div>
            <p className="text-slate-400 font-medium mb-1">Current Plan</p>
            <h2 className="text-3xl font-bold">
              {companySettings.billingPlan} Plan
            </h2>
          </div>
          <div className="bg-white/10 px-3 py-1 rounded-full text-sm font-medium backdrop-blur-sm">
            Active
          </div>
        </div>

        <div className="flex items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/10 rounded-lg">
              <CreditCard className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-400">Payment Method</p>
              <p className="font-semibold">•••• 4242</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/10 rounded-lg">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-400">Next Billing</p>
              <p className="font-semibold">{companySettings.nextBillingDate}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white border md:border-slate-200 md:shadow-sm rounded-xl overflow-hidden">
        <div className="p-6 border-b border-slate-200">
          <h3 className="font-bold text-slate-900">Invoice History</h3>
        </div>
        <div className="divide-y divide-slate-100">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="p-6 flex items-center justify-between hover:bg-slate-50 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="bg-green-100 text-green-700 p-2 rounded-full">
                  <Check className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-medium text-slate-900">
                    Invoice #{2024000 + i}
                  </p>
                  <p className="text-sm text-slate-500">Dec 01, 2024</p>
                </div>
              </div>
              <span className="font-semibold text-slate-900">$299.00</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
