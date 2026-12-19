import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { activities } from '../../store/mockData';
import Collapse from '../Collapse';
import { Calendar, ChevronDown, ChevronUp } from 'lucide-react';

const PREVIEW_COUNT = 10;

const ActivitySection: React.FC = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.startsWith('zh') ? 'zh' : 'en';
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? activities : activities.slice(0, PREVIEW_COUNT);

  return (
    <section id="home" className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
        <span className="bg-blue-500 w-2 h-8 mr-3 rounded-full"></span>
        {t('sections.activity')}
      </h2>
      
      <div className="space-y-4">
        {visible.map((activity) => (
          <Collapse 
            key={activity.id}
            title={
              <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:gap-4">
                <span className="min-w-0 flex-1 text-gray-900 dark:text-white font-semibold">
                  {activity.title[lang] || activity.title.en}
                </span>
                <span className="flex shrink-0 items-center whitespace-nowrap text-sm font-normal text-gray-500 dark:text-gray-400 sm:pt-0.5">
                  <Calendar size={14} className="mr-1 shrink-0" />
                  {activity.date}
                </span>
              </div>
            }
          >
            {activity.papers ? (
              <div className="space-y-2">
                {activity.papers.map((paper, index) => (
                  <p key={index} className="text-gray-600 dark:text-gray-300">
                    {paper[lang] || paper.en}
                  </p>
                ))}
              </div>
            ) : (
              <p className="text-gray-600 dark:text-gray-300">
                {activity.description?.[lang] || activity.description?.en}
              </p>
            )}
          </Collapse>
        ))}
      </div>
      {activities.length > PREVIEW_COUNT && (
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

export default ActivitySection;
