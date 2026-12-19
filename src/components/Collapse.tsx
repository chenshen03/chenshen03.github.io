import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface CollapseProps {
  title: React.ReactNode;
  children: React.ReactNode;
  trailing?: React.ReactNode;
  defaultOpen?: boolean;
  className?: string;
}

const Collapse: React.FC<CollapseProps> = ({ title, children, trailing, defaultOpen = false, className = '' }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const { t } = useTranslation();

  return (
    <div className={`border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden bg-white dark:bg-gray-800 shadow-sm transition-colors duration-300 ${className}`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-4 flex items-start gap-4 bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-700/50 transition-colors duration-200 text-left"
      >
        <div className="min-w-0 flex-1 font-medium text-gray-900 dark:text-gray-100 text-lg">{title}</div>
        <div className="flex shrink-0 items-center gap-3 pt-1 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
          {trailing}
          <span className="hidden sm:inline">
            {isOpen ? t('sections.collapse') : t('sections.view_more')}
          </span>
          {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial="collapsed"
            animate="open"
            exit="collapsed"
            variants={{
              open: { opacity: 1, height: 'auto' },
              collapsed: { opacity: 0, height: 0 }
            }}
            transition={{ duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] }}
          >
            <div className="px-6 py-4 border-t border-gray-100 dark:border-gray-700/50 text-gray-700 dark:text-gray-300">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Collapse;
