import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function NotFoundPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const {lng} = useParams()

  return (
    <>
      <main
        className="grid min-h-full place-items-center bg-white px-6 py-24 sm:py-32 lg:px-8"
        role="main"
        aria-labelledby="not-found-heading"
      >
        <div className="text-center">
          <p className="text-base font-semibold text-[#166534]">404</p>
          <h1
            id="not-found-heading"
            className="mt-8 text-3xl font-bold tracking-tight text-gray-900 sm:tePxt-5xl"
          >
            {t('notFoundPage.title')}
          </h1>
          <p className="mt-6 text-base leading-7 text-gray-600">
            {t('notFoundPage.message')}
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <button
              onClick={() => navigate(`/`)}
              className="rounded-md bg-[#166534] px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#45845d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              aria-label={t('notFoundPage.goHome')}
            >
              {t('notFoundPage.goHome')}
            </button>
          </div>
        </div>
      </main>
    </>
  );
}
