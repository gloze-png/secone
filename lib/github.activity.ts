import { GitHubActivity } from "./github.types";

export function getActivityContent(
  activity: GitHubActivity
) {
  const repo = activity.repo.split("/")[1] ?? activity.repo;

  switch (activity.type) {
    case "PushEvent": {
      const commits = activity.payload.commits ?? [];

      const commitCount = commits.length;

      const branch =
        activity.payload.ref?.replace(
          "refs/heads/",
          ""
        ) ?? "main";

      return {
        icon: "git-commit",
        title:
          commitCount === 1
            ? "Pushed a commit"
            : `Pushed ${commitCount} commits`,

        description:
          commitCount === 1
            ? commits[0]?.message
            : `Updated ${repo} on ${branch}`,

        url:
          commits[0]?.sha
            ? `${activity.repoUrl}/commit/${commits[0].sha}`
            : activity.repoUrl,
      };
    }

    case "CreateEvent": {
      if (
        activity.payload.ref_type ===
        "repository"
      ) {
        return {
          icon: "folder-plus",
          title: "Created a repository",
          description: repo,
          url: activity.repoUrl,
        };
      }

      if (
        activity.payload.ref_type ===
        "branch"
      ) {
        return {
          icon: "git-branch",
          title: "Created a branch",
          description:
            activity.payload.ref ?? repo,
          url: activity.repoUrl,
        };
      }

      return {
        icon: "plus",
        title: "Created something",
        description: repo,
        url: activity.repoUrl,
      };
    }

    case "ForkEvent":
      return {
        icon: "git-fork",
        title: "Forked a repository",
        description: repo,
        url:
          activity.payload.forkee?.html_url ??
          activity.repoUrl,
      };

    case "PullRequestEvent": {
      const pullRequest =
        activity.payload.pull_request;

      return {
        icon: "git-pull-request",
        title:
          activity.payload.action === "opened"
            ? "Opened a pull request"
            : `Pull request ${activity.payload.action ?? "updated"}`,

        description:
          pullRequest?.title ?? repo,

        url:
          pullRequest?.html_url ??
          activity.repoUrl,
      };
    }

    case "IssuesEvent": {
      const issue = activity.payload.issue;

      return {
        icon: "circle-dot",
        title:
          activity.payload.action === "opened"
            ? "Opened an issue"
            : `Issue ${activity.payload.action ?? "updated"}`,

        description:
          issue?.title ?? repo,

        url:
          issue?.html_url ??
          activity.repoUrl,
      };
    }

    case "ReleaseEvent": {
      const release =
        activity.payload.release;

      return {
        icon: "tag",
        title: "Published a release",
        description:
          release?.name ??
          release?.tag_name ??
          repo,

        url:
          release?.html_url ??
          activity.repoUrl,
      };
    }

    case "WatchEvent":
      return {
        icon: "star",
        title: "Starred a repository",
        description: repo,
        url: activity.repoUrl,
      };

    default:
      return {
        icon: "activity",
        title: "GitHub activity",
        description: repo,
        url: activity.repoUrl,
      };
  }
}