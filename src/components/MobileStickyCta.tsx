import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';

export function MobileStickyCta() {
  const [formInView, setFormInView] = useState(false);

  useEffect(() => {
    const formSection = document.getElementById('start');
    if (!formSection || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setFormInView(entry.isIntersecting);
        });
      },
      { threshold: 0.08 }
    );

    observer.observe(formSection);
    return () => observer.disconnect();
  }, []);

  if (formInView) {
    return null;
  }

  return (
    <div className="fixed right-0 bottom-0 left-0 z-30 border-t border-[#DCE6F7] bg-white/95 px-4 py-2 backdrop-blur-md md:hidden">
      <a
        href="#start"
        className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#1D4ED8] px-5 py-2.5 text-[15px] font-semibold text-white shadow-sm transition-colors hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] active:scale-[0.98]"
      >
        <span>Start Your Website</span>
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </a>
    </div>
  );
}
