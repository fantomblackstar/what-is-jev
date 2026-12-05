import InteractiveBarRow from "./InteractiveBarRow";
const colors = [
  { color: "#4764d4", tint: "#e9edff" },
  { color: "#8b5bc7", tint: "#f0e7fa" },
  { color: "#178679", tint: "#e1f3ed" },
];
export default function Probability({ values }) {
  return (
    <div className="my-4 space-y-1">
      {values.map(([label, value], i) => (
        <InteractiveBarRow
          key={label}
          label={label}
          value={value}
          display={value.toFixed(2)}
          max={1}
          {...colors[i % colors.length]}
          compact
        />
      ))}
    </div>
  );
}
