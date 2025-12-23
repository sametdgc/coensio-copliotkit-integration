"use client";

import {
  CopilotKit,
  useCopilotAction,
  useCopilotReadable,
} from "@copilotkit/react-core";
import { CopilotSidebar } from "@copilotkit/react-ui";
import "@copilotkit/react-ui/styles.css";
import { useRouter } from "next/navigation";
import { appDocumentation, candidates } from "@/lib/data";

interface CopilotWrapperProps {
  children: React.ReactNode;
}

export function CopilotWrapper({ children }: CopilotWrapperProps) {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit">
      <CopilotSidebar
        defaultOpen={true}
        labels={{
          title: "Assessment Assistant",
          initial: "How can I help you manage assessments today?",
        }}
      >
        <GlobalCopilotLogic />
        {children}
      </CopilotSidebar>
    </CopilotKit>
  );
}

function GlobalCopilotLogic() {
  const router = useRouter();

  // 1. Make documentation readable
  useCopilotReadable({
    description: "General Platform Documentation and Knowledge Base",
    value: appDocumentation,
  });

  // 2. Navigation Action
  useCopilotAction({
    name: "MapsToPage",
    description:
      "Navigate the user to specific pages in the application. Use this whenever the user asks to go somewhere.",
    parameters: [
      {
        name: "route",
        type: "string",
        description:
          "The route to navigate to. Options: '/assessments', '/billing', '/settings', '/'",
        required: true,
      },
    ],
    handler: ({ route }) => {
      console.log("Navigating to:", route);
      router.push(route);
      return `Navigating to ${route}`;
    },
  });

  // 3. Search Candidate Action
  useCopilotAction({
    name: "findCandidate",
    description:
      "Search for a candidate by name and navigate to their profile page if found.",
    parameters: [
      {
        name: "name",
        type: "string",
        description: "The name of the candidate to search for.",
        required: true,
      },
    ],
    handler: ({ name }) => {
      const candidate = candidates.find((c) =>
        c.name.toLowerCase().includes(name.toLowerCase())
      );
      if (candidate) {
        const route = `/assessments/${candidate.assessmentId}/candidate/${candidate.id}`;
        router.push(route);
        return `Found ${candidate.name}. Navigating to their profile.`;
      } else {
        return `Could not find any candidate matching "${name}".`;
      }
    },
  });

  return null;
}
