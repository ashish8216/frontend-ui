import { Head, usePage } from '@inertiajs/react';
import type { PageProps, SEOProps } from '@/types/pageProps';

export default function SEO({ title, description, image, url, type = 'website' }: SEOProps) {
    // ✅ Correct typing without 'any'
    const { seo } = usePage<PageProps>().props;

    const metaTitle = title ?? seo?.title ?? 'Agriculture Nepal';
    const metaDescription = description ?? seo?.description ?? 'Find A to Z agriculture products in Nepal.';
    const metaImage = image ?? seo?.image ?? '/IMG_0887.PNG';
    const metaUrl = url ?? seo?.url ?? window.location.href;
    const metaType = type ?? seo?.type ?? 'website';

    return (
        <Head title={metaTitle}>
            <meta name="description" content={metaDescription} />

            {/* Open Graph */}
            <meta property="og:title" content={metaTitle} />
            <meta property="og:description" content={metaDescription} />
            <meta property="og:type" content={metaType} />
            <meta property="og:url" content={metaUrl} />
            <meta property="og:image" content={metaImage} />

            {/* Twitter */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={metaTitle} />
            <meta name="twitter:description" content={metaDescription} />
            <meta name="twitter:image" content={metaImage} />
        </Head>
    );
}
