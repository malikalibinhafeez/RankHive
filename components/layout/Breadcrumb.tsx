import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbItem {
  name: string;
  href: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
  const allItems = [{ name: 'Home', href: '/' }, ...items];

  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm flex-wrap">
      {allItems.map((item, index) => (
        <div key={item.href} className="flex items-center gap-1.5">
          {index === 0 && <Home className="w-3.5 h-3.5 text-muted" />}
          {index < allItems.length - 1 ? (
            <>
              <Link href={item.href} className="text-muted hover:text-gold transition-colors">
                {item.name}
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-muted/40" />
            </>
          ) : (
            <span className="text-gold font-medium">{item.name}</span>
          )}
        </div>
      ))}
    </nav>
  );
}
