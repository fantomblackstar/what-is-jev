import SlideLayout from "../components/presentation/SlideLayout";
import Flow from "../components/diagrams/Flow";
import { slides } from "../data/slides";
const decisions = [
  ["Department", "Choice", "Billing", "bg-indigo-100 text-indigo-800"],
  ["Severity", "Score", "High", "bg-violet-100 text-violet-800"],
  ["Urgency", "Noul", "0.91", "bg-teal-100 text-teal-800"],
];
export default function Slide14SupportRouting() {
  return (
    <SlideLayout slide={slides[13]} tone="teal">
      <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <div className="rounded-3xl bg-ink p-7">
            <span className="text-[0.6875rem] tracking-widest text-teal-300 uppercase">
              Incoming customer message
            </span>
            <blockquote className="mt-5 text-3xl leading-tight font-medium tracking-tight text-white lg:text-4xl">
              “I was charged twice for my subscription!”
            </blockquote>
            <div className="mt-6 flex gap-2">
              <span className="rounded-full bg-white/10 px-3 py-1.5 text-[0.625rem] text-slate-300">
                Subscription
              </span>
              <span className="rounded-full bg-orange-300/15 px-3 py-1.5 text-[0.625rem] text-orange-200">
                Payment issue
              </span>
            </div>
          </div>
          <div className="mt-5">
            <Flow steps={["Message", "Jev", "Billing queue"]} />
          </div>
          <p className="mt-5 text-lg text-stone-600">
            Automatically route the ticket to Billing and prioritize it.
          </p>
        </div>
        <div className="space-y-4">
          <p className="mb-5 text-xs font-semibold tracking-widest text-stone-500 uppercase">
            Three questions · one input
          </p>
          {decisions.map(([label, type, value, color]) => (
            <div
              key={label}
              className={`flex items-center justify-between rounded-2xl border border-white p-6 ${color}`}
            >
              <div>
                <h2 className="text-xl font-medium">{label}</h2>
                <span className="mt-1 block text-xs opacity-60">{type}</span>
              </div>
              <strong className="text-3xl font-semibold tracking-tight">
                {value}
              </strong>
            </div>
          ))}
        </div>
      </div>
    </SlideLayout>
  );
}
