
export default function ProgressBar({
  progress = 0,
  height = 'h-2',
}) {
  const safeProgress = Math.min(
    100,
    Math.max(0, progress),
  )

  return (
    <div
      className={`w-full overflow-hidden rounded-full bg-slate-800 ${height}`}
    >
      <div
        className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-500"
        style={{
          width: `${safeProgress}%`,
        }}
      />
    </div>
  )
}
