import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface MetaData {
  title: string;
  description: string;
  keywords?: string;
  ogImage?: string;
}

const DEFAULT_META: MetaData = {
  title: 'SiteBroker | Expert Website Remodeling & High-Performance Maintenance',
  description: 'We transform outdated business websites into high-performance sales engines. Professional remodeling and proactive maintenance for a simple, low yearly fee.',
  keywords: 'website remodeling, website maintenance, business website growth, high performance web, sitebroker',
  ogImage: '/og-image.png',
};

export const useSEO = (meta?: Partial<MetaData>) => {
  const { pathname } = useLocation();

  useEffect(() => {
    const { title, description, keywords, ogImage } = { ...DEFAULT_META, ...meta };

    // Update title
    const fullTitle = meta?.title ? `${meta.title} | SiteBroker` : title;
    document.title = fullTitle;

    // Update meta tags
    const updateMetaTag = (name: string, content: string, attr: 'name' | 'property' = 'name') => {
      let element = document.querySelector(`meta[${attr}="${name}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attr, name);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    updateMetaTag('description', description);
    updateMetaTag('keywords', keywords || '');
    updateMetaTag('og:title', title, 'property');
    updateMetaTag('og:description', description, 'property');
    updateMetaTag('og:image', ogImage || '', 'property');
    updateMetaTag('og:url', window.location.href, 'property');
    updateMetaTag('twitter:card', 'summary_large_image');
    updateMetaTag('twitter:title', title);
    updateMetaTag('twitter:description', description);
    updateMetaTag('twitter:image', ogImage || '');

  }, [pathname, meta]);
};
