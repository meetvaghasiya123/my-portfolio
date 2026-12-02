"use client";

import { useId, useState, type FormEvent } from "react";
import { Terminal, ChevronRight, Trash2 } from "lucide-react";

interface TerminalEntry {
  command: string;
  output: string;
}

const commands: Record<string, string> = {
  help: `Available commands:

  about     - Learn about the developer
  skills    - Explore technical skills
  projects  - View featured projects
  experience - View professional background
  contact   - Navigate to contact section
  clear     - Clear terminal output`,

  about: `Hello! I'm Meet Vaghasiya.

I'm an aspiring MERN Stack Developer and Software Developer.
I enjoy building modern web applications using React,
Next.js, Node.js, Express.js and MongoDB.`,

  skills: `Frontend:
  React.js, Next.js, TypeScript, JavaScript, Tailwind CSS

Backend:
  Node.js, Express.js, REST APIs, Mongoose

Database & State:
  MongoDB, MySQL, Redux Toolkit

Tools:
  Git, GitHub, VS Code`,

  projects: `Featured Projects:

  01. FixFlow
      Full-stack multi-tenant SaaS platform
      Technologies: Next.js, TypeScript, Node.js, MongoDB

  02. The Wild Oasis
      Modern web development project
      Technologies: Next.js, React, Tailwind CSS

Explore the Projects section for more details.`,

  experience: `Professional Background:

  Software Development Intern
  Mandatly Inc.
  Worked with Joomla extensions and Drupal modules.
  Exposure to Angular and ASP.NET Core.

  MERN Stack Developer / Next.js Developer
  KoffeeKodes Innovations
  Learned Node.js, Express.js, MongoDB and MySQL.

  Education:
  B.Tech - Computer Science & Engineering
  Parul University`,

  contact: `Let's connect!

Scroll down to the Contact section to get in touch.
I'm open to exploring software development opportunities.`,
};

export default function DeveloperTerminal() {
  const inputId = useId();
  const inputDescriptionId = useId();

  const [input, setInput] = useState("");
  const [announcement, setAnnouncement] = useState("");

  const [history, setHistory] = useState<TerminalEntry[]>([
    {
      command: "welcome",
      output: `Welcome to Meet's Developer Terminal!

Type 'help' to explore available commands.`,
    },
  ]);

  const clearTerminal = () => {
    setHistory([]);
    setAnnouncement("Terminal output cleared. Type help to get started.");
  };

  const executeCommand = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const command = input.trim().toLowerCase();

    if (!command) return;

    if (command === "clear") {
      clearTerminal();
      setInput("");
      return;
    }

    const output =
      commands[command] ??
      `Command not found: ${command}

Type 'help' to see available commands.`;

    setHistory((previous) => [...previous, { command, output }]);

    setAnnouncement("");
    setInput("");

    if (command === "contact") {
      setTimeout(() => {
        document.getElementById("contact")?.scrollIntoView({
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
            .matches
            ? "instant"
            : "smooth",
        });
      }, 100);
    }
  };

  return (
    <section
      id="terminal"
      className="section-padding"
      aria-labelledby="terminal-heading"
    >
      <div className="container-custom">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
            Explore My Portfolio
          </span>

          <h2 id="terminal-heading" className="section-heading mt-4">
            Developer <span className="text-gradient">Terminal</span>
          </h2>

          <p className="section-description">
            Curious about my journey? Open the terminal and explore my developer
            profile using simple commands.
          </p>
        </div>

        <div
          className="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-blue-400/20 bg-[#080D18] shadow-[0_20px_80px_rgba(0,0,0,0.35)]"
          role="region"
          aria-label="Interactive developer terminal"
        >
          {/* Terminal Header */}
          <div className="flex items-center justify-between border-b border-white/10 bg-[#101C30] px-5 py-4">
            <div className="flex items-center gap-2" aria-hidden="true">
              <span className="h-3 w-3 rounded-full bg-red-400" />
              <span className="h-3 w-3 rounded-full bg-yellow-400" />
              <span className="h-3 w-3 rounded-full bg-green-400" />
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-400">
              <Terminal size={14} aria-hidden="true" />
              <span>meet@developer: ~</span>
            </div>

            <button
              type="button"
              onClick={clearTerminal}
              aria-label="Clear terminal output"
              title="Clear terminal"
              className="rounded-md p-2 text-slate-400 transition hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#101C30]"
            >
              <Trash2 size={16} aria-hidden="true" />
            </button>
          </div>

          {/* Terminal Output */}
          <div
            className="h-[390px] overflow-y-auto p-5 font-mono text-sm"
            role="log"
            aria-label="Terminal command history and output"
            aria-live="polite"
            aria-relevant="additions"
            aria-atomic="false"
            tabIndex={0}
          >
            {history.map((entry, index) => (
              <div key={index} className="mb-6">
                {entry.command !== "welcome" && (
                  <div className="mb-2 flex items-center gap-2 text-green-400">
                    <ChevronRight size={16} aria-hidden="true" />
                    <span>{entry.command}</span>
                  </div>
                )}

                <pre className="whitespace-pre-wrap break-words pl-1 text-[13px] leading-7 text-slate-300">
                  {entry.output}
                </pre>
              </div>
            ))}

            {history.length === 0 && (
              <p className="text-slate-500">
                Terminal cleared. Type &apos;help&apos; to get started.
              </p>
            )}
          </div>

          {/* Screen Reader Announcement */}
          <div
            className="sr-only"
            role="status"
            aria-live="polite"
            aria-atomic="true"
          >
            {announcement}
          </div>

          {/* Terminal Input */}
          <form
            onSubmit={executeCommand}
            className="flex items-center gap-3 border-t border-white/10 bg-[#101C30]/70 px-5 py-4"
          >
            <ChevronRight
              size={18}
              className="shrink-0 text-green-400"
              aria-hidden="true"
            />

            <label htmlFor={inputId} className="sr-only">
              Enter a terminal command
            </label>

            <input
              id={inputId}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Type a command..."
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              aria-describedby={inputDescriptionId}
              className="min-w-0 flex-1 rounded-sm bg-transparent font-mono text-sm text-white outline-none placeholder:text-slate-600 focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-4 focus-visible:ring-offset-[#101C30]"
            />

            <span
              id={inputDescriptionId}
              className="hidden text-xs text-slate-500 sm:block"
            >
              ENTER ↵
            </span>
          </form>
        </div>

        <p className="mt-5 text-center text-xs text-slate-500">
          Try: help · about · skills · projects · experience · contact
        </p>
      </div>
    </section>
  );
}
