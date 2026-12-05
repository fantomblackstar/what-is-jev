// Three fictional documents for the local classification animation.
export const documentExamples = [
  {
    category: "Invoice",
    eyebrow: "Payment request",
    reference: "INV-0248",
    title: "Design services",
    description: "An invoice requests payment for completed work.",
    fields: [
      ["From", "Northstar Studio"],
      ["Bill to", "Sample Client"],
      ["Due", "14 days after issue"],
    ],
    lines: [
      ["Design audit", "$900.00"],
      ["Component library", "$380.00"],
    ],
    totalLabel: "Amount due",
    total: "$1,280.00",
    detail: "Invoice number, itemized services, and a payment due date.",
    color: "#4764d4",
    tint: "#e9edff",
    route: "Accounts payable",
  },
  {
    category: "Receipt",
    eyebrow: "Payment confirmation",
    reference: "REC-0196",
    title: "Office supplies",
    description: "A receipt confirms that a purchase has already been paid.",
    fields: [
      ["Merchant", "Maple Supply"],
      ["Payment", "Card · paid"],
      ["Status", "Completed"],
    ],
    lines: [
      ["Notebooks", "$30.00"],
      ["Stationery", "$56.40"],
    ],
    totalLabel: "Total paid",
    total: "$86.40",
    detail: "Merchant details, purchased items, and proof of payment.",
    color: "#178679",
    tint: "#e1f3ed",
    route: "Expense tracking",
  },
  {
    category: "Contract",
    eyebrow: "Service agreement",
    reference: "AGR-0083",
    title: "Project agreement",
    description: "A contract records the terms agreed between two parties.",
    fields: [
      ["Parties", "Studio A / Client B"],
      ["Term", "3 months"],
      ["Scope", "Design & delivery"],
    ],
    lines: [
      ["Deliverables", "Defined in scope"],
      ["Payment terms", "Monthly billing"],
    ],
    totalLabel: "Signatures",
    total: "2 parties",
    detail: "Named parties, obligations, agreement terms, and signatures.",
    color: "#8b5bc7",
    tint: "#f0e7fa",
    route: "Contract review",
  },
];

export function documentFrame(tick) {
  const index = ((tick % 3) + 3) % 3;
  const confidence = 90 + ((tick * 5 + 6) % 9);
  const alternatives = [0, 1, 2].filter((i) => i !== index);
  const remaining = 100 - confidence;
  const first = Math.round(remaining * (index === 2 ? 2 / 3 : 3 / 4));
  const probabilities = [0, 0, 0];
  probabilities[index] = confidence;
  probabilities[alternatives[0]] = first;
  probabilities[alternatives[1]] = remaining - first;
  return { index, document: documentExamples[index], probabilities };
}
