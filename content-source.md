

## Slide 1 — Jev: AI That Makes Decisions, Not Text

**What is a System One Model?**

A new class of frontier models built to make fast, structured decisions that software can use directly.

- **Jev** is TypeSafe AI's first public System One Model.
- Introduced **September 15, 2026**.
- Inspired by fast, intuitive *System 1 thinking*.

**Visual:** Insert the official Jev/System One illustration from TypeSafe's announcement.

**Source:** [TypeSafe — Introducing System One Models and Jev](https://typesafe.ai/blog/introducing-system-one-models-and-jev)

---

## Slide 2 — Who Created Jev?

### Diogo Almeida

**Co-founder & CEO of TypeSafe AI**

- Former researcher at **OpenAI** and **Google Brain**.
- Spent approximately **4.5 years at OpenAI**.
- Co-authored **InstructGPT** and the **GPT-4 Technical Report**.
- Contributed to RLHF research that helped make ChatGPT possible.
- Co-founded TypeSafe to build AI optimized for automation.

**Other co-founders:** Sasha Sheng and Erik Gafni.

**Visual:** Insert the **original UOL portrait of Diogo Almeida** selected earlier (not the alternate founder photo).

---

## Slide 3 — Why Do We Need Jev?

**Traditional LLMs generate text. Jev generates structured decisions.**

**Traditional LLM workflow:**

```text
Input → Generate text → Parse & validate → Action
```

**Jev workflow:**

```text
Input → Typed decisions → Action
```

- Optimized for structured outputs.
- Can't generate hallucinated **free-form answers** or options outside the predefined choices.
- No text parsing required.
- **Can still choose the wrong answer**, even with high confidence.

> **Technical distinction:** Type safety prevents invalid output formats, not incorrect decisions. General-purpose LLMs can also be constrained to structured outputs.

**Source:** [TypeSafe — Introducing System One Models and Jev](https://typesafe.ai/blog/introducing-system-one-models-and-jev)

---

## Slide 4 — How Jev Works Behind the Scenes

**Instead of generating text token by token, Jev evaluates predefined questions in parallel.**

```text
1. INPUT STATE + QUESTIONS
   Customer message, context, allowed answers
                   ↓
2. SYSTEM ONE MODEL
   Processes context with a decision-focused architecture
                   ↓
3. PARALLEL SAMPLER
   Evaluates question outputs and probabilities
                   ↓
   Choice: Billing   |   Score: High   |   Noul: 0.91
                   ↓
4. APPLICATION CODE
   Applies confidence thresholds, business rules, and actions
```

**Behind the technology:**

- **Decision-focused architecture:** Designed for judgments rather than generating prose.
- **Parallel evaluation:** Handles multiple predefined questions from one shared input.
- **RLCD:** *Reinforcement Learning for Calibrated Decisions* trains the model to produce useful probability estimates.

**Source:** [TypeSafe — Introducing System One Models and Jev](https://typesafe.ai/blog/introducing-system-one-models-and-jev)

---

## Slide 5 — Jev's Three Decision Types

| Type | What it does | Example |
|---|---|---|
| **Choice** | Selects one predefined option | Billing / Technical / Sales |
| **Score** | Evaluates an ordered scale | Low / Medium / High severity |
| **Noul** | Returns a yes/no probability | Is this spam? → 0.94 |

**Result:** Typed answers and probabilities, ready for software to consume.

**Visual:** Insert the Jev playground screenshot showing the decision types.

---

## Slide 6 — Speed: Jev vs. Traditional LLMs

**Median latency per decision — lower is better**

| Model | Median latency |
|---|---:|
| **Jev 1.13** | **0.33 s** |
| Gemini 3.5 Flash-Lite | 0.67 s |
| Claude Haiku 4.5 | 1.02 s |
| GPT-5.4 nano | 1.15 s |
| GPT-5.6 Terra | 1.17 s |

**Jev was approximately 2–3.6× faster** than the tested general-purpose LLMs.

*Independent AY Automate benchmark, September 19, 2026. Median end-to-end request latency; 791 decisions tested through OpenRouter.*

---

## Slide 7 — Latency Stability

**How slow are the slowest 5% of requests?**

**95th-percentile (P95) latency — lower is better**

| Model | P95 latency |
|---|---:|
| **Jev 1.13** | **0.44 s** |
| Gemini Flash-Lite | 0.89 s |
| Claude Haiku 4.5 | 1.95 s |
| GPT-5.4 nano | 2.07 s |
| GPT-5.6 Terra | 2.54 s |

**Result:** Jev delivered lower tail latency in this test.

**Why it matters:** Predictable response times are important for interactive apps and AI agents.

*Same independent 791-decision benchmark.*

---

## Slide 8 — Cost: Simple Decisions

**8-option intent classification — cost per 1,000 decisions, in USD (lower is better)**

| Model | Exact cost per 1,000 decisions |
|---|---:|
| **Jev** | **$0.0151** |
| GPT-5.4 nano | $0.0704 |
| Gemini Flash-Lite | $0.0869 |
| Claude Haiku 4.5 | $0.3565 |
| GPT-5.6 Terra | $0.6089 |

**Jev was approximately 4.7× cheaper** than GPT-5.4 nano.

---

## Slide 9 — Cost: Complex Classification

**77-option intent classification — cost per 1,000 decisions, in USD (lower is better)**

| Model | Exact cost per 1,000 decisions |
|---|---:|
| **Jev** | **$0.0400** |
| GPT-5.4 nano | $0.2049 |
| Gemini Flash-Lite | $0.3009 |
| Claude Haiku 4.5 | $1.2550 |
| GPT-5.6 Terra | $1.9569 |

**Jev remained approximately 5× cheaper** than GPT-5.4 nano with 77 possible categories.

*231 labeled Banking77 examples; independent benchmark.*

---

## Slide 10 — Accuracy: Simple Classification

**8-option intent classification — accuracy (higher is better)**

| Model | Accuracy |
|---|---:|
| GPT-5.4 nano | **90.0%** |
| GPT-5.6 Terra | 89.4% |
| Jev 1.13 | 83.8% |
| Claude Haiku 4.5 | 78.8% |
| Gemini Flash-Lite | 77.5% |

**Result:** GPT-5.4 nano and GPT-5.6 Terra outperformed Jev.

**Key takeaway:** Jev is faster and cheaper in the tested tasks, but not always more accurate.

*160 labeled test cases.*

---

## Slide 11 — Accuracy: 77 Categories

**Does Jev stay accurate when the number of choices increases?**

| Model | Accuracy |
|---|---:|
| GPT-5.6 Terra | **84.0%** |
| Jev 1.13 | 78.8% |
| GPT-5.4 nano | 78.4% |
| Gemini Flash-Lite | 78.4% |
| Claude Haiku 4.5 | 76.2% |

**Result:** Jev performed similarly to several smaller LLMs, but GPT-5.6 Terra achieved the highest accuracy.

*Independent Banking77 test, 231 labeled examples.*

---

## Slide 12 — Accuracy: Prompt Injection Detection

**Can Jev identify potentially malicious instructions?**

| Model | Detection accuracy |
|---|---:|
| Claude Haiku 4.5 | **89.0%** |
| Jev 1.13 | 87.0% |
| Gemini Flash-Lite | 86.8% |
| GPT-5.6 Terra | 86.8% |
| GPT-5.4 nano | 80.8% |

**Jev performed competitively** against traditional LLMs.

**Potential uses:** Agent guardrails, detecting risky requests, content screening.

*400 labeled examples. Classification alone is not a sufficient security boundary.*

---

## Slide 13 — Where Traditional LLMs Are Better

**Independent evaluation: Jev vs. an LLM-as-a-Judge**

| Short-answer evaluation | Agreement |
|---|---:|
| Jev | **95.5%** |
| LLM judge | 94.3% |

**Long-text factual consistency — correlation with expert ratings (higher is better)**

| Model | Correlation |
|---|---:|
| Jev | 0.47 |
| LLM judge | **0.72** |

**Short-evaluation cost and speed**

| Model | Cost per 1,000 | Median latency |
|---|---:|---:|
| Jev | **$0.021** | **171 ms** |
| LLM judge | $0.114 | 1,662 ms |

**Key takeaway:** Jev is effective for closed questions, while traditional LLMs can perform better on complex, long-text reasoning.

*OpenRouter evaluation: 88 short-answer judgments and 50 expert-rated summaries.*

---

## Slide 14 — Example 1: Customer Support Routing

**Jev · Illustrative example**

**Customer message:**

> I was charged twice for my subscription!

**Jev evaluates three questions:**

| Question | Example decision |
|---|---|
| Department | Billing |
| Severity | High |
| Urgency | 0.91 |

```text
Customer message
       ↓
      Jev
       ↓
Department + Severity + Urgency
       ↓
Billing team / priority queue
```

**Result:** Automatically route the ticket to the Billing team and prioritize it.


---

## Slide 15 — Example 2: Jev Playing Doom

**Real Jev demonstration**

### Can AI Make Decisions Fast Enough to Play Doom?

**Visual:** Insert the Doom gameplay screenshot/demo featured in the original Jev materials.

**How it works:**

- Reads **structured game state**, not screenshots.
- Evaluates enemy positions, health, ammunition, and goals.
- Chooses actions such as moving, firing, and dodging.

**Reported demo metrics:**

| Metric | Reported value |
|---|---:|
| Decisions per second | **~10** |
| Estimated hourly API cost | **~$7** |

**Results:**

- Demonstrated a continuous AI decision-making loop.
- Reacted to changing situations during gameplay.
- Showed that structured AI decisions can support real-time interaction.

**Key takeaway:** Jev can make decisions quickly enough for interactive applications, even though a traditional scripted Doom bot may play better.

*Demo speed and cost are reported by TypeSafe, not independently verified performance benchmarks.*

**Source:** [TypeSafe — Introducing System One Models and Jev](https://typesafe.ai/blog/introducing-system-one-models-and-jev)

---

## Slide 16 — OpenAI Introduces Its Own Decision AI

### OpenAI Decisions API — Powered by GPT-6 Luna

- **September 29, 2026:** Initial preview announcement.
- **October 6, 2026:** Public beta.
- **October 22, 2026:** General availability.
- Supports text, images, and structured data.
- Returns choices, scores, and probabilities.
- Designed for fast decisions in applications and AI agents.

**Key message:** OpenAI has introduced its own decision-focused API, addressing many of the same problems as Jev.

**Visual:** Insert an OpenAI Decisions API illustration or screenshot from the official documentation.

**Source:** [OpenAI — Decisions API documentation](https://developers.openai.com/api/docs/guides/decisions)

---

## Slide 17 — Example 3: AI Driving Decisions

**OpenAI Decisions API · Official animated demo**

### Which Lane Should the Car Choose?

**Visual:** Insert the animated **Driving** example from the official documentation.

| Possible action | Example probability |
|---|---:|
| Lane 1 | 0.03 |
| **Lane 2** | **0.94** |
| Lane 3 | 0.03 |

- **Input:** Road scene.
- **Decision:** Choose a lane from three options.
- **Output:** Lane 2 — probability **0.94**.

**Animation:** [Official Decisions API — Select from fixed options](https://developers.openai.com/api/docs/guides/decisions#select-from-fixed-options) (select the **Driving** tab).

*Conceptual demonstration, not a certified autonomous-driving system.*

---

## Slide 18 — Example 4: Document Classification

**OpenAI Decisions API · Official animated demo**

### Automatically Identify Document Types

**Visual:** Insert the animated **Document type** example from the official documentation.

| Document category | Example probability |
|---|---:|
| **Invoice** | **1.00** |
| Receipt | 0.00 |
| Contract | 0.00 |

- **Input:** Document image.
- **Decision:** Invoice, receipt, or contract?
- **Output:** Document category with probabilities.

**Result:** Business software can route the document into the correct processing workflow.

**Animation:** [Official Decisions API — Select from fixed options](https://developers.openai.com/api/docs/guides/decisions#select-from-fixed-options) (select the **Document type** tab).

---

## Slide 19 — When Should We Use Jev?

| Task | Recommended approach |
|---|---|
| Classify thousands of support tickets | Jev / Decisions API |
| Score or prioritize requests | Jev / Decisions API |
| Route requests to departments | Jev / Decisions API |
| Detect potentially unsafe content | Decision model + policy checks |
| Generate articles, emails, or code | ChatGPT / Claude |
| Solve complex architecture problems | Reasoning LLM |
| Enforce exact business rules | Ordinary code |

**Best approach:** Use decision models for fast, bounded decisions and traditional LLMs for generation and complex reasoning.

---

## Slide 20 — Jev Doesn't Replace LLMs. It Complements Them.

### Three Things to Remember

**1. Fast and efficient**

Independent benchmarks showed lower latency and cost than the tested general-purpose LLMs.

**2. Specialized, not universally smarter**

Strong at structured decisions, but not always more accurate on complex tasks.

**3. Built for real applications**

Combine decision models, traditional LLMs, and deterministic code.

---

## Sources and Visual References

- [TypeSafe — Introducing System One Models and Jev](https://typesafe.ai/blog/introducing-system-one-models-and-jev)
- [Hugging Face — OpenAI Decisions API vs. Jev: A Practical Guide](https://huggingface.co/blog/a2aprotocol/openai-decisions-api-vs-jev-a-practical-guide)
- [DigitalOcean — What Is Jev?](https://www.digitalocean.com/resources/articles/what-is-jev)
- [AY Automate — Independent Jev vs. LLM Benchmark](https://www.ayautomate.com/blog/jev-vs-llm-benchmark)
- [OpenRouter — Jev vs. LLM as a Judge](https://openrouter.ai/blog/tutorials/jev-vs-llm-as-a-judge/)
- [OpenAI — Decisions API Guide and Animated Demos](https://developers.openai.com/api/docs/guides/decisions)
- [TypeSafe AI Playground](https://console.typesafe.ai/)

