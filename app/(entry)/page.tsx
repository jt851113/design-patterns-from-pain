import Link from "next/link";

export default function LanguageEntryPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center gap-8 px-6 py-16">
      <div className="space-y-3">
        <h1 className="text-4xl font-bold tracking-tight">
          Design Patterns from Pain
        </h1>
        <p className="text-lg text-slate-600">Choose a language to continue.</p>
      </div>
      <nav aria-label="Language selection" className="flex flex-wrap gap-4">
        <Link
          className="rounded-lg bg-slate-900 px-5 py-3 font-medium text-white"
          href="/zh-TW"
        >
          繁體中文
        </Link>
        <Link
          className="rounded-lg border border-slate-300 px-5 py-3 font-medium"
          href="/en"
        >
          English
        </Link>
      </nav>
    </main>
  );
}
