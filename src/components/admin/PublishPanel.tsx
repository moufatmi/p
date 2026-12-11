import React, { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Eye,
  EyeOff,
  GitBranch,
  Loader2,
  ShieldCheck,
  Trash2,
  UploadCloud,
} from 'lucide-react';
import {
  GITHUB_BRANCH,
  GITHUB_OWNER,
  GITHUB_REPO,
  GitHubError,
  clearStoredToken,
  getStoredToken,
  publishCollectionItem,
  storeToken,
  testGitHubConnection,
  type PublishResult,
} from '../../lib/github';

type Collection = 'insights' | 'lab';

type PublishPanelProps = {
  collection: Collection;
  item: { slug: string };
  originalSlug: string | null;
  canPublish: boolean;
  validationMessage: string;
  onPublished: (result: PublishResult) => void;
};

type Status = {
  tone: 'idle' | 'success' | 'error' | 'info';
  message: string;
};

const paths: Record<Collection, string> = {
  insights: 'src/data/insights.json',
  lab: 'src/data/lab.json',
};

const statusClasses: Record<Status['tone'], string> = {
  idle: 'border-gray-200 bg-gray-50 text-gray-600',
  success: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  error: 'border-rose-200 bg-rose-50 text-rose-800',
  info: 'border-indigo-200 bg-indigo-50 text-indigo-800',
};

const PublishPanel: React.FC<PublishPanelProps> = ({
  collection,
  item,
  originalSlug,
  canPublish,
  validationMessage,
  onPublished,
}) => {
  const [token, setToken] = useState(getStoredToken);
  const [showToken, setShowToken] = useState(false);
  const [testing, setTesting] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [commitUrl, setCommitUrl] = useState('');
  const [status, setStatus] = useState<Status>(() =>
    getStoredToken()
      ? {
          tone: 'info',
          message:
            'Token loaded from this browser. Test the connection before publishing.',
        }
      : {
          tone: 'idle',
          message: 'No token saved in this browser yet.',
        }
  );

  const saveToken = () => {
    const clean = token.trim();
    if (!clean) {
      clearStoredToken();
      setStatus({ tone: 'info', message: 'Token removed from this browser.' });
      return;
    }
    storeToken(clean);
    setStatus({
      tone: 'success',
      message: 'Token saved locally. It is never committed to the repository.',
    });
  };

  const forgetToken = () => {
    clearStoredToken();
    setToken('');
    setCommitUrl('');
    setStatus({ tone: 'info', message: 'Token removed from this browser.' });
  };

  const testConnection = async () => {
    if (!token.trim()) {
      setStatus({ tone: 'error', message: 'Paste a GitHub token first.' });
      return;
    }

    setTesting(true);
    setCommitUrl('');
    try {
      const repo = await testGitHubConnection(token.trim());
      storeToken(token);
      setStatus({
        tone: 'success',
        message: `Connected to ${repo.fullName}. Default branch: ${repo.defaultBranch}.`,
      });
    } catch (error) {
      setStatus({
        tone: 'error',
        message:
          error instanceof GitHubError
            ? `GitHub rejected the connection: ${error.message}`
            : 'Could not reach GitHub. Check your network and token.',
      });
    } finally {
      setTesting(false);
    }
  };

  const handlePublish = async () => {
    if (!canPublish) {
      setStatus({
        tone: 'error',
        message: validationMessage || 'Complete the required fields first.',
      });
      return;
    }

    if (!token.trim()) {
      setStatus({
        tone: 'error',
        message: 'Paste a GitHub token before publishing directly.',
      });
      return;
    }

    setPublishing(true);
    setCommitUrl('');
    setStatus({ tone: 'info', message: 'Committing to GitHub...' });

    try {
      const result = await publishCollectionItem(
        paths[collection],
        item,
        originalSlug,
        token.trim()
      );
      storeToken(token);
      setCommitUrl(result.commitUrl || '');
      setStatus({
        tone: 'success',
        message: `${
          result.action === 'created' ? 'Created' : 'Updated'
        } ${item.slug}. GitHub Actions will build and deploy the site from ${GITHUB_BRANCH}.`,
      });
      onPublished(result);
    } catch (error) {
      if (error instanceof GitHubError) {
        if (error.status === 401) {
          setStatus({
            tone: 'error',
            message:
              'Token rejected. Create a new token with Contents: Read and write access.',
          });
        } else if (error.status === 403) {
          setStatus({
            tone: 'error',
            message:
              'GitHub accepted the token but denied the write. Check repository access and Contents permissions.',
          });
        } else if (error.status === 404) {
          setStatus({
            tone: 'error',
            message:
              'Repository or data file not found. Check that the token can access moufatmi/p and that the data file exists.',
          });
        } else {
          setStatus({
            tone: 'error',
            message: `GitHub error: ${error.message}`,
          });
        }
      } else {
        setStatus({
          tone: 'error',
          message:
            'Publish failed. The network or GitHub API may be unavailable. Use Copy JSON as a fallback.',
        });
      }
    } finally {
      setPublishing(false);
    }
  };

  const copyJson = async () => {
    await navigator.clipboard.writeText(JSON.stringify(item, null, 2));
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6">
      <div className="mb-5 flex items-start justify-between gap-3">
        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-gray-900">
            Publish directly
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-gray-500">
            Commits to{' '}
            <span className="font-mono text-gray-700">
              {GITHUB_OWNER}/{GITHUB_REPO}
            </span>{' '}
            on <span className="font-mono text-gray-700">{GITHUB_BRANCH}</span>
            , then triggers the Pages deploy.
          </p>
        </div>
        <GitBranch className="h-5 w-5 shrink-0 text-gray-400" />
      </div>

      <div className="mb-4">
        <label
          className="mb-1.5 block text-sm font-medium text-gray-700"
          htmlFor="github-token"
        >
          GitHub personal access token
        </label>
        <div className="flex items-center rounded-lg border border-gray-300 focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-500">
          <input
            id="github-token"
            type={showToken ? 'text' : 'password'}
            value={token}
            onChange={(event) => setToken(event.target.value)}
            placeholder="github_pat_... or ghp_..."
            autoComplete="off"
            spellCheck={false}
            className="w-full rounded-lg border-0 bg-transparent px-4 py-2.5 font-mono text-sm outline-none"
          />
          <button
            type="button"
            onClick={() => setShowToken((current) => !current)}
            className="mr-1 rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
            aria-label={showToken ? 'Hide token' : 'Show token'}
          >
            {showToken ? (
              <EyeOff className="h-4 w-4" />
            ) : (
              <Eye className="h-4 w-4" />
            )}
          </button>
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px] text-gray-400">
          <a
            href="https://github.com/settings/tokens/new?scopes=repo&description=moussab.com%20content%20studio"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-indigo-600 hover:text-indigo-800"
          >
            Create a classic token
            <ExternalLink className="h-3 w-3" />
          </a>
          <span>or</span>
          <a
            href="https://github.com/settings/personal-access-tokens/new"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-indigo-600 hover:text-indigo-800"
          >
            fine-grained token
            <ExternalLink className="h-3 w-3" />
          </a>
          <span>· Contents: read & write</span>
        </div>
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={saveToken}
          className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs font-semibold text-gray-700 transition-colors hover:border-gray-300 hover:bg-gray-50"
        >
          Save token
        </button>
        <button
          type="button"
          onClick={testConnection}
          disabled={testing}
          className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs font-semibold text-gray-700 transition-colors hover:border-gray-300 hover:bg-gray-50 disabled:cursor-wait disabled:opacity-60"
        >
          {testing ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <ShieldCheck className="h-3.5 w-3.5" />
          )}
          Test connection
        </button>
        {token && (
          <button
            type="button"
            onClick={forgetToken}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-rose-600 transition-colors hover:bg-rose-50"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Forget
          </button>
        )}
      </div>

      <div className={`mb-4 rounded-lg border px-3 py-2.5 text-xs leading-relaxed ${statusClasses[status.tone]}`}>
        {status.message}
        {commitUrl && (
          <a
            href={commitUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 flex items-center gap-1 font-semibold underline"
          >
            View commit
            <ExternalLink className="h-3 w-3" />
          </a>
        )}
      </div>

      <button
        type="button"
        onClick={handlePublish}
        disabled={publishing}
        className="mb-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-100 transition-all hover:bg-indigo-700 disabled:cursor-wait disabled:opacity-60"
      >
        {publishing ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <UploadCloud className="h-4 w-4" />
        )}
        {publishing ? 'Publishing...' : 'Publish directly'}
      </button>

      {!canPublish && (
        <p className="mb-2 text-xs text-amber-600">{validationMessage}</p>
      )}

      <button
        type="button"
        onClick={copyJson}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-xs font-semibold text-gray-600 transition-colors hover:border-gray-300 hover:bg-gray-50"
      >
        {copied ? (
          <Check className="h-3.5 w-3.5 text-emerald-600" />
        ) : (
          <Copy className="h-3.5 w-3.5" />
        )}
        {copied ? 'Code copied' : 'Copy Code (JSON)'}
      </button>

      <p className="mt-3 text-[10px] leading-relaxed text-gray-400">
        The token stays in this browser&apos;s localStorage. Anyone with access
        to this browser profile or the token can write to the repository. Use a
        fine-grained token limited to this repo and revoke it when finished.
      </p>
    </div>
  );
};

export default PublishPanel;
