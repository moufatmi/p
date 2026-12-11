import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  BookOpen,
  ExternalLink,
  FlaskConical,
  PenLine,
  Sparkles,
} from 'lucide-react';
import Seo from '../components/Seo';
import AdminGate from '../components/admin/AdminGate';
import InsightsFields from '../components/admin/InsightsFields';
import LabFields from '../components/admin/LabFields';
import MarkdownEditor from '../components/admin/MarkdownEditor';
import PublishPanel from '../components/admin/PublishPanel';
import {
  draftToInsight,
  draftToLabItem,
  emptyInsightDraft,
  emptyLabDraft,
  insightToDraft,
  labToDraft,
  type InsightDraft,
  type LabDraft,
} from '../components/admin/adminTypes';
import { insights, type InsightPost } from '../data/insights';
import { labItems, type LabItem } from '../data/labItems';
import {
  estimateReadTime,
  isSafeExternalUrl,
  normalizeTags,
} from '../lib/content';

type AdminTab = 'insights' | 'lab';

const InsightsAdminPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AdminTab>('insights');
  const [existingInsights, setExistingInsights] =
    useState<InsightPost[]>(insights);
  const [existingLabItems, setExistingLabItems] = useState<LabItem[]>(labItems);
  const [insightDraft, setInsightDraft] =
    useState<InsightDraft>(emptyInsightDraft);
  const [labDraft, setLabDraft] = useState<LabDraft>(emptyLabDraft);
  const [editingInsightSlug, setEditingInsightSlug] = useState<string | null>(
    null
  );
  const [editingLabSlug, setEditingLabSlug] = useState<string | null>(null);

  const currentInsight = useMemo(
    () => draftToInsight(insightDraft),
    [insightDraft]
  );
  const currentLabItem = useMemo(
    () => draftToLabItem(labDraft),
    [labDraft]
  );

  const insightTags = normalizeTags(insightDraft.tags);
  const labTags = normalizeTags(labDraft.tags);

  const insightValidation = !insightDraft.title.trim()
    ? 'Add a title.'
    : !insightDraft.slug.trim()
      ? 'Add a slug.'
      : !insightDraft.description.trim()
        ? 'Add a description.'
        : !insightDraft.content.trim()
          ? 'Write the article content.'
          : !insightDraft.date
            ? 'Choose a date.'
            : '';

  const labValidation = !labDraft.title.trim()
    ? 'Add a title.'
    : !labDraft.slug.trim()
      ? 'Add a slug.'
      : !labDraft.description.trim()
        ? 'Add a description.'
        : !labDraft.content.trim()
          ? 'Write the resource content.'
          : !labDraft.date
            ? 'Choose a date.'
            : !isSafeExternalUrl(labDraft.externalUrl)
              ? 'Fix the external reference URL.'
              : !isSafeExternalUrl(labDraft.downloadUrl)
                ? 'Fix the download URL.'
                : '';

  const canPublishInsight = !insightValidation;
  const canPublishLab = !labValidation;

  const loadInsight = (post: InsightPost) => {
    setInsightDraft(insightToDraft(post));
    setEditingInsightSlug(post.slug);
    setActiveTab('insights');
  };

  const loadLabItem = (item: LabItem) => {
    setLabDraft(labToDraft(item));
    setEditingLabSlug(item.slug);
    setActiveTab('lab');
  };

  const newInsight = () => {
    setInsightDraft(emptyInsightDraft());
    setEditingInsightSlug(null);
  };

  const newLabItem = () => {
    setLabDraft(emptyLabDraft());
    setEditingLabSlug(null);
  };

  const handleInsightPublished = () => {
    setExistingInsights((previous) => {
      const lookup = editingInsightSlug || currentInsight.slug;
      const index = previous.findIndex((post) => post.slug === lookup);

      if (index >= 0) {
        const next = [...previous];
        next[index] = currentInsight;
        return next.sort((a, b) => b.date.localeCompare(a.date));
      }

      return [currentInsight, ...previous].sort((a, b) =>
        b.date.localeCompare(a.date)
      );
    });
    setEditingInsightSlug(currentInsight.slug);
  };

  const handleLabPublished = () => {
    setExistingLabItems((previous) => {
      const lookup = editingLabSlug || currentLabItem.slug;
      const index = previous.findIndex((item) => item.slug === lookup);

      if (index >= 0) {
        const next = [...previous];
        next[index] = currentLabItem;
        return next.sort((a, b) => b.date.localeCompare(a.date));
      }

      return [currentLabItem, ...previous].sort((a, b) =>
        b.date.localeCompare(a.date)
      );
    });
    setEditingLabSlug(currentLabItem.slug);
  };

  return (
    <>
      <Seo
        title="Content Studio — Moussab Fatmi"
        description="Private content studio for publishing Insights and Lab resources."
        path="/#/m-vault"
        noindex
      />

      <AdminGate>
        <div className="min-h-screen bg-gray-100 pb-16 pt-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-4">
                  <Link
                    to="/insights"
                    className="mt-1 text-gray-400 transition-colors hover:text-gray-600"
                    aria-label="Back to Insights"
                  >
                    <ArrowLeft className="h-5 w-5" />
                  </Link>
                  <div>
                    <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wide text-indigo-700">
                      <Sparkles className="h-3 w-3" />
                      Private content studio
                    </div>
                    <h1 className="text-2xl font-extrabold text-gray-900">
                      Write once. Publish to the site.
                    </h1>
                    <p className="mt-1 max-w-xl text-sm leading-relaxed text-gray-500">
                      Manage Insights and the Lab, then commit directly to
                      GitHub or use the JSON fallback.
                    </p>
                  </div>
                </div>

                <a
                  href="/admin/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-xs font-semibold text-gray-600 transition-colors hover:border-gray-300 hover:text-gray-900"
                >
                  Alternative: Sveltia CMS
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="mb-6 flex flex-wrap gap-2 rounded-xl border border-gray-200 bg-white p-1.5">
                <button
                  type="button"
                  onClick={() => setActiveTab('insights')}
                  className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
                    activeTab === 'insights'
                      ? 'bg-gray-900 text-white'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <PenLine className="h-4 w-4" />
                  Insights
                  <span
                    className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                      activeTab === 'insights'
                        ? 'bg-white/15 text-white'
                        : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    {existingInsights.length}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('lab')}
                  className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
                    activeTab === 'lab'
                      ? 'bg-gray-900 text-white'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <FlaskConical className="h-4 w-4" />
                  The Lab
                  <span
                    className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                      activeTab === 'lab'
                        ? 'bg-white/15 text-white'
                        : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    {existingLabItems.length}
                  </span>
                </button>
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                <div className="space-y-4 lg:col-span-1">
                  {activeTab === 'insights' ? (
                    <InsightsFields
                      draft={insightDraft}
                      onChange={setInsightDraft}
                      existing={existingInsights}
                      editingSlug={editingInsightSlug}
                      onSelectExisting={loadInsight}
                      onNew={newInsight}
                    />
                  ) : (
                    <LabFields
                      draft={labDraft}
                      onChange={setLabDraft}
                      existing={existingLabItems}
                      editingSlug={editingLabSlug}
                      onSelectExisting={loadLabItem}
                      onNew={newLabItem}
                    />
                  )}

                  <PublishPanel
                    collection={activeTab}
                    item={
                      activeTab === 'insights'
                        ? currentInsight
                        : currentLabItem
                    }
                    originalSlug={
                      activeTab === 'insights'
                        ? editingInsightSlug
                        : editingLabSlug
                    }
                    canPublish={
                      activeTab === 'insights'
                        ? canPublishInsight
                        : canPublishLab
                    }
                    validationMessage={
                      activeTab === 'insights'
                        ? insightValidation
                        : labValidation
                    }
                    onPublished={
                      activeTab === 'insights'
                        ? handleInsightPublished
                        : handleLabPublished
                    }
                  />

                  <div className="rounded-xl border border-indigo-100 bg-indigo-50 p-5">
                    <h3 className="mb-2 flex items-center gap-2 text-sm font-bold text-indigo-900">
                      <BookOpen className="h-4 w-4" />
                      How direct publishing works
                    </h3>
                    <ol className="list-inside list-decimal space-y-1.5 text-xs leading-relaxed text-indigo-800">
                      <li>The token is checked against your repository.</li>
                      <li>The latest JSON file is fetched with its SHA.</li>
                      <li>The item is created or updated, then committed to main.</li>
                      <li>The GitHub Actions workflow builds and deploys.</li>
                    </ol>
                    <p className="mt-3 text-[11px] leading-relaxed text-indigo-700/80">
                      The JSON fallback is below the publish button. Sveltia CMS
                      at <code className="rounded bg-indigo-100 px-1">/admin/</code>{' '}
                      edits the same files with a visual interface.
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-2">
                  <MarkdownEditor
                    content={
                      activeTab === 'insights'
                        ? insightDraft.content
                        : labDraft.content
                    }
                    onChange={(content) =>
                      activeTab === 'insights'
                        ? setInsightDraft((current) => ({ ...current, content }))
                        : setLabDraft((current) => ({ ...current, content }))
                    }
                    title={
                      activeTab === 'insights'
                        ? insightDraft.title
                        : labDraft.title
                    }
                    description={
                      activeTab === 'insights'
                        ? insightDraft.description
                        : labDraft.description
                    }
                    date={
                      activeTab === 'insights'
                        ? insightDraft.date
                        : labDraft.date
                    }
                    readTime={
                      activeTab === 'insights'
                        ? estimateReadTime(insightDraft.content)
                        : estimateReadTime(labDraft.content)
                    }
                    tags={activeTab === 'insights' ? insightTags : labTags}
                    jsonValue={
                      activeTab === 'insights'
                        ? currentInsight
                        : currentLabItem
                    }
                    previewBadge={
                      activeTab === 'insights' ? 'Insight' : labDraft.type
                    }
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </AdminGate>
    </>
  );
};

export default InsightsAdminPage;
