export type GitHubCommit = {
  sha: string;
  message: string;
  distinct: boolean;
};

export type GitHubActivity = {
  id: string;
  type: string;
  repo: string;
  repoUrl: string;
  createdAt: string;

  actor: {
    login: string;
    avatar: string;
  };

  payload: {
    ref?: string;
    action?: string;
    ref_type?: string;

    commits?: GitHubCommit[];

    pull_request?: {
      html_url: string;
      title: string;
      number: number;
    };

    issue?: {
      html_url: string;
      title: string;
      number: number;
    };

    release?: {
      html_url: string;
      name: string;
      tag_name: string;
    };

    forkee?: {
      full_name: string;
      html_url: string;
    };
  };
};