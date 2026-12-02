import Link from "next/link";

export default function NotFound() {
  return (
    <div className="app-shell flex items-center justify-center p-8">
      <div className="panel max-w-lg rounded-xl p-8 text-center">
        <p className="label mb-3">Signal lost</p>
        <h1 className="mb-3 text-3xl font-semibold">Page not found</h1>
        <p className="text-sm leading-6 text-[var(--muted)] mb-6">The requested coordinates are outside the expedition map.</p>
        <Link href="/" className="rounded-full border border-[var(--line-strong)] px-5 py-2 text-sm text-[var(--cyan)]">Return to surface</Link>
      </div>
    </div>
  );
}
