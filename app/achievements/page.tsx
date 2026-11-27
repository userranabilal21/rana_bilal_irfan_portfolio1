import type { Metadata } from "next";
import { Achievements } from "@/components/sections/Achievements";
import { GitHubLive } from "@/components/sections/GitHubLive";

export const metadata: Metadata = {
  title: "Achievements",
  description:
    "Completed work and technical accomplishments, plus a live GitHub profile and repository panel read from the GitHub API.",
  alternates: { canonical: "/achievements" },
};

export default function AchievementsPage() {
  return (
    <>
      <div className="pt-10 sm:pt-14">
        <Achievements />
      </div>
      <GitHubLive />

    </>
  );
}
