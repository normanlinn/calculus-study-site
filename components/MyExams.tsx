"use client";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { daysUntil, useExams, writeExams, type Exam } from "@/lib/exams";
import T from "./T";

function Count({ e, onRemove }: { e: Exam; onRemove: () => void }) {
  const [days, setDays] = useState<number | null>(null);
  useEffect(() => {
    const calc = () => setDays(daysUntil(e.date));
    calc();
    const t = setInterval(calc, 60_000);
    return () => clearInterval(t);
  }, [e.date]);
  const when = new Date(e.date + "T12:00:00").toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric", year: "numeric" });
  const msg = days === null ? "" : days > 1 ? <>{days} <T en="days to go" /></> : days === 1 ? <T en="Tomorrow" /> : days === 0 ? <T en="Today, good luck!" /> : <T en="Done" />;
  return (
    <motion.div layout initial={{ opacity: 0, y: 12, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ type: "spring", stiffness: 320, damping: 26 }} className={"countdown" + (days !== null && days < 0 ? " past" : "")}>
      <motion.b key={days ?? "x"} initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>{days === null ? "–" : Math.max(days, 0)}</motion.b>
      <div>
        <span className="eyebrow">{e.name}</span>
        <strong>{msg}</strong>
        <span>{when}{e.time ? ` · ${e.time}` : ""}{e.topics ? ` · ${e.topics}` : ""}</span>
      </div>
      <button type="button" className="exam-x" aria-label={`Remove ${e.name}`} onClick={onRemove}>×</button>
    </motion.div>
  );
}

/** The visitor's own exam countdowns, with a form to add more. `suggest` pre-fills the name. */
export default function MyExams({ suggest = "", compact = false }: { suggest?: string; compact?: boolean }) {
  const exams = useExams();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState(suggest);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [topics, setTopics] = useState("");
  const [err, setErr] = useState("");
  if (exams === null) return <div className="my-exams" aria-busy="true" />;
  const upcoming = exams.filter((e) => daysUntil(e.date) >= -1);
  const shown = compact ? upcoming.slice(0, 3) : exams;

  const add = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!name.trim()) return setErr("Give the exam a name.");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return setErr("Pick a date.");
    writeExams([...exams, { id: Date.now().toString(36), name: name.trim(), date, time: time || undefined, topics: topics.trim() || undefined }]);
    setName(suggest); setDate(""); setTime(""); setTopics(""); setErr(""); setOpen(false);
  };

  return (
    <div className="my-exams">
      <div className="countdowns">
        <AnimatePresence initial={false}>
          {shown.map((e) => <Count key={e.id} e={e} onRemove={() => writeExams(exams.filter((x) => x.id !== e.id))} />)}
        </AnimatePresence>
        {!open && (
          <motion.button layout type="button" className="exam-add" onClick={() => setOpen(true)} whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
            <span aria-hidden>+</span> <T en={exams.length ? "Add an exam" : "Add your exam dates for a countdown"} />
          </motion.button>
        )}
      </div>
      <AnimatePresence>
        {open && (
          <motion.form className="exam-form" onSubmit={add} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
            <label><T en="Name" /><input value={name} onChange={(e) => { setName(e.target.value); setErr(""); }} placeholder="Midterm 1" autoFocus /></label>
            <label><T en="Date" /><input type="date" value={date} onChange={(e) => { setDate(e.target.value); setErr(""); }} /></label>
            <label><T en="Time" /> <small><T en="optional" /></small><input type="time" value={time} onChange={(e) => setTime(e.target.value)} /></label>
            <label className="wide"><T en="Covers" /> <small><T en="optional" /></small><input value={topics} onChange={(e) => setTopics(e.target.value)} placeholder="§2.1–3.5" /></label>
            {err && <p className="exam-err" role="alert">{err}</p>}
            <span className="exam-actions">
              <button type="submit" className="cta"><T en="Save" /></button>
              <button type="button" className="cta ghost" onClick={() => { setOpen(false); setErr(""); }}><T en="Cancel" /></button>
            </span>
            <p className="note wide"><T en="Saved in this browser only. Nothing is uploaded." /></p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
