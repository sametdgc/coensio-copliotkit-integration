import { CandidateView } from "@/components/CandidateView";
import { getCandidateById } from "@/lib/data";
import { notFound } from "next/navigation";

export default async function CandidatePage({
  params,
}: {
  params: Promise<{ candidateId: string }>;
}) {
  const { candidateId } = await params;
  const candidate = getCandidateById(candidateId);

  if (!candidate) {
    notFound();
  }

  return <CandidateView candidate={candidate} />;
}
