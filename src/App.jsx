import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import {
  STORAGE_KEY_ITEMS,
  LEGACY_ITEMS_KEY,
  withoutSamples,
  STORAGE_KEY_PROFILE,
  STORAGE_KEY_THEME,
  defaultItems,
  categoryOf,
  groupGallery,
  defaultProfile,
} from "./data/portfolioData";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Gallery from "./components/Gallery";
import About from "./components/About";
import Skills from "./components/Skills";
import Workflow from "./components/Workflow";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import DetailModal from "./components/DetailModal";
import usePointerMotion from "./hooks/usePointerMotion";

function loadStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return JSON.parse(JSON.stringify(fallback));
    return JSON.parse(raw);
  } catch {
    return JSON.parse(JSON.stringify(fallback));
  }
}

function saveStorage(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
    return true;
  } catch {
    return false;
  }
}

function loadGallery() {
  const current = loadStorage(STORAGE_KEY_ITEMS, null);
  if (Array.isArray(current?.items) && Array.isArray(current.catalogIds)) {
    // Only add new work, never restore a piece the owner removed.
    const knownIds = new Set([...current.catalogIds, ...current.items.map((item) => item.id)]);
    const additions = defaultItems.filter((item) => !knownIds.has(item.id));
    return [...additions, ...withoutSamples(current.items)];
  }
  if (Array.isArray(current)) {
    const items = withoutSamples(current);
    // This older list predates all videos and the Velixir poster.
    const additions = defaultItems.filter(
      (work) => (work.type === 'video' || work.id === 'pos-velixir-orion')
        && !items.some((item) => item.id === work.id || item.image === work.image),
    );
    return [...additions, ...items];
  }
  const legacy = loadStorage(LEGACY_ITEMS_KEY, null);
  return Array.isArray(legacy) ? [...defaultItems, ...withoutSamples(legacy)] : defaultItems;
}

export default function App() {
  const [profile] = useState(() =>
    ({
      ...loadStorage(STORAGE_KEY_PROFILE, defaultProfile),
      email: defaultProfile.email,
      socialHandle: defaultProfile.socialHandle,
      socialUrl: defaultProfile.socialUrl,
    }),
  );
  const [items] = useState(loadGallery);
  const [theme, setTheme] = useState(() =>
    loadStorage(STORAGE_KEY_THEME, "dark"),
  );

  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const [activeItemId, setActiveItemId] = useState(null);

  const [toastMsg, setToastMsg] = useState("");

  const toastTimerRef = useRef(null);
  const scrollProgressRef = useRef(null);
  const orbARef = useRef(null);
  const orbBRef = useRef(null);

  usePointerMotion();

  const showToast = useCallback((msg) => {
    setToastMsg(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMsg(""), 2600);
  }, []);

  // Apply theme to <html data-theme="...">
  useEffect(() => {
    const t = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", t);
    saveStorage(STORAGE_KEY_THEME, t);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === "light" ? "dark" : "light";
      showToast(next === "light" ? "Tema terang aktif" : "Tema gelap aktif");
      return next;
    });
  };

  const groups = useMemo(() => groupGallery(items, filter, search), [items, filter, search]);
  // Detail navigation follows the same order as the visible sections.
  const filteredItems = useMemo(() => groups.flatMap((group) => group.entries), [groups]);

  useEffect(() => {
    document.body.classList.toggle("overflow-hidden", Boolean(activeItemId));
    return () => document.body.classList.remove("overflow-hidden");
  }, [activeItemId]);

  // Scroll progress bar & ambient orb parallax
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frameId = 0;
    const updateScrollEffects = () => {
      const sy = window.scrollY || window.pageYOffset || 0;
      const docH = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const progress = Math.min(1, Math.max(0, sy / docH));
      if (scrollProgressRef.current)
        scrollProgressRef.current.style.transform = `scaleX(${progress})`;

      const offset = motion.matches ? 0 : Math.min(sy, 1200);
      if (orbARef.current)
        orbARef.current.style.translate = `0 ${offset * 0.06}px`;
      if (orbBRef.current)
        orbBRef.current.style.translate = `0 ${-offset * 0.04}px`;
      frameId = 0;
    };

    const onScroll = () => {
      if (!frameId) frameId = requestAnimationFrame(updateScrollEffects);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    motion.addEventListener("change", onScroll);
    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(onScroll)
        : null;
    resizeObserver?.observe(document.body);
    updateScrollEffects();
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      motion.removeEventListener("change", onScroll);
      resizeObserver?.disconnect();
    };
  }, []);

  // Scroll reveal IntersectionObserver
  useEffect(() => {
    const targets = document.querySelectorAll(
      ".reveal, .reveal-left, .reveal-right",
    );
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finishReveal = (event) => {
      if (
        event.propertyName === "opacity" &&
        event.target.matches(".reveal, .reveal-left, .reveal-right")
      ) {
        event.target.style.setProperty("--reveal-delay", "0ms");
      }
    };
    const showWithoutMotion = () => {
      if (motion.matches)
        targets.forEach((el) => el.classList.add("is-visible"));
    };
    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: "0px 0px -36px 0px" },
    );
    showWithoutMotion();
    targets.forEach((el) => {
      if (el.classList.contains("is-visible")) {
        el.style.setProperty("--reveal-delay", "0ms");
      } else {
        observer.observe(el);
      }
    });
    document.addEventListener("transitionend", finishReveal);
    motion.addEventListener("change", showWithoutMotion);
    return () => {
      observer.disconnect();
      document.removeEventListener("transitionend", finishReveal);
      motion.removeEventListener("change", showWithoutMotion);
    };
  }, [filteredItems]);

  const handleJumpFilter = (filterKey) => {
    setFilter(filterKey === "video" ? "ads" : filterKey);
    setSearch("");
    const sec = document.getElementById("karya");
    if (sec) {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      sec.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  const handleCopyEmail = () => {
    const text = profile.email;
    const execCopy = () => {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        showToast(`Email disalin: ${text}`);
      } catch {
        showToast(`Salin manual: ${text}`);
      }
      document.body.removeChild(ta);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => showToast(`Email disalin: ${text}`))
        .catch(execCopy);
    } else {
      execCopy();
    }
  };

  const activeItem = useMemo(
    () => items.find((i) => i.id === activeItemId) || null,
    [items, activeItemId],
  );

  const activeIndexInFiltered = useMemo(() => {
    if (!activeItemId) return 0;
    const idx = filteredItems.findIndex((i) => i.id === activeItemId);
    return idx >= 0 ? idx : 0;
  }, [filteredItems, activeItemId]);

  const handleStepDetail = useCallback(
    (dir) => {
      if (!activeItemId || filteredItems.length < 2) return;
      const cur = filteredItems.findIndex((i) => i.id === activeItemId);
      const nextIdx = (cur + dir + filteredItems.length) % filteredItems.length;
      setActiveItemId(filteredItems[nextIdx].id);
    },
    [activeItemId, filteredItems],
  );

  return (
    <>
      <div
        ref={scrollProgressRef}
        id="scrollProgress"
        className="scroll-progress"
        aria-hidden="true"
      />

      <div
        ref={orbARef}
        className="liquid-orb orb-a w-[420px] h-[420px] bg-pink-500/40 -top-10 -left-24"
        aria-hidden="true"
      />
      <div
        ref={orbBRef}
        className="liquid-orb orb-b w-[460px] h-[460px] bg-sky-500/35 top-[34%] -right-28"
        aria-hidden="true"
      />
      <div
        className="liquid-orb orb-a w-[380px] h-[380px] bg-emerald-400/25 bottom-[12%] left-[12%]"
        aria-hidden="true"
      />

      <Navbar profile={profile} theme={theme} onToggleTheme={toggleTheme} />

      <main className="main-curtain">
        <Hero
          bio={profile.bio}
          hasVideos={items.some((item) => categoryOf(item) === "ads")}
          hasPosters={items.some((item) => item.type === "poster")}
          onJumpFilter={handleJumpFilter}
        />

        <Gallery
          groups={groups}
          filter={filter}
          search={search}
          onFilterChange={setFilter}
          onSearchChange={setSearch}
          onResetFilter={() => {
            setFilter("all");
            setSearch("");
          }}
          onSelectItem={setActiveItemId}
        />

        <About />
        <Skills />
        <Workflow />

        <Contact profile={profile} onCopyEmail={handleCopyEmail} onNotify={showToast} />
      </main>

      <Footer profile={profile} />

      <DetailModal
        item={activeItem}
        currentIndex={activeIndexInFiltered}
        totalCount={filteredItems.length}
        onClose={() => setActiveItemId(null)}
        onStep={handleStepDetail}
      />

      {toastMsg && (
        <div
          role="status"
          className="motion-toast fixed bottom-5 right-5 z-[60] max-w-sm rounded-2xl sm:rounded-full liquid-glass border-sky-400/35 px-4 py-2.5 text-xs sm:text-sm text-white shadow-2xl flex items-center gap-2"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span className="min-w-0">{toastMsg}</span>
        </div>
      )}
    </>
  );
}
