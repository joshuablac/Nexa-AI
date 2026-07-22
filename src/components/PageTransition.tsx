"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion, useAnimationControls } from "framer-motion";
import Link from "next/link";

type NavigateOptions = {
  label?: string;
};

type PageTransitionContextValue = {
  navigate: (href: string, options?: NavigateOptions) => void;
};

const PageTransitionContext = createContext<PageTransitionContextValue | null>(null);

export function usePageTransition() {
  const ctx = useContext(PageTransitionContext);
  if (!ctx) throw new Error("usePageTransition must be used within PageTransitionProvider");
  return ctx;
}

const EASE = [0.76, 0, 0.24, 1] as const;

export function PageTransitionProvider({ children }: { children: ReactNode }) {
  const controls = useAnimationControls();
  const router = useRouter();
  const pathname = usePathname();
  const pendingHref = useRef<string | null>(null);
  const [label, setLabel] = useState("Loading");
  const [active, setActive] = useState(false);

  const navigate = useCallback(
    async (href: string, options?: NavigateOptions) => {
      if (href === pathname) return;
      setLabel(options?.label ?? "Loading");
      setActive(true);
      pendingHref.current = href;
      await controls.start({
        clipPath: "circle(150% at 50% 50%)",
        transition: { duration: 0.65, ease: EASE },
      });
      router.push(href);
    },
    [controls, pathname, router]
  );

  useEffect(() => {
    if (pendingHref.current && pendingHref.current === pathname) {
      const t = setTimeout(async () => {
        await controls.start({
          clipPath: "circle(0% at 50% 50%)",
          transition: { duration: 0.6, ease: EASE },
        });
        pendingHref.current = null;
        setActive(false);
      }, 120);
      return () => clearTimeout(t);
    }
  }, [pathname, controls]);

  return (
    <PageTransitionContext.Provider value={{ navigate }}>
      {children}
      <motion.div
        initial={{ clipPath: "circle(0% at 50% 50%)" }}
        animate={controls}
        className="pointer-events-none fixed inset-0 z-[9997] flex items-center justify-center"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, #1a1030 0%, #06060a 70%)",
        }}
      >
        {active && (
          <div className="flex flex-col items-center gap-4">
            <div className="relative h-14 w-14">
              <span className="absolute inset-0 rounded-full border border-violet-400/60 animate-pulse-ring" />
              <span className="absolute inset-0 flex items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-cyan-400 text-sm font-bold text-black">
                N
              </span>
            </div>
            <p className="font-display text-xs uppercase tracking-[0.3em] text-white/70">
              {label}
            </p>
          </div>
        )}
      </motion.div>
    </PageTransitionContext.Provider>
  );
}

export function TransitionLink({
  href,
  children,
  className,
  label,
  onClick,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  label?: string;
  onClick?: () => void;
}) {
  const { navigate } = usePageTransition();

  return (
    <Link
      href={href}
      className={className}
      data-cursor="hover"
      onClick={(e) => {
        e.preventDefault();
        onClick?.();
        navigate(href, { label });
      }}
    >
      {children}
    </Link>
  );
}
