import SlideLayout from "../components/presentation/SlideLayout";
import { slides } from "../data/slides";
const groups = [
  {
    title: "Bounded decisions",
    label: "Jev / Decisions API",
    color: "bg-indigo-100 text-indigo-800",
    tasks: [
      "Classify thousands of support tickets",
      "Score or prioritize requests",
      "Route requests to departments",
    ],
  },
  {
    title: "Generation & reasoning",
    label: "Traditional LLMs",
    color: "bg-violet-100 text-violet-800",
    tasks: [
      "Articles, emails, code → ChatGPT / Claude",
      "Complex architecture → Reasoning LLM",
    ],
  },
  {
    title: "Rules & safeguards",
    label: "Code + policy",
    color: "bg-teal-100 text-teal-800",
    tasks: [
      "Potentially unsafe content → Decision model + policy checks",
      "Exact business rules → Ordinary code",
    ],
  },
];
export default function Slide19UseCases() {
  return (
    <SlideLayout slide={slides[18]} tone="peach">
      <div className="grid items-stretch gap-5 md:grid-cols-3">
        {groups.map(({ title, label, color, tasks }) => (
          <article
            className={`rounded-3xl border border-white p-6 ${color}`}
            key={title}
          >
            <span className="text-[0.625rem] font-semibold tracking-widest uppercase opacity-65">
              {label}
            </span>
            <h2 className="mt-4 text-2xl font-semibold leading-tight tracking-tight">
              {title}
            </h2>
            <ul className="mt-6 space-y-4 text-base leading-relaxed">
              {tasks.map((t) => (
                <li className="border-t border-current/15 pt-4" key={t}>
                  {t}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <p className="mt-6 text-lg text-stone-600">
        Use decision models for fast, bounded decisions. Traditional LLMs for
        generation and complex reasoning.
      </p>
    </SlideLayout>
  );
}
