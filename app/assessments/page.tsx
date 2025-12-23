import { assessments } from "@/lib/data";
import { Users, Archive } from "lucide-react";
import Link from "next/link";

export default function AssessmentsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">Assessments</h1>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
          Create New Assessment
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {assessments.map((assessment) => (
          <Link
            href={`/assessments/${assessment.id}`}
            key={assessment.id}
            className="block group"
          >
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm group-hover:shadow-md transition-shadow group-hover:border-blue-200 relative">
              <div className="flex justify-between items-start mb-4">
                <div
                  className={`px-2 py-1 rounded-full text-xs font-semibold ${
                    assessment.status === "Active"
                      ? "bg-green-100 text-green-700"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {assessment.status}
                </div>
                {assessment.status === "Archived" && (
                  <Archive className="w-4 h-4 text-slate-400" />
                )}
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                {assessment.title}
              </h3>
              <div className="flex items-center text-slate-500 text-sm">
                <Users className="w-4 h-4 mr-2" />
                <span>{assessment.candidateCount} Candidates</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
