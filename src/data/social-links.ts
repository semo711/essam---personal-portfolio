import type { SocialLinkItem } from '@/src/types';

/**
 * Configurable contact & social channels.
 * Set environment variables (VITE_CONTACT_EMAIL, VITE_GITHUB_URL, VITE_LINKEDIN_URL, VITE_WHATSAPP_URL)
 * or replace the values below directly when publishing live personal profiles.
 */
const email = (import.meta.env.VITE_CONTACT_EMAIL as string | undefined) || '';
const githubUrl = (import.meta.env.VITE_GITHUB_URL as string | undefined) || '';
const linkedinUrl = (import.meta.env.VITE_LINKEDIN_URL as string | undefined) || '';
const whatsappUrl = (import.meta.env.VITE_WHATSAPP_URL as string | undefined) || '';

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'email',
    label: { en: 'Email', ar: 'البريد الإلكتروني' },
    handle: email || 'Configured via contact settings',
    href: email ? `mailto:${email}` : null,
    configured: Boolean(email),
    configurableHint: {
      en: 'Set VITE_CONTACT_EMAIL or update src/data/social-links.ts',
      ar: 'يمكن تفعيل البريد عبر VITE_CONTACT_EMAIL أو ملف social-links.ts',
    },
  },
  {
    id: 'github',
    label: { en: 'GitHub', ar: 'جيت هب (GitHub)' },
    handle: githubUrl ? githubUrl.replace(/^https?:\/\//, '') : 'Configurable profile link',
    href: githubUrl || null,
    configured: Boolean(githubUrl),
    configurableHint: {
      en: 'Set VITE_GITHUB_URL or update src/data/social-links.ts',
      ar: 'يمكن إضافة رابط GitHub عبر VITE_GITHUB_URL أو ملف social-links.ts',
    },
  },
  {
    id: 'linkedin',
    label: { en: 'LinkedIn', ar: 'لينكدإن (LinkedIn)' },
    handle: linkedinUrl ? linkedinUrl.replace(/^https?:\/\//, '') : 'Configurable profile link',
    href: linkedinUrl || null,
    configured: Boolean(linkedinUrl),
    configurableHint: {
      en: 'Set VITE_LINKEDIN_URL or update src/data/social-links.ts',
      ar: 'يمكن إضافة رابط LinkedIn عبر VITE_LINKEDIN_URL أو ملف social-links.ts',
    },
  },
  {
    id: 'whatsapp',
    label: { en: 'WhatsApp', ar: 'واتساب (اختياري)' },
    handle: whatsappUrl ? 'Direct Message' : 'Optional channel',
    href: whatsappUrl || null,
    configured: Boolean(whatsappUrl),
    configurableHint: {
      en: 'Optional — set VITE_WHATSAPP_URL when ready',
      ar: 'اختياري — يمكن تفعيله عبر VITE_WHATSAPP_URL عند الرغبة',
    },
  },
];
