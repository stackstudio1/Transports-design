export type PageId = 'home' | 'fleet' | 'routes' | 'services' | 'airport' | 'about' | 'contact';

export interface NavItem {
  id: PageId;
  label: string;
  href: string;
}

export const NAV_PAGES: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'fleet', label: 'Fleet', href: '#fleet' },
  { id: 'routes', label: 'Routes', href: '#routes' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'airport', label: 'Airport', href: '#airport' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];
