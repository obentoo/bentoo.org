import type { Strings } from './types';

export const strings = {
  subscribePlaceholder: 'your@email.com',
  subscribeButton: 'notify me',
  successMsg: 'Check your inbox to confirm.',
  errorMsg: 'Please try again in a moment.',
  privacyConsent: 'By subscribing you agree to our privacy policy',
  privacyLinkLabel: 'privacy',
  languageToggleLabel: 'en',
  footerCopyright: 'handcrafted, source-first · © 2026 obentoo.org',
  privacyPageTitle: 'Privacy',
  privacyPageBody: `Bentoo respects your privacy and collects only the minimum data needed to announce the launch.

What we collect. If you submit your email via the subscribe form, that email is sent directly to Buttondown, our email list provider. We also receive anonymous, aggregated pageview counts from Cloudflare Web Analytics (no IP storage, no cross-site tracking, no cookies).

Purpose. Your email is used solely to notify you when Bentoo launches. Anonymous pageview counts help us understand which variants resonate.

Retention. Buttondown retains your email until you unsubscribe via the one-click link in every email. Cloudflare Web Analytics retains only aggregated counters, never personal data.

localStorage. This site uses two localStorage keys on your device, never synced to a server: "bentoo-variant" (the visual variant assigned to your session, with a 24-hour TTL) and "bentoo-lang" (your language preference, with a 24-hour TTL). You can clear them at any time via your browser's site-data controls.

Contact. For data access, deletion, or any privacy request, write to contact@obentoo.org.`,
  notFoundTitle: 'Not found',
  notFoundBody: 'This page does not exist — return to the landing.',
  notFoundBackLabel: '← back to the landing',
  shuffleAria: 'shuffle homepage variant',
  shuffleTip: 'shuffle theme',
  languageMenuLabel: 'switch language',
  noscriptVariantsHint: 'JavaScript disabled. Please visit one of:',
  loaderAriaLabel: 'loading',
  indexTitle: 'bentoo — loading',
  indexDescription: 'Bentoo is a user-friendly Stage5 of Gentoo Linux.',
  privacyPageDescription:
    'How Bentoo handles your data on the pre-launch site.',
  backLink: '← back',
  noticesTitle: 'Notices',
  noticesIntro: 'Security advisories, releases and news for Bentoo, most recently updated first.',
  noticeType_security: 'Security',
  noticeType_release: 'Release',
  noticeType_news: 'News',
  noticeType_announcement: 'Announcement',
  noticeSeverity_info: 'Info',
  noticeSeverity_warning: 'Warning',
  noticeSeverity_critical: 'Critical',
  noticeAffects: 'Affected packages',
  noticePublished: 'Published',
  noticeUpdated: 'Updated',
  noticesEmpty: 'No notices yet.',
  noticesFeedLinks: 'Follow the notices feed:',
  downloadTitle: 'Download',
  downloadIntro: 'Live images of Bentoo: they boot from a USB stick and run without installing anything.',
  downloadRelease: 'Release',
  downloadButton: 'Download',
  downloadFlavor_minimal: 'Text console only, for servers, rescue and hand-made installs.',
  downloadFlavor_kde: 'A complete desktop with KDE Plasma on Wayland.',
  downloadFlavor_gnome: 'A complete desktop with GNOME on Wayland.',
  downloadFlavor_wm: 'Lightweight Wayland window managers.',
  downloadRequirements: 'Requires a 64-bit x86-64-v3 processor (Intel Haswell, AMD Zen or newer). Starts on BIOS and UEFI.',
  downloadResumeTitle: 'If the download stops',
  downloadResumeBody: 'The images are large. This command continues from where it stopped:',
  downloadVerifyTitle: 'Verify the download',
  downloadVerifyBody: 'Run these commands in the folder of the image. The signature must be good and the image must be reported as OK:',
  downloadFingerprint: 'The signing key must have this fingerprint:',
  downloadWriteTitle: 'Write it to a USB stick',
  downloadWriteBody: 'Replace /dev/sdX with your USB stick. Everything on it is erased, so check the name with lsblk first:',
} as const satisfies Strings;
