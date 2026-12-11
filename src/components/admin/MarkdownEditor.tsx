import React, { useRef, useState } from 'react';
import {
  Bold,
  Check,
  Code2,
  Copy,
  Eye,
  Heading2,
  Italic,
  Link2,
  List,
  Quote,
  Type,
} from 'lucide-react';
import MarkdownContent from '../MarkdownContent';

type EditorTab = 'write' | 'preview' | 'json';

type MarkdownEditorProps = {
  content: string;
  onChange: (value: string) => void;
  title: string;
  description: string;
  date: string;
  readTime: string;
  tags: string[];
  jsonValue: unknown;
  previewBadge?: string;
};

const tabs: Array<{ id: EditorTab; label: string; icon: React.ElementType }> = [
  { id: 'write', label: 'Write', icon: Type },
  { id: 'preview', label: 'Preview', icon: Eye },
  { id: 'json', label: 'JSON', icon: Code2 },
];

const MarkdownEditor: React.FC<MarkdownEditorProps> = ({
  content,
  onChange,
  title,
  description,
  date,
  readTime,
  tags,
  jsonValue,
  previewBadge,
}) => {
  const [activeTab, setActiveTab] = useState<EditorTab>('write');
  const [copied, setCopied] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const insert = (
    before: string,
    after = '',
    placeholder = 'text'
  ) => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selected = content.slice(start, end) || placeholder;
    const next =
      content.slice(0, start) + before + selected + after + content.slice(end);

    onChange(next);

    requestAnimationFrame(() => {
      textarea.focus();
      textarea.setSelectionRange(
        start + before.length,
        start + before.length + selected.length
      );
    });
  };

  const copyJson = async () => {
    await navigator.clipboard.writeText(JSON.stringify(jsonValue, null, 2));
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const toolbar = [
    {
      label: 'Heading',
      icon: Heading2,
      action: () => insert('## ', '', 'Section title'),
    },
    {
      label: 'Bold',
      icon: Bold,
      action: () => insert('**', '**', 'bold text'),
    },
    {
      label: 'Italic',
      icon: Italic,
      action: () => insert('*', '*', 'italic text'),
    },
    {
      label: 'List',
      icon: List,
      action: () => insert('- ', '', 'list item'),
    },
    {
      label: 'Link',
      icon: Link2,
      action: () => insert('[', '](https://)', 'link text'),
    },
    {
      label: 'Quote',
      icon: Quote,
      action: () => insert('> ', '', 'quoted idea'),
    },
    {
      label: 'Inline code',
      icon: Code2,
      action: () => insert('`', '`', 'code'),
    },
  ];

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
      <div className="flex border-b border-gray-200">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`flex flex-1 items-center justify-center gap-2 px-4 py-3 text-sm font-medium transition-colors ${
              activeTab === tab.id
                ? 'border-b-2 border-indigo-600 bg-indigo-50/50 text-indigo-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <tab.icon className="h-4 w-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'write' && (
        <div>
          <div className="flex flex-wrap items-center gap-1 border-b border-gray-100 bg-gray-50 px-4 py-2">
            {toolbar.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={item.action}
                className="rounded-lg p-2 text-gray-600 transition-colors hover:bg-gray-200"
                title={item.label}
                aria-label={item.label}
              >
                <item.icon className="h-4 w-4" />
              </button>
            ))}
            <span className="ml-auto font-mono text-[10px] uppercase tracking-wide text-gray-400">
              Markdown enabled
            </span>
          </div>
          <textarea
            ref={textareaRef}
            value={content}
            onChange={(event) => onChange(event.target.value)}
            placeholder={`## Your first section\n\nWrite the idea clearly. Use short paragraphs, concrete examples, and one useful framework.\n\n- A principle\n- A practice\n- A question to keep`}
            className="min-h-[520px] w-full resize-y px-6 py-5 font-mono text-sm leading-relaxed text-gray-800 outline-none"
          />
        </div>
      )}

      {activeTab === 'preview' && (
        <div className="p-8">
          {title ? (
            <>
              <div className="mb-4 flex flex-wrap items-center gap-2">
                {previewBadge && (
                  <span className="rounded-full border border-emerald-100 bg-emerald-50 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wide text-emerald-700">
                    {previewBadge}
                  </span>
                )}
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-indigo-50 px-2 py-1 font-mono text-[10px] text-indigo-600"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <h1 className="mb-3 text-3xl font-extrabold text-gray-900">
                {title}
              </h1>
              <p className="mb-8 text-sm text-gray-500">
                {date} · {readTime}
              </p>
              {description && (
                <p className="mb-8 text-lg leading-relaxed text-gray-600">
                  {description}
                </p>
              )}
              <MarkdownContent content={content} />
            </>
          ) : (
            <div className="py-20 text-center">
              <p className="text-gray-400">
                Fill in the title and content to see a preview.
              </p>
            </div>
          )}
        </div>
      )}

      {activeTab === 'json' && (
        <div className="relative">
          <div className="absolute right-4 top-4 z-10">
            <button
              type="button"
              onClick={copyJson}
              className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium shadow-sm transition-all ${
                copied
                  ? 'bg-emerald-600 text-white'
                  : 'bg-indigo-600 text-white hover:bg-indigo-700'
              }`}
            >
              {copied ? (
                <Check className="h-4 w-4" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
              {copied ? 'Copied!' : 'Copy JSON'}
            </button>
          </div>
          <pre className="min-h-[400px] overflow-x-auto bg-gray-50 p-6 text-sm font-mono leading-relaxed text-gray-800">
            {JSON.stringify(jsonValue, null, 2)}
          </pre>
          <p className="border-t border-gray-100 px-6 py-3 text-xs text-gray-500">
            Fallback: paste this object at the top of the <code>items</code>{' '}
            array in the matching data file, then commit and push.
          </p>
        </div>
      )}
    </div>
  );
};

export default MarkdownEditor;
