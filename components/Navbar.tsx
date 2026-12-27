import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/90 backdrop-blur-md">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
        <Link
          href="/"
          className="text-lg font-semibold tracking-tight text-white"
        >
          Task Manager Pro
        </Link>

        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="text-sm text-white/70 transition hover:text-white"
          >
            Inicio
          </Link>
          <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-200">
            Demo local
          </span>
        </div>
      </nav>
    </header>
  );
}
