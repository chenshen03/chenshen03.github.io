import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const NotFound: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="container mx-auto px-4 py-24 max-w-xl text-center">
      <p className="text-sm font-semibold tracking-[0.25em] text-blue-600 dark:text-blue-400">404</p>
      <h1 className="mt-4 text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">
        {t('notFound.title')}
      </h1>
      <p className="mt-4 text-gray-600 dark:text-gray-300 leading-relaxed">
        {t('notFound.description')}
      </p>
      <Link
        to="/"
        className="inline-flex mt-8 px-5 py-2.5 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-medium hover:opacity-90 transition-opacity"
      >
        {t('notFound.home')}
      </Link>
    </div>
  );
};

export default NotFound;
