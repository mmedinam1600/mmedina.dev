'use client';

import { useTranslations } from 'next-intl';
import { useEffect } from 'react';
import { Link } from "@/i18n/navigation";

// Puedes usar un icono SVG bonito para el error
const ErrorIcon = () => (
    <svg width="64" height="64" fill="none" viewBox="0 0 64 64" className="mx-auto mb-6">
        <circle cx="32" cy="32" r="32" fill="#F87171" fillOpacity="0.1"/>
        <path d="M32 18v18" stroke="#F87171" strokeWidth="3" strokeLinecap="round"/>
        <circle cx="32" cy="44" r="2.5" fill="#F87171"/>
    </svg>
);

type Props = {
    error: Error;
    reset(): void;
};

export default function Error({ error, reset }: Props) {
    const t = useTranslations('Error');

    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <div className="min-h-[100vh] flex flex-col items-center justify-center text-center px-4 bg-white">
            <ErrorIcon/>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{t('title')}</h1>
            <p className="text-lg text-gray-600 mb-6">{t('description')}</p>
            <div className="flex flex-row items-center justify-center w-full gap-5">
                <button
                    className="px-6 py-2 rounded-xl bg-green-600 text-white font-bold shadow hover:bg-green-700 transition cursor-pointer"
                    onClick={reset}
                    type="button"
                >
                    {t('retry')}
                </button>
                <Link href='/' className="px-6 py-2 rounded-xl border border-green-600 text-green-600 font-bold shadow hover:bg-green-100 transition">
                    {t('return_home')}
                </Link>
            </div>
        </div>
    );
}