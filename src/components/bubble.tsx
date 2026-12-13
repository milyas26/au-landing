/* Identity motif: the key phrase of each heading sits in a chat bubble. */
export function Bubble({ children, tone = "brand" }: { children: React.ReactNode; tone?: "brand" | "coral" }) {
  return (
    <span
      className={`mx-0.5 inline-block -rotate-2 rounded-[0.45em] rounded-bl-[0.1em] px-[0.3em] pb-[0.08em] text-white ${
        tone === "brand" ? "bg-brand" : "bg-coral"
      }`}
    >
      {children}
    </span>
  );
}
