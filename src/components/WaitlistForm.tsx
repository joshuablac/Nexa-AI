"use client";

import { useEffect, useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function WaitlistForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [teamSize, setTeamSize] = useState("");
  const [useCase, setUseCase] = useState("");
  const [wantsUpdates, setWantsUpdates] = useState(true);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");
  const [position, setPosition] = useState<number | null>(null);
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    fetch("/api/waitlist")
      .then((r) => r.json())
      .then((d) => setCount(d.count))
      .catch(() => {});
  }, []);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setError("");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, role, teamSize, useCase, wantsUpdates }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Something went wrong.");
        setStatus("error");
        return;
      }
      setPosition(data.position);
      setStatus("success");
    } catch {
      setError("Network error — please try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="card-glass flex flex-col items-center gap-4 rounded-3xl p-10 text-center"
      >
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-cyan-400 text-3xl">
          ✓
        </span>
        <h3 className="font-display text-2xl font-semibold text-white">You're on the list!</h3>
        <p className="max-w-sm text-sm text-white/60">
          {position ? (
            <>
              You're roughly <span className="font-semibold text-white">#{position}</span> in
              line. We'll email <span className="text-white">{email}</span> the moment your
              cohort opens.
            </>
          ) : (
            <>We'll email {email} the moment your cohort opens.</>
          )}
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="card-glass space-y-5 rounded-3xl p-7 sm:p-9">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="text-xs uppercase tracking-wide text-white/40">Name</label>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ada Lovelace"
            className="mt-1.5 w-full rounded-xl bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/25 outline-none focus:ring-1 focus:ring-violet-400"
          />
        </div>
        <div>
          <label className="text-xs uppercase tracking-wide text-white/40">Work email</label>
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="ada@company.com"
            className="mt-1.5 w-full rounded-xl bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/25 outline-none focus:ring-1 focus:ring-violet-400"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="text-xs uppercase tracking-wide text-white/40">Role</label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            data-cursor="hover"
            className="mt-1.5 w-full rounded-xl bg-white/5 px-4 py-3 text-sm text-white outline-none focus:ring-1 focus:ring-violet-400"
          >
            <option value="" className="bg-[#0b0b14]">Select one</option>
            {["Founder / Exec", "Product", "Engineering", "Operations", "Support", "Marketing / Sales", "Other"].map((r) => (
              <option key={r} value={r} className="bg-[#0b0b14]">{r}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-xs uppercase tracking-wide text-white/40">Team size</label>
          <select
            value={teamSize}
            onChange={(e) => setTeamSize(e.target.value)}
            data-cursor="hover"
            className="mt-1.5 w-full rounded-xl bg-white/5 px-4 py-3 text-sm text-white outline-none focus:ring-1 focus:ring-violet-400"
          >
            <option value="" className="bg-[#0b0b14]">Select one</option>
            {["Just me", "2-10", "11-50", "51-200", "200+"].map((r) => (
              <option key={r} value={r} className="bg-[#0b0b14]">{r}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="text-xs uppercase tracking-wide text-white/40">
          What would your first agent do? (optional)
        </label>
        <textarea
          value={useCase}
          onChange={(e) => setUseCase(e.target.value)}
          rows={3}
          placeholder="e.g. Triage support tickets and draft the first reply"
          className="mt-1.5 w-full resize-none rounded-xl bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/25 outline-none focus:ring-1 focus:ring-violet-400"
        />
      </div>

      <label className="flex items-center gap-2.5 text-xs text-white/50">
        <input
          type="checkbox"
          checked={wantsUpdates}
          onChange={(e) => setWantsUpdates(e.target.checked)}
          className="h-4 w-4 rounded border-white/20 bg-white/5 accent-violet-500"
        />
        Send me occasional product updates
      </label>

      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="rounded-xl bg-red-500/10 px-4 py-2.5 text-sm text-red-300"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>

      <button
        type="submit"
        data-cursor="hover"
        disabled={status === "loading"}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-black transition-transform hover:scale-[1.02] disabled:opacity-60"
      >
        {status === "loading" ? "Joining..." : "Join the waitlist"}
      </button>

      {count !== null && (
        <p className="text-center text-xs text-white/35">
          Join {count.toLocaleString()}+ builders already waiting.
        </p>
      )}
    </form>
  );
}
