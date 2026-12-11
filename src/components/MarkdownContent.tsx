import React, { useMemo } from 'react';
import { marked } from 'marked';
import { copy } from '../i18n/copy';

marked.setOptions({
  gfm: true,
  breaks: false,
});

type MarkdownContentProps = {
  content: string;
  className?: string;
  emptyState?: string;
};

const MarkdownContent: React.FC<MarkdownContentProps> = ({
  content,
  className = '',
  emptyState,
}) => {
  const html = useMemo(() => {
    if (!content.trim()) return '';
    return marked.parse(content, { async: false }) as string;
  }, [content]);

  if (!html) {
    return (
      <p className="italic text-gray-400">
        {emptyState || copy.en.common.nothingHere}
      </p>
    );
  }

  return (
    <div
      className={[
        'prose prose-lg prose-gray max-w-none',
        'prose-headings:font-bold prose-headings:text-gray-900',
        'prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4',
        'prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3',
        'prose-p:text-gray-700 prose-p:leading-relaxed prose-p:mb-6',
        'prose-strong:text-gray-900',
        'prose-ul:my-6 prose-ul:space-y-2 prose-ol:my-6 prose-ol:space-y-2',
        'prose-li:text-gray-700',
        'prose-a:text-indigo-600 prose-a:underline prose-a:decoration-indigo-300 hover:prose-a:decoration-indigo-600',
        'prose-blockquote:border-indigo-300 prose-blockquote:text-gray-600 prose-blockquote:not-italic',
        'prose-table:text-sm prose-th:text-gray-900 prose-td:text-gray-700',
        'prose-code:text-indigo-700 prose-code:bg-indigo-50 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:before:content-none prose-code:after:content-none',
        'prose-pre:bg-gray-950 prose-pre:text-gray-100 prose-pre:border prose-pre:border-gray-800',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

export default MarkdownContent;
