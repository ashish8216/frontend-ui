// =======================
// PageProps & SEO

// =======================
export type PageProps = {
    appName: string;
    seo: SEOProps;
};

export type SEOProps = {
    title?: string;
    description?: string;
    image?: string;
    url?: string;
    type?: 'website' | 'product' | 'article';
};
