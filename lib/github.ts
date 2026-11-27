/** Shared shape for the server-side GitHub snapshot. */

export type GitHubSnapshot = {
  profile: {
    login: string;
    name: string | null;
    avatarUrl: string;
    bio: string | null;
    htmlUrl: string;
    publicRepos: number;
    followers: number;
    createdAt: string;
  };
  repos: {
    name: string;
    description: string | null;
    language: string | null;
    stars: number;
    forks: number;
    url: string;
    homepage: string | null;
    pushedAt: string;
  }[];
  languages: { name: string; count: number }[];
  fetchedAt: string;
};
