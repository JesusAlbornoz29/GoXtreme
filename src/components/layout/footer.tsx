import { Youtube, Facebook, Instagram } from 'lucide-react';
import Link from 'next/link';

const socialLinks = [
  {
    name: 'Instagram',
    icon: <Instagram className="h-6 w-6" />,
    url: 'https://instagram.com',
  },
  {
    name: 'TikTok',
    icon: (
      <svg
        className="h-6 w-6"
        fill="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-2.43.05-4.84-.94-6.37-2.96-2.2-2.95-2.2-6.82 0-9.78 1.53-2.01 3.8-3.12 6.09-3.26.03-1.54-.01-3.08.01-4.63.29-1.69 1.8-3.23 3.48-3.58Z" />
      </svg>
    ),
    url: 'https://tiktok.com',
  },
  {
    name: 'Facebook',
    icon: <Facebook className="h-6 w-6" />,
    url: 'https://facebook.com',
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border/40">
      <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} GoXtreme. Todos los derechos reservados.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <p className="text-sm font-semibold text-muted-foreground">Síguenos:</p>
            <div className="flex gap-2">
              {socialLinks.map((social) => (
                <Link
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-accent transition-colors"
                  aria-label={`Síguenos en ${social.name}`}
                >
                  {social.icon}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
