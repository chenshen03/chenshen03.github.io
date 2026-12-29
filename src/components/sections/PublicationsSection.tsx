import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { publications } from '../../store/mockData';
import Collapse from '../Collapse';
import { FileText, ExternalLink, Code, Play, ChevronDown, ChevronUp } from 'lucide-react';

const linkClass = 'inline-flex items-center px-3 py-1.5 text-sm font-medium text-gray-700 dark:text-gray-200 bg-gray-100 dark:bg-gray-700 rounded-md hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors';

const PREVIEW_COUNT = 5;

type LocalizedText = string | { en: string; zh: string };

const localizeText = (value: LocalizedText, lang: 'en' | 'zh'): string => {
  if (typeof value === 'string') return value;
  return value[lang] || value.en;
};

const prefetchVisibleFigures = () => {
  publications.slice(0, PREVIEW_COUNT).forEach((pub) => {
    if (!pub.image) return;
    const img = new Image();
    img.decoding = 'async';
    img.src = pub.image;
  });
};

const PublicationsSection: React.FC = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.startsWith('zh') ? 'zh' : 'en';
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? publications : publications.slice(0, PREVIEW_COUNT);

  useEffect(() => {
    let idleId = 0;
    let timeoutId = 0;
    if (typeof window.requestIdleCallback === 'function') {
      idleId = window.requestIdleCallback(prefetchVisibleFigures, { timeout: 2000 });
    } else {
      timeoutId = window.setTimeout(prefetchVisibleFigures, 200);
    }
    return () => {
      if (idleId) window.cancelIdleCallback(idleId);
      if (timeoutId) window.clearTimeout(timeoutId);
    };
  }, []);

  return (
    <section id="publications" className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
        <span className="bg-indigo-500 w-2 h-8 mr-3 rounded-full"></span>
        {t('sections.publications')}
      </h2>
      
      <div className="space-y-4">
        {visible.map((pub) => (
          <Collapse 
            key={pub.id}
            title={
              <div className="flex flex-col gap-1">
                <span className="text-gray-900 dark:text-white font-semibold text-lg leading-tight">
                  {pub.title[lang] || pub.title.en}
                </span>
                <div className="text-sm text-gray-500 dark:text-gray-400 font-normal">
                  {pub.authors}
                </div>
                <div className="text-sm text-blue-600 dark:text-blue-400 font-medium">
                  {localizeText(pub.conference, lang).replace(String(pub.year), '').trim()} · {pub.year}
                  {pub.role && <span> · {pub.role[lang] || pub.role.en}</span>}
                </div>
              </div>
            }
          >
            <div className="space-y-4">
              {/* @ts-ignore - image property might not exist on all items yet */}
              {pub.image && (
                <div className="mt-4 rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700">
                  <img 
                    src={pub.image} 
                    alt={lang === 'zh'
                      ? `${pub.title.zh || pub.title.en}的方法框架图`
                      : `Framework diagram of ${pub.title.en}`}
                    decoding="async"
                    className={pub.showFullFigure ? "w-full h-auto" : "w-full h-auto object-cover max-h-96"}
                  />
                </div>
              )}
              
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                <span className="font-semibold text-gray-900 dark:text-white mr-2">Abstract:</span>
                {pub.abstract[lang] || pub.abstract.en}
              </p>
              
              <div className="flex flex-wrap gap-3 pt-2">
                {'pdf' in pub.links && pub.links.pdf && (
                  <a href={pub.links.pdf} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    <FileText size={16} className="mr-2" /> PDF
                  </a>
                )}
                {'code' in pub.links && pub.links.code && (
                  <a href={pub.links.code} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    <Code size={16} className="mr-2" /> Code
                  </a>
                )}
                {'project' in pub.links && pub.links.project && (
                  <a href={pub.links.project} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    <ExternalLink size={16} className="mr-2" /> Project Page
                  </a>
                )}
                {'demo' in pub.links && pub.links.demo && (
                  <a href={pub.links.demo} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    <Play size={16} className="mr-2" /> Demo
                  </a>
                )}
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                {pub.tags.map((tag, idx) => (
                  <span key={idx} className="text-xs px-2 py-1 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-300 rounded border border-indigo-100 dark:border-indigo-800">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </Collapse>
        ))}
      </div>
      {publications.length > PREVIEW_COUNT && (
        <button
          type="button"
          onClick={() => setExpanded((open) => !open)}
          className="w-full py-2.5 inline-flex items-center justify-center gap-1 text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
        >
          {expanded ? t('sections.collapse') : t('sections.view_more')}
          {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
      )}
    </section>
  );
};

export default PublicationsSection;
