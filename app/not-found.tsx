import Link from 'next/link';
import { ArrowRight, Search } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] flex flex-col items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="relative z-10 text-center max-w-lg">
        <div className="w-24 h-24 mx-auto mb-8 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center">
          <Search className="w-10 h-10 text-gold" />
        </div>
        
        <h1 className="text-8xl font-display font-bold text-white mb-4">404</h1>
        <h2 className="text-2xl font-bold text-white mb-6">Page Not Found</h2>
        
        <p className="text-muted leading-relaxed mb-10">
          Looks like you're searching for something that doesn't exist. Let's get you back on track to dominating local search in Lahore.
        </p>
        
        <Link href="/" className="btn-primary inline-flex">
          Return Home <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    </div>
  );
}
