"use client";

import { useEffect, useState } from "react";

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  pushed_at: string;
  fork: boolean;
  stargazers_count: number;
  language: string | null;
}

interface GithubProps {
  username?: string;
  repoLimit?: number;
}

const Github = ({
  username = "gloze-png",
  repoLimit = 3,
}: GithubProps) => {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchGitHubRepos = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(
          `https://api.github.com/users/${username}/repos?sort=pushed&per_page=30`
        );

        if (!response.ok) {
          throw new Error(
            `GitHub API error: ${response.status}`
          );
        }

        const data: GitHubRepo[] = await response.json();

        const filteredRepos = data
          .filter((repo) => !repo.fork)
          .slice(0, repoLimit);

        setRepos(filteredRepos);
      } catch (error) {
        console.error(
          "Error fetching GitHub repositories:",
          error
        );

        setError(
          "Unable to load GitHub repositories."
        );

        setRepos([]);
      } finally {
        setLoading(false);
      }
    };

    fetchGitHubRepos();
  }, [username, repoLimit]);

  return (
    <section
      id="work"
      className="w-full px-[12%] py-10 scroll-mt-20"
    >
      {/* Header */}
      <div className="text-center mb-10">
        <h2 className="text-5xl font-[var(--font-ovo)] px-5">
          Latest GitHub Projects
        </h2>

        <p className="mt-2 text-lg font-ovo">
          Check out some of my recent work on GitHub.
        </p>
      </div>

      {/* Loading */}
      {loading && (
        <div className="bg-zinc-950 rounded-lg p-10 flex justify-center items-center text-white">
          Loading GitHub projects...
        </div>
      )}

      {/* Error */}
      {!loading && error && (
        <div className="rounded-lg p-10 text-center">
          <p className="text-gray-600">
            {error}
          </p>
        </div>
      )}

      {/* No repositories */}
      {!loading &&
        !error &&
        repos.length === 0 && (
          <p className="text-center text-gray-600">
            No repositories found.
          </p>
        )}

      {/* Repositories */}
      {!loading &&
        !error &&
        repos.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {repos.map((repo) => (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  border-[0.5px]
                  border-gray-400
                  rounded-xl
                  p-6
                  cursor-pointer
                  transition-all
                  duration-700
                  hover:bg-zinc-500
                  hover:-translate-y-1
                "
              >
                {/* Repository name */}
                <h3 className="text-lg font-semibold mb-2">
                  {repo.name}
                </h3>

                {/* Description */}
                <p className="text-sm text-white">
                  {repo.description ||
                    "No description"}
                </p>

                {/* Repository information */}
                <div className="flex items-center gap-4 mt-4 text-xs text-white">
                  {repo.language && (
                    <span>
                      {repo.language}
                    </span>
                  )}

                  <span>
                    ⭐ {repo.stargazers_count}
                  </span>
                </div>

                {/* Last pushed */}
                <p className="text-xs mt-3 text-white">
                  Last pushed:{" "}
                  {new Date(
                    repo.pushed_at
                  ).toLocaleString()}
                </p>
              </a>
            ))}
          </div>
        )}
    </section>
  );
};

export default Github;