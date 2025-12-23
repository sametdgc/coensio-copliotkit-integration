import { assessments, candidates } from "@/lib/data";
import { Users, FileText, Activity } from "lucide-react";

export default function Home() {
  const activeAssessments = assessments.filter(
    (a) => a.status === "Active"
  ).length;
  const totalCandidates = candidates.length;
  const pendingCandidates = candidates.filter(
    (c) => c.status === "Pending"
  ).length;

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold text-slate-900">
          Hello, Recruiter 👋
        </h1>
        <p className="text-slate-500">
          Welcome back to your assessment dashboard.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatsCard
          title="Active Assessments"
          value={activeAssessments}
          icon={<FileText className="w-5 h-5 text-blue-600" />}
          trend="+2 this week"
        />
        <StatsCard
          title="Total Candidates"
          value={totalCandidates}
          icon={<Users className="w-5 h-5 text-indigo-600" />}
          trend="12 new today"
        />
        <StatsCard
          title="Pending Reviews"
          value={pendingCandidates}
          icon={<Activity className="w-5 h-5 text-amber-600" />}
          trend="Action needed"
        />
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
        <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
        <div className="flex gap-4">
          <a
            href="/assessments"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
          >
            View All Assessments
          </a>
          <a
            href="/settings"
            className="px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors text-sm font-medium"
          >
            Manage Team
          </a>
        </div>
      </div>
    </div>
  );
}

function StatsCard({
  title,
  value,
  icon,
  trend,
}: {
  title: string;
  value: number;
  icon: React.ReactNode;
  trend: string;
}) {
  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <span className="text-slate-500 text-sm font-medium">{title}</span>
        <div className="p-2 bg-slate-50 rounded-lg">{icon}</div>
      </div>
      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-bold text-slate-900">{value}</span>
      </div>
      <p className="text-xs text-slate-400 mt-2">{trend}</p>
    </div>
  );
}
