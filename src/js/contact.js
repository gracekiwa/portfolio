/**
 * Section « Me contacter » (données : src/data/contact.json).
 * Cartes e-mail, téléphone, WhatsApp et Instagram : toute la carte ouvre l'application
 * (mailto:, tel:, conversation WhatsApp wa.me, profil Instagram).
 */
import { esc, reveal } from './utils.js';
import contact from '../data/contact.json';
import { t } from './i18n.js';

export const ICONS = {
  email: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5.5" width="18" height="13" rx="2" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="m3.8 6.6 8.2 6.3 8.2-6.3" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
  phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.2 3.5h2.4l1.5 4.2-2 1.4a11.5 11.5 0 0 0 5.8 5.8l1.4-2 4.2 1.5v2.4a2 2 0 0 1-2.2 2A15.8 15.8 0 0 1 5.2 5.7a2 2 0 0 1 2-2.2Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',
  whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.3 19.7 5.4 16a8.3 8.3 0 1 1 3 2.9Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M9.3 8.2c.2-.4.5-.4.8-.4h.4l.9 2.1-.7.9a5.6 5.6 0 0 0 2.6 2.6l.9-.7 2.1.9v.4c0 .3-.1.7-.4.9-.5.4-1.3.6-2.2.3a8 8 0 0 1-4.6-4.6c-.3-.9-.1-1.8.3-2.2Z" fill="currentColor"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor"/></svg>',
};

const digits = (n) => (n || '').replace(/\D/g, '');

/** Moyens de contact (utilisés aussi par le menu mobile). external : s'ouvre dans un nouvel onglet. */
export const CONTACTS = [
  { key: 'email', label: t('contact.email'), value: contact.email, href: `mailto:${contact.email}`, action: t('contact.emailAction') },
  { key: 'phone', label: t('contact.phone'), value: contact.phoneDisplay || contact.phone, href: `tel:${contact.phone}`, action: t('contact.phoneAction') },
  { key: 'whatsapp', label: t('contact.whatsapp'), value: contact.whatsapp && (contact.whatsappDisplay || contact.whatsapp), href: `https://wa.me/${digits(contact.whatsapp)}`, action: t('contact.whatsappAction'), external: true },
  { key: 'instagram', label: t('contact.instagram'), value: contact.instagram && `@${contact.instagram}`, href: `https://www.instagram.com/${encodeURIComponent(contact.instagram || '')}/`, action: t('contact.instagramAction'), external: true },
].filter((c) => c.value);

/** Attributs d'un lien externe (nouvel onglet, sans accès à la page d'origine). */
export const linkAttrs = (c) => (c.external ? ' target="_blank" rel="noopener noreferrer"' : '');

export function initContact({ reduced }) {
  const list = document.querySelector('.contact-list');
  list.innerHTML = CONTACTS.map((c) => `
    <li class="contact-card">
      <span class="contact-icon">${ICONS[c.key]}</span>
      <span class="contact-label">${c.label}</span>
      <span class="contact-value" translate="no">${esc(c.value)}</span>
      <a class="contact-link" href="${esc(c.href)}"${linkAttrs(c)} aria-label="${c.action} ${esc(c.value)}"></a>
    </li>`).join('');

  document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
  if (!reduced) reveal(list, list.querySelectorAll('.contact-card'), { step: 120 });
}
