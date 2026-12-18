import {authOptions} from "@/app/api/auth/[...nextauth]/route";
import HeroForm from "@/components/forms/HeroForm";
import {getServerSession} from "next-auth";
import Link from "next/link";

export default async function Home() {
  const session = await getServerSession(authOptions);
  return (
    <section className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-14 sm:px-8 md:py-20 lg:grid-cols-[1.05fr_.95fr] lg:gap-16">
      <div className="max-w-2xl">
        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-3.5 py-1.5 text-sm font-semibold text-indigo-700 shadow-sm">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          Your digital presence, together
        </div>
        <h1 className="mt-7 text-5xl font-bold leading-[1.06] tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
          Everything you share,
          <span className="mt-1 block bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
            one click away.
          </span>
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600 sm:text-xl">
          Share your links, social profiles, and contact details from one beautiful page.
        </p>
        {session?.user && (
          <Link href="/account" className="mt-5 inline-flex items-center gap-2 font-semibold text-indigo-700 transition hover:text-indigo-900">
            Open your page editor <span aria-hidden="true">→</span>
          </Link>
        )}
        <div className="mt-8">
          <HeroForm user={session?.user} />
        </div>
        <p className="mt-3 text-sm text-slate-500">Free to start · Your links, one simple address</p>
      </div>
      <div className="relative mx-auto hidden w-full max-w-lg lg:block">
        <div className="absolute -left-8 top-12 h-56 w-56 rounded-full bg-blue-200/60 blur-3xl" />
        <div className="absolute -right-6 bottom-8 h-48 w-48 rounded-full bg-violet-200/70 blur-3xl" />
        <div className="relative rotate-1 rounded-[2rem] border border-white/80 bg-white p-3 shadow-2xl shadow-indigo-200/60">
          <div className="rounded-[1.5rem] bg-gradient-to-br from-indigo-600 via-blue-600 to-violet-600 p-7 text-white">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em]">Your page</span>
              <span className="text-sm text-white/75">chainhub.to/you</span>
            </div>
            <div className="mx-auto mt-8 flex h-20 w-20 items-center justify-center rounded-full border-4 border-white/30 bg-white/20 text-2xl font-bold shadow-lg">
              Y
            </div>
            <h2 className="mt-4 text-center text-2xl font-bold">Your name</h2>
            <p className="mt-1 text-center text-sm text-white/75">A little space for everything you do</p>
            <div className="mt-7 space-y-3">
              <div className="rounded-xl border border-white/15 bg-white/95 p-4 text-slate-800 shadow-lg">
                <p className="text-xs font-semibold uppercase tracking-wide text-indigo-500">Featured link</p>
                <p className="mt-1 font-semibold">Your latest project</p>
              </div>
              <div className="flex gap-3">
                <div className="h-12 flex-1 rounded-xl bg-white/15" />
                <div className="h-12 flex-1 rounded-xl bg-white/15" />
                <div className="h-12 flex-1 rounded-xl bg-white/15" />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute -bottom-5 -left-8 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-xl">
          <p className="text-xs font-medium text-slate-500">Everything in one place</p>
          <p className="mt-0.5 font-bold text-slate-900">Simple. Shareable. Yours.</p>
        </div>
      </div>
    </section>
  )
}
