export interface NavItem {
  label: string;
  path: string;
  isDistinct?: boolean;
}

export const SITE = {
  photographerName: 'Danson Mwangi',
  roleSubtitle: 'WILDLIFE PHOTOGRAPHER & FIELD GUIDE',
  printCollectionName: 'Rift Valley Editions',
  location: 'Laikipia & Maasai Mara, Kenya',
  email: 'studio@dansonmwangi.example',
  instagramHandle: '@dansonmwangijnr',
  instagramUrl: 'https://www.instagram.com/dansonmwangijnr/',
  shortBio:
    'Kenyan wildlife photographer and independent field guide documenting East Africa’s wild spaces through patient observation and natural history storytelling.',
  copyrightYear: '2026',
  navItems: [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Portfolio', path: '/portfolio' },
    { label: 'Journal', path: '/journal' },
    { label: 'Field Notes', path: '/field-notes' },
    { label: 'Print Shop', path: '/prints', isDistinct: true },
    { label: 'Contact', path: '/contact' },
  ] as NavItem[],
};
