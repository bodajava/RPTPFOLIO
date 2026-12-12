import { useState } from "react";
import { email } from "../constants";

const needs = [
  "A business system (ERP, CRM, dashboard)",
  "A website",
  "An online store",
  "Connect / automate my tools",
  "Not sure yet",
];

const budgets = [
  "Under $2,000",
  "$2,000 – $5,000",
  "$5,000 – $15,000",
  "$15,000+",
  "Not sure yet",
];

const field =
  "w-full bg-transparent border-b border-white/30 py-3 text-lg md:text-xl font-light text-white placeholder:text-white/40 focus:outline-none focus:border-gold transition-colors";
const label = "text-xs tracking-widest uppercase text-white/50";

// The form has no backend: it opens the visitor's email app with the
// brief already written, so nothing is stored or sent anywhere else.
const ProjectForm = () => {
  const [form, setForm] = useState({
    name: "",
    from: "",
    company: "",
    need: needs[0],
    budget: budgets[4],
    message: "",
  });
  const [sent, setSent] = useState(false);

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const subject = `New project: ${form.need}${form.company ? ` — ${form.company}` : ""}`;
    const body = [
      `Name: ${form.name}`,
      `Email: ${form.from}`,
      form.company && `Company: ${form.company}`,
      `What I need: ${form.need}`,
      `Budget: ${form.budget}`,
      "",
      form.message,
    ]
      .filter((line) => line !== false && line !== "")
      .join("\n");
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <form
      id="project-form"
      onSubmit={submit}
      className="flex flex-col gap-8 p-6 border md:p-10 border-white/20 rounded-3xl"
    >
      <div className="flex flex-col gap-2">
        <h2 className="text-[26px] lg:text-[32px] uppercase leading-none">
          Tell me about your project
        </h2>
        <p className="text-base font-light normal-case md:text-lg text-white/60">
          Two minutes. I reply within 24 hours with next steps.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <label className="flex flex-col gap-1">
          <span className={label}>Your name *</span>
          <input required className={field} value={form.name} onChange={set("name")} placeholder="Jane Smith" autoComplete="name" />
        </label>
        <label className="flex flex-col gap-1">
          <span className={label}>Your email *</span>
          <input required type="email" className={field} value={form.from} onChange={set("from")} placeholder="jane@company.com" autoComplete="email" />
        </label>
        <label className="flex flex-col gap-1">
          <span className={label}>Company</span>
          <input className={field} value={form.company} onChange={set("company")} placeholder="Company name" autoComplete="organization" />
        </label>
        <label className="flex flex-col gap-1">
          <span className={label}>What do you need?</span>
          <select className={`${field} [&>option]:text-black`} value={form.need} onChange={set("need")}>
            {needs.map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 md:col-span-2">
          <span className={label}>Budget (USD)</span>
          <div className="flex flex-wrap gap-2 pt-2">
            {budgets.map((b) => (
              <button
                type="button"
                key={b}
                onClick={() => setForm({ ...form, budget: b })}
                className={`px-4 py-2 text-sm rounded-full border transition-colors ${
                  form.budget === b
                    ? "bg-gold border-gold text-black"
                    : "border-white/30 text-white/70 hover:border-white"
                }`}
              >
                {b}
              </button>
            ))}
          </div>
        </label>
        <label className="flex flex-col gap-1 md:col-span-2">
          <span className={label}>How does your team work today? *</span>
          <textarea
            required
            rows={4}
            className={`${field} resize-none`}
            value={form.message}
            onChange={set("message")}
            placeholder="e.g. We track orders in 6 Excel files and lose track of payments."
          />
        </label>
      </div>

      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="px-8 py-4 text-sm tracking-widest text-black uppercase transition-colors bg-white rounded-full md:text-base hover:bg-gold"
        >
          Send project brief ↗
        </button>
        <p className="text-sm font-light normal-case text-white/50">
          {sent
            ? `Your email app should be open now. If not, write to ${email}.`
            : "Opens your email app with the brief ready to send."}
        </p>
      </div>
    </form>
  );
};

export default ProjectForm;
