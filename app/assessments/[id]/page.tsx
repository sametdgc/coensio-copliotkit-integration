import { getAssessmentById, getPropertiestForAssessment } from "@/lib/data";
import { ChevronLeft, Mail, MoreHorizontal } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function AssessmentDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const assessment = getAssessmentById(id);

  if (!assessment) {
    notFound();
  }

  const candidates = getPropertiestForAssessment(id);

  return (
    <div className="space-y-6">
      <Link
        href="/assessments"
        className="inline-flex items-center text-sm text-slate-500 hover:text-slate-900 transition-colors"
      >
        <ChevronLeft className="w-4 h-4 mr-1" />
        Back to Assessments
      </Link>

      <div className="flex items-center justify-between border-b border-slate-200 pb-6">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-2xl font-bold text-slate-900">
              {assessment.title}
            </h1>
            <span
              className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                assessment.status === "Active"
                  ? "bg-green-100 text-green-700"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              {assessment.status}
            </span>
          </div>
          <p className="text-slate-500 text-sm">
            Created on Dec 12, 2024 • {candidates.length} candidates
          </p>
        </div>
        <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200">
            <tr>
              <th className="px-6 py-4">Candidate Name</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Score</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {candidates.map((candidate) => (
              <tr
                key={candidate.id}
                className="hover:bg-slate-50 transition-colors"
              >
                <td className="px-6 py-4">
                  <Link
                    href={`/assessments/${assessment.id}/candidate/${candidate.id}`}
                    className="flex flex-col"
                  >
                    <span className="font-medium text-slate-900 hover:text-blue-600 transition-colors">
                      {candidate.name}
                    </span>
                    <span className="text-slate-500 text-xs">
                      {candidate.email}
                    </span>
                  </Link>
                </td>
                <td className="px-6 py-4">
                  <StatusBadge status={candidate.status} />
                </td>
                <td className="px-6 py-4 font-medium text-slate-700">
                  {candidate.status === "Pending" ? "-" : `${candidate.score}%`}
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="text-slate-400 hover:text-blue-600 transition-colors p-2">
                    <Mail className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
            {candidates.length === 0 && (
              <tr>
                <td
                  colSpan={4}
                  className="px-6 py-8 text-center text-slate-400"
                >
                  No candidates found for this assessment.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles = {
    Passed: "bg-green-100 text-green-700",
    Failed: "bg-red-100 text-red-700",
    Pending: "bg-amber-100 text-amber-700",
  };
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
        styles[status as keyof typeof styles] || "bg-slate-100 text-slate-600"
      }`}
    >
      {status}
    </span>
  );
}
