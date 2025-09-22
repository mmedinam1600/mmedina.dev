import { getTranslations, getLocale } from 'next-intl/server';

export default async function NotFound() {
    const locale = await getLocale();
    const t = await getTranslations({ locale, namespace: 'NotFound'});

    return (
        <html lang={locale} className={`h-full`} suppressHydrationWarning={true}>
            <body
                className={`antialiased h-full`}
                suppressHydrationWarning={true}
            >
                <h1>{t('title')} 404</h1>
            </body>
        </html>
    )
}