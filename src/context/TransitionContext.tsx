import React, { createContext, useCallback, useContext, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import gsap from 'gsap';

interface TransitionContextValue {
  navigateTo: (to: string) => void;
  isTransitioning: boolean;
}

const TransitionContext = createContext<TransitionContextValue>({
  navigateTo: () => {},
  isTransitioning: false,
});

export function usePageTransition() {
  return useContext(TransitionContext);
}

export const TransitionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isTransitioning, setIsTransitioning] = useState(false);
  const bannerRefs = useRef<(HTMLDivElement | null)[]>([]);

  const navigateTo = useCallback(
    (to: string) => {
      const targetPath = to.split('#')[0];
      if (targetPath === location.pathname + location.search && !to.includes('#')) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const banners = bannerRefs.current.filter(Boolean) as HTMLDivElement[];

      if (prefersReduced || banners.length === 0) {
        navigate(to);
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        return;
      }

      setIsTransitioning(true);
      const tl = gsap.timeline({
        onComplete: () => setIsTransitioning(false),
      });

      tl.set(banners, { yPercent: -100, pointerEvents: 'auto' })
        .to(banners, {
          yPercent: 0,
          duration: 0.34,
          stagger: 0.045,
          ease: 'power3.inOut',
        })
        .add(() => {
          navigate(to);
          window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        })
        .to(banners, {
          yPercent: 100,
          duration: 0.36,
          stagger: 0.045,
          delay: 0.05,
          ease: 'power3.inOut',
        })
        .set(banners, { yPercent: -100, pointerEvents: 'none' });
    },
    [location.pathname, location.search, navigate]
  );

  return (
    <TransitionContext.Provider value={{ navigateTo, isTransitioning }}>
      {children}
      {/* Yellow Panther signature 4-column curtain page transition */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[100] grid grid-cols-4 overflow-hidden"
      >
        {[0, 1, 2, 3].map((idx) => (
          <div
            key={idx}
            ref={(el) => {
              bannerRefs.current[idx] = el;
            }}
            style={{ transform: 'translateY(-100%)' }}
            className="relative h-full w-full bg-[#050507] border-r border-white/5 last:border-r-0"
          >
            <div
              className="absolute bottom-0 inset-x-0 h-[3px]"
              style={{
                background: idx < 2 ? '#0475FC' : '#EB2B37',
              }}
            />
          </div>
        ))}
      </div>
    </TransitionContext.Provider>
  );
};

interface TransitionLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
  children: React.ReactNode;
}

export const TransitionLink: React.FC<TransitionLinkProps> = ({
  to,
  onClick,
  children,
  ...rest
}) => {
  const { navigateTo } = usePageTransition();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onClick?.(e);
    navigateTo(to);
  };

  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
};
