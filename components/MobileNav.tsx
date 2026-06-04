"use client";

export default function MobileNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 md:hidden bg-zinc-950 border-t border-zinc-800 p-4">
      <div className="flex justify-around">
        <button>🏠</button>
        <button>📚</button>
        <button>📈</button>
      </div>
    </nav>
  );
}