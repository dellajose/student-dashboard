export default function HroTile() {
  return (
    <article className="relative overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900 p-8">
      
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-cyan-500/10" />

      <div className="relative">
        <h1 className="text-4xl font-bold">
          Welcome Back, Della 👋
        </h1>

        <p className="mt-4 text-zinc-400">
          🔥 12 Day Learning Streak
        </p>
      </div>
    </article>
  );
}