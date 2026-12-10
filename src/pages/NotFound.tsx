import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, Terminal } from 'lucide-react';
import { Button } from '@/components/ui/button';

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      '404 Error: User attempted to access non-existent route:',
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#050705] px-6 text-[#F8FAFC]">
      <div className="max-w-md rounded-2xl border border-white/10 bg-[#0A0E0A] p-8 text-center shadow-card-dark">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-[#B4F72E]/35 bg-[#B4F72E]/10 text-[#B4F72E]">
          <Terminal className="h-6 w-6" />
        </div>
        <p className="font-mono text-xs uppercase tracking-widest text-[#B4F72E]">
          Error 404
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-50">
          Page not found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
          The route{' '}
          <code className="rounded bg-zinc-900 px-1.5 py-0.5 font-mono text-xs text-zinc-200">
            {location.pathname}
          </code>{' '}
          does not exist on this portfolio.
        </p>
        <Button
          asChild
          className="mt-6 bg-[#B4F72E] font-semibold text-[#050705] hover:bg-[#c6ff4d]"
        >
          <Link to="/">
            <ArrowLeft className="h-4 w-4" />
            Return to Portfolio
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
