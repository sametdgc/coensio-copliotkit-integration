"use client";

import { Candidate } from "@/lib/data";
import { useCopilotAction, useCopilotReadable } from "@copilotkit/react-core";
import {
  CheckCircle,
  XCircle,
  Clock,
  Mail,
  Award,
  ArrowLeft,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export function CandidateView({ candidate }: { candidate: Candidate }) {
  const router = useRouter();

  // 1. Context: Make candidate data readable
  useCopilotReadable({
    description: "The currently viewed candidate profile.",
    value: candidate,
  });

  // 2. Action: Email Candidate
  useCopilotAction({
    name: "emailCandidate",
    description:
      "Draft or send an email to the current candidate. Use this when the user says 'email this candidate' or 'send rejection'.",
    parameters: [
      {
        name: "subject",
        type: "string",
        description: "The subject line of the email.",
        required: true,
      },
      {
        name: "body",
        type: "string",
        description: "The body content of the email.",
        required: true,
      },
    ],
    handler: ({ subject, body }) => {
      console.log(`Sending email to ${candidate.email}:`, { subject, body });
      alert(
        `Simulated Email Sent!\nTo: ${candidate.email}\nSubject: ${subject}\n\n${body}`
      );
      return `Email sent to ${candidate.email}`;
    },
  });

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <button
        onClick={() => router.back()}
        className="inline-flex items-center text-sm text-slate-500 hover:text-slate-900 transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-1" />
        Back to List
      </button>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-8 border-b border-slate-100 bg-slate-50/50">
          <div className="flex justify-between items-start">
            <div className="flex gap-4">
              <div className="h-16 w-16 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-2xl font-bold">
                {candidate.name.charAt(0)}
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">
                  {candidate.name}
                </h1>
                <div className="flex items-center gap-2 text-slate-500 mt-1">
                  <Mail className="w-4 h-4" />
                  {candidate.email}
                </div>
              </div>
            </div>
            <div className="flex flex-col items-end gap-2">
              <StatusBadge status={candidate.status} />
              {candidate.status !== "Pending" && (
                <div className="flex items-center gap-1 font-semibold text-slate-700">
                  <Award className="w-4 h-4 text-amber-500" />
                  Score: {candidate.score}%
                </div>
              )}
            </div>
          </div>

          <div className="mt-8 flex gap-3">
            <button
              onClick={() =>
                alert(
                  "This button is visual only. Ask the AI Agent to draft the email!"
                )
              }
              className="flex-1 bg-blue-600 text-white px-4 py-2.5 rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center justify-center gap-2 shadow-sm"
            >
              <Mail className="w-4 h-4" />
              Send Email
            </button>
            <button className="flex-1 bg-white border border-slate-300 text-slate-700 px-4 py-2.5 rounded-lg hover:bg-slate-50 transition-colors font-medium shadow-sm">
              Download Resume
            </button>
          </div>
        </div>

        <div className="p-8">
          <h2 className="text-lg font-semibold mb-4 text-slate-900">
            Assessment & AI Analysis
          </h2>
          <div className="bg-slate-50 rounded-lg p-6 border border-slate-200 text-slate-600 space-y-4">
            <p>
              <strong className="text-slate-900">Summary:</strong>{" "}
              {candidate.name} has completed the assessment with a score of{" "}
              {candidate.score}%.
              {candidate.score > 80
                ? " Performance was exceptional."
                : " Performance was within expected range."}
            </p>
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="bg-white p-4 rounded border border-slate-200">
                <span className="text-xs font-semibold uppercase text-slate-400">
                  Coding Style
                </span>
                <p className="font-medium text-slate-900 mt-1">
                  Clean, Modular
                </p>
              </div>
              <div className="bg-white p-4 rounded border border-slate-200">
                <span className="text-xs font-semibold uppercase text-slate-400">
                  Problem Solving
                </span>
                <p className="font-medium text-slate-900 mt-1">Analytical</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: Candidate["status"] }) {
  if (status === "Passed")
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-700">
        <CheckCircle className="w-4 h-4" /> Passed
      </span>
    );
  if (status === "Failed")
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-700">
        <XCircle className="w-4 h-4" /> Failed
      </span>
    );
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium bg-amber-100 text-amber-700">
      <Clock className="w-4 h-4" /> Pending
    </span>
  );
}
