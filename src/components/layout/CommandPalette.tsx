"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowDown,
  ArrowUp,
  CornerDownLeft,
  Home,
  User,
  Code2,
  FolderKanban,
  BriefcaseBusiness,
  FileText,
  Terminal,
  Mail,
  Search,
  X,
} from "lucide-react";

const commands = [
  { label: "Home", id: "home", icon: Home, keywords: "hero landing" },
  { label: "About Me", id: "about", icon: User, keywords: "profile journey" },
  {
    label: "Skills",
    id: "skills",
    icon: Code2,
    keywords: "technologies stack",
  },
  {
    label: "Projects",
    id: "projects",
    icon: FolderKanban,
    keywords: "work portfolio",
  },
  {
    label: "Experience",
    id: "experience",
    icon: BriefcaseBusiness,
    keywords: "internship education",
  },
  { label: "Resume", id: "resume", icon: FileText, keywords: "cv download" },
  {
    label: "Developer Terminal",
    id: "terminal",
    icon: Terminal,
    keywords: "console commands",
  },
  {
    label: "Contact",
    id: "contact",
    icon: Mail,
    keywords: "email connect hire",
  },
];

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const filteredCommands = useMemo(
    () =>
      commands.filter((command) =>
        `${command.label} ${command.keywords}`
          .toLowerCase()
          .includes(query.toLowerCase().trim()),
      ),
    [query],
  );

  const activeCommand = filteredCommands[activeIndex];

  const closePalette = useCallback(() => {
    setIsOpen(false);
    setQuery("");
    setActiveIndex(0);
  }, []);

  const openPalette = useCallback(() => {
    if (isOpen) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    setQuery("");
    setActiveIndex(0);
    setIsOpen(true);
  }, [isOpen]);

  const openSection = useCallback(
    (id: string) => {
      closePalette();

      window.setTimeout(() => {
        const section = document.getElementById(id);

        if (!section) return;

        section.scrollIntoView({
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
            .matches
            ? "instant"
            : "smooth",
          block: "start",
        });
      }, 100);
    },
    [closePalette],
  );

  const handleQueryChange = (value: string) => {
    setQuery(value);
    setActiveIndex(0);
  };

  // Focus management and background scroll locking
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    const triggerButton = triggerRef.current;

    document.body.style.overflow = "hidden";

    const frameId = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });

    return () => {
      window.cancelAnimationFrame(frameId);

      document.body.style.overflow = previousOverflow;

      const previousElement = previousFocusRef.current;

      if (previousElement?.isConnected) {
        previousElement.focus();
      } else {
        triggerButton?.focus();
      }
    };
  }, [isOpen]);

  // Keyboard shortcuts and dialog focus trap
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Ctrl + K / Cmd + K
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();

        if (isOpen) {
          closePalette();
        } else {
          openPalette();
        }

        return;
      }

      if (!isOpen) return;

      // Escape closes the palette
      if (event.key === "Escape") {
        event.preventDefault();
        closePalette();
        return;
      }

      // Keep keyboard focus inside the dialog
      if (event.key === "Tab") {
        const dialog = dialogRef.current;

        if (!dialog) return;

        const focusableElements = dialog.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );

        if (focusableElements.length === 0) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (event.shiftKey && document.activeElement === firstElement) {
          event.preventDefault();
          lastElement.focus();
        } else if (!event.shiftKey && document.activeElement === lastElement) {
          event.preventDefault();
          firstElement.focus();
        }

        return;
      }

      if (filteredCommands.length === 0) return;

      // Navigate results
      if (event.key === "ArrowDown") {
        event.preventDefault();

        setActiveIndex((previous) => (previous + 1) % filteredCommands.length);
      }

      if (event.key === "ArrowUp") {
        event.preventDefault();

        setActiveIndex(
          (previous) =>
            (previous - 1 + filteredCommands.length) % filteredCommands.length,
        );
      }

      // Select active result
      if (event.key === "Enter") {
        event.preventDefault();

        const selectedCommand = filteredCommands[activeIndex];

        if (selectedCommand) {
          openSection(selectedCommand.id);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [
    isOpen,
    filteredCommands,
    activeIndex,
    closePalette,
    openPalette,
    openSection,
  ]);

  return (
    <>
      {/* Shortcut Trigger */}
      <button
        ref={triggerRef}
        type="button"
        onClick={openPalette}
        aria-label="Open command palette"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-controls="portfolio-command-dialog"
        className="fixed bottom-6 left-6 z-[90] hidden items-center gap-3 rounded-full border border-white/10 bg-[#101C30]/90 px-4 py-3 text-xs text-slate-400 shadow-xl backdrop-blur-xl transition hover:border-blue-400/40 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 sm:flex"
      >
        <Search aria-hidden="true" size={15} />

        <span>Quick navigation</span>

        <kbd
          aria-hidden="true"
          className="rounded border border-white/10 bg-white/5 px-2 py-1 font-mono text-[10px]"
        >
          Ctrl K
        </kbd>
      </button>

      {/* Command Palette */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-[10003] flex items-start justify-center overflow-y-auto bg-black/70 px-4 pt-[15vh] pb-8 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                closePalette();
              }
            }}
          >
            <motion.div
              ref={dialogRef}
              id="portfolio-command-dialog"
              role="dialog"
              aria-modal="true"
              aria-labelledby="command-dialog-title"
              aria-describedby="command-dialog-description"
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 15, scale: 0.97 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-xl overflow-hidden rounded-2xl border border-blue-400/20 bg-[#0C1424] shadow-[0_25px_100px_rgba(0,0,0,0.6)]"
            >
              {/* Accessible Dialog Description */}
              <h2 id="command-dialog-title" className="sr-only">
                Portfolio command palette
              </h2>

              <p id="command-dialog-description" className="sr-only">
                Search portfolio sections. Use the arrow keys to navigate, Enter
                to select, and Escape to close.
              </p>

              {/* Search */}
              <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
                <Search
                  aria-hidden="true"
                  size={20}
                  className="shrink-0 text-blue-400"
                />

                <input
                  ref={inputRef}
                  id="portfolio-command-search"
                  type="search"
                  value={query}
                  onChange={(event) => handleQueryChange(event.target.value)}
                  placeholder="Search sections and actions..."
                  autoComplete="off"
                  aria-label="Search portfolio sections"
                  aria-controls="command-results"
                  aria-keyshortcuts="ArrowUp ArrowDown Enter Escape"
                  className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-slate-500 focus-visible:ring-2 focus-visible:ring-blue-400/60 focus-visible:ring-offset-4 focus-visible:ring-offset-[#0C1424]"
                />

                <button
                  type="button"
                  onClick={closePalette}
                  aria-label="Close command palette"
                  className="rounded-lg p-1.5 text-slate-400 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                >
                  <X aria-hidden="true" size={18} />
                </button>
              </div>

              {/* Results */}
              <div
                id="command-results"
                className="max-h-[350px] overflow-y-auto p-3"
              >
                <p
                  aria-hidden="true"
                  className="px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500"
                >
                  Navigate to
                </p>

                {/* Screen reader announcements */}
                <p
                  className="sr-only"
                  role="status"
                  aria-live="polite"
                  aria-atomic="true"
                >
                  {filteredCommands.length === 0
                    ? "No matching sections found."
                    : `${filteredCommands.length} results found. ${
                        activeCommand
                          ? `${activeCommand.label} is selected.`
                          : ""
                      }`}
                </p>

                {filteredCommands.length > 0 ? (
                  <div className="space-y-1">
                    {filteredCommands.map((command, index) => {
                      const Icon = command.icon;
                      const isActive = activeIndex === index;

                      return (
                        <button
                          key={command.id}
                          type="button"
                          onClick={() => openSection(command.id)}
                          onMouseEnter={() => setActiveIndex(index)}
                          aria-pressed={isActive}
                          className={`flex w-full items-center justify-between rounded-xl px-3 py-3 text-left transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 ${
                            isActive
                              ? "bg-blue-500/15 text-white"
                              : "text-slate-400 hover:bg-white/5 hover:text-white"
                          }`}
                        >
                          <span className="flex items-center gap-3">
                            <span
                              aria-hidden="true"
                              className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                                isActive
                                  ? "bg-blue-500/20 text-blue-400"
                                  : "bg-white/5 text-slate-400"
                              }`}
                            >
                              <Icon size={17} />
                            </span>

                            <span className="text-sm font-medium">
                              {command.label}
                            </span>
                          </span>

                          {isActive && (
                            <CornerDownLeft
                              aria-hidden="true"
                              size={15}
                              className="text-blue-400"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="py-10 text-center text-sm text-slate-500">
                    No matching sections found.
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-white/[0.02] px-5 py-3">
                <div
                  aria-hidden="true"
                  className="flex items-center gap-4 text-[10px] text-slate-500"
                >
                  <span className="flex items-center gap-1">
                    <ArrowUp size={12} />
                    <ArrowDown size={12} />
                    Navigate
                  </span>

                  <span className="flex items-center gap-1">
                    <CornerDownLeft size={12} />
                    Select
                  </span>
                </div>

                <kbd
                  aria-hidden="true"
                  className="rounded border border-white/10 px-2 py-1 text-[10px] text-slate-500"
                >
                  ESC to close
                </kbd>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
