export default function DifficultyBadge({ level }) {
  const styles = {
    beginner: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    intermediate: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    advanced: "bg-rose-500/10 text-rose-400 border-rose-500/20",
  };

  return (
    <span
      className={
        "inline-flex rounded-full border px-2.5 py-1 text-xs font-medium capitalize " +
        (styles[level] || styles.beginner)
      }
    >
      {level}
    </span>
  );
}
