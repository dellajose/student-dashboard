export default function ActivityTile() {
  return (
    <article className="bg-zinc-900 rounded-3xl p-6">
      <h2 className="font-bold mb-4">
        Activity
      </h2>

      <div className="grid grid-cols-7 gap-2">
        {Array.from({ length: 28 }).map((_, index) => (
          <div
            key={index}
            className="h-4 w-4 rounded bg-green-500"
          />
        ))}
      </div>
    </article>
  );
}