export default function Loading() {
  return (
    <main className="min-h-screen bg-black p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 animate-pulse">

        <div className="h-40 bg-zinc-900 rounded-3xl lg:col-span-2" />

        <div className="h-40 bg-zinc-900 rounded-3xl" />
        <div className="h-40 bg-zinc-900 rounded-3xl" />

        <div className="h-40 bg-zinc-900 rounded-3xl lg:col-span-2" />

      </div>
    </main>
  );
}