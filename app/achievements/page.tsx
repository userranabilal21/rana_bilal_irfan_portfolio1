import type { Metadata } from "next";
import { Achievements } from "@/components/sections/Achievements";
import { GitHubLive } from "@/components/sections/GitHubLive";

export const metadata: Metadata = {
  title: "Achievements",
  description:
    "Completed work and technical milestones, plus a live GitHub profile panel.",
  alternates: { canonical: "/achievements" },
};

export default function AchievementsPage() {
  return (
    <>
      <div className="pt-10 sm:pt-14">
        <Achievements headingAs="h1" />
      </div>
      <GitHubLive />

    </>
  );
}
