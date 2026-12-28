"use client";

import { useState } from "react";
import { Mail } from "lucide-react";

const inputCls =
  "w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-base text-slate-900 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 placeholder:text-slate-400 sm:text-sm";
const labelCls = "mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`QuickCV contact from ${name || "a visitor"}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} <${email}>`);
    window.location.href = `mailto:hello@quickcv.cv?subject=${subject}&body=${body}`;
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelCls} htmlFor="cName">Name</label>
          <input id="cName" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className={inputCls} />
        </div>
        <div>
          <label className={labelCls} htmlFor="cEmail">Email</label>
          <input id="cEmail" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com" className={inputCls} />
        </div>
      </div>
      <div>
        <label className={labelCls} htmlFor="cMsg">Message</label>
        <textarea id="cMsg" required rows={6} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="How can we help?" className={inputCls} />
      </div>
      <button
        type="submit"
        className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-indigo-600 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-200 hover:bg-indigo-500"
      >
        <Mail size={17} /> Send message
      </button>
      <p className="text-xs text-slate-400">Opens your email app addressed to hello@quickcv.cv. We typically reply within 24–48 hours, Monday to Friday.</p>
    </form>
  );
}
