export const GITHUB_OWNER = 'moufatmi';
export const GITHUB_REPO = 'p';
export const GITHUB_BRANCH = 'main';
export const TOKEN_STORAGE_KEY = 'm-vault:github-token';

export type RepoFile = {
  content: string;
  sha: string;
  htmlUrl?: string;
};

export type PublishResult = {
  commitUrl?: string;
  updatedItems: number;
  action: 'created' | 'updated';
};

type GitHubErrorBody = {
  message?: string;
  documentation_url?: string;
};

export class GitHubError extends Error {
  status: number;

  constructor(message: string, status = 0) {
    super(message);
    this.name = 'GitHubError';
    this.status = status;
  }
}

const headers = (token: string): HeadersInit => ({
  Accept: 'application/vnd.github+json',
  Authorization: `Bearer ${token}`,
  'X-GitHub-Api-Version': '2022-11-28',
});

const readError = async (response: Response): Promise<string> => {
  try {
    const body = (await response.json()) as GitHubErrorBody;
    return body.message || response.statusText;
  } catch {
    return response.statusText;
  }
};

export const getStoredToken = (): string => {
  try {
    return window.localStorage.getItem(TOKEN_STORAGE_KEY) || '';
  } catch {
    return '';
  }
};

export const storeToken = (token: string): void => {
  try {
    window.localStorage.setItem(TOKEN_STORAGE_KEY, token.trim());
  } catch {
    // localStorage can be unavailable in privacy mode; the session still works.
  }
};

export const clearStoredToken = (): void => {
  try {
    window.localStorage.removeItem(TOKEN_STORAGE_KEY);
  } catch {
    // Ignore storage failures.
  }
};

export const encodeBase64Utf8 = (value: string): string => {
  const bytes = new TextEncoder().encode(value);
  let binary = '';
  const chunkSize = 0x8000;

  for (let index = 0; index < bytes.length; index += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(index, index + chunkSize));
  }

  return btoa(binary);
};

export const decodeBase64Utf8 = (value: string): string => {
  const binary = atob(value.replace(/\s/g, ''));
  const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
  return new TextDecoder().decode(bytes);
};

export const testGitHubConnection = async (
  token: string
): Promise<{ fullName: string; defaultBranch: string }> => {
  const response = await fetch(
    `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}`,
    { headers: headers(token) }
  );

  if (!response.ok) {
    throw new GitHubError(await readError(response), response.status);
  }

  const data = (await response.json()) as {
    full_name: string;
    default_branch: string;
  };

  return {
    fullName: data.full_name,
    defaultBranch: data.default_branch,
  };
};

export const getRepoFile = async (
  path: string,
  token: string
): Promise<RepoFile> => {
  const response = await fetch(
    `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/contents/${path}?ref=${GITHUB_BRANCH}`,
    { headers: headers(token) }
  );

  if (!response.ok) {
    throw new GitHubError(await readError(response), response.status);
  }

  const data = (await response.json()) as {
    content: string;
    sha: string;
    html_url?: string;
  };

  return {
    content: decodeBase64Utf8(data.content),
    sha: data.sha,
    htmlUrl: data.html_url,
  };
};

export const putRepoFile = async (
  path: string,
  content: string,
  message: string,
  token: string,
  sha: string
): Promise<{ commitUrl?: string }> => {
  const response = await fetch(
    `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/contents/${path}`,
    {
      method: 'PUT',
      headers: {
        ...headers(token),
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message,
        content: encodeBase64Utf8(content),
        sha,
        branch: GITHUB_BRANCH,
      }),
    }
  );

  if (!response.ok) {
    throw new GitHubError(await readError(response), response.status);
  }

  const data = (await response.json()) as {
    commit?: { html_url?: string };
    content?: { html_url?: string };
  };

  return {
    commitUrl: data.commit?.html_url || data.content?.html_url,
  };
};

const publishCollectionItemOnce = async <T extends { slug: string }>(
  path: string,
  item: T,
  originalSlug: string | null,
  token: string
): Promise<PublishResult> => {
  const file = await getRepoFile(path, token);
  const parsed = JSON.parse(file.content) as { items?: T[] };

  if (!Array.isArray(parsed.items)) {
    throw new GitHubError(`The file ${path} does not contain an "items" array.`);
  }

  const lookupSlug = originalSlug || item.slug;
  const existingIndex = parsed.items.findIndex(
    (entry) => entry.slug === lookupSlug
  );

  if (
    parsed.items.some(
      (entry, index) => entry.slug === item.slug && index !== existingIndex
    )
  ) {
    throw new GitHubError(
      `An item with the slug "${item.slug}" already exists. Choose a different slug.`
    );
  }

  if (existingIndex >= 0) {
    parsed.items[existingIndex] = item;
  } else {
    parsed.items.unshift(item);
  }

  const action = existingIndex >= 0 ? 'updated' : 'created';
  const serialized = `${JSON.stringify(parsed, null, 2)}\n`;
  const result = await putRepoFile(
    path,
    serialized,
    `content: ${action} ${item.slug}`,
    token,
    file.sha
  );

  return {
    commitUrl: result.commitUrl,
    updatedItems: parsed.items.length,
    action,
  };
};

export const publishCollectionItem = async <T extends { slug: string }>(
  path: string,
  item: T,
  originalSlug: string | null,
  token: string
): Promise<PublishResult> => {
  try {
    return await publishCollectionItemOnce(path, item, originalSlug, token);
  } catch (error) {
    if (error instanceof GitHubError && error.status === 409) {
      return publishCollectionItemOnce(path, item, originalSlug, token);
    }
    throw error;
  }
};
