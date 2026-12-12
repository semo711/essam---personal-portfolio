import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import type { Language } from '@/src/types';

interface DocumentMetaOptions {
  title: string;
  description: string;
  language: Language;
  canonicalPath?: string;
}

function upsertMeta(selector: string, attributeName: 'name' | 'property', key: string, content: string): void {
  let element = document.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attributeName, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function upsertLink(rel: string, href: string, hreflang?: string): void {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let link = document.querySelector<HTMLLinkElement>(selector);
  if (!link) {
    link = document.createElement('link');
    link.rel = rel;
    if (hreflang) link.hreflang = hreflang;
    document.head.appendChild(link);
  }
  link.href = href;
}

export function useDocumentMeta({ title, description, language, canonicalPath }: DocumentMetaOptions): void {
  const location = useLocation();

  useEffect(() => {
    document.title = title;

    const origin = window.location.origin;
    const currentPath = canonicalPath ?? location.pathname;
    const canonicalUrl = `${origin}${currentPath}`;

    upsertMeta('meta[name="description"]', 'name', 'description', description);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    upsertMeta('meta[property="og:locale"]', 'property', 'og:locale', language === 'ar' ? 'ar_YE' : 'en_US');
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);

    upsertLink('canonical', canonicalUrl);

    const strippedPath = currentPath.replace(/^\/(en|ar)/, '');
    upsertLink('alternate', `${origin}/en${strippedPath}`, 'en');
    upsertLink('alternate', `${origin}/ar${strippedPath}`, 'ar');
    upsertLink('alternate', `${origin}/en${strippedPath}`, 'x-default');
  }, [title, description, language, canonicalPath, location.pathname]);
}
