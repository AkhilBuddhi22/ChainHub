
import {authOptions} from "@/app/api/auth/[...nextauth]/route";
import LogoutButton from "@/components/buttons/LogoutButton";
import BrandMark from "@/components/BrandMark";
import {getServerSession} from "next-auth";
import Link from "next/link";

export default async function Header() {
  const session = await getServerSession(authOptions);
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 py-3 backdrop-blur-xl">
      <div className="mx-auto flex h-12 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="group flex items-center gap-2.5 text-slate-900">
          <BrandMark className="h-9 w-9 transition group-hover:-rotate-3" />
          <span className="text-lg font-bold tracking-tight">ChainHub</span>
        </Link>
        <nav aria-label="Main navigation" className="flex items-center gap-0.5 text-xs font-medium text-slate-600 sm:gap-2 sm:text-sm">
          {!!session && (
            <>
              <Link href="/account" className="rounded-lg px-2 py-2 transition hover:bg-slate-100 hover:text-indigo-700 sm:px-3">
                My Page
              </Link>
              <Link href="/analytics" className="rounded-lg px-2 py-2 transition hover:bg-slate-100 hover:text-indigo-700 sm:px-3">Analytics</Link>
              <LogoutButton />
            </>
          )}
          {!session && (
            <>
              <Link href="/login" className="rounded-lg px-2 py-2 transition hover:bg-slate-100 hover:text-indigo-700 sm:px-3">Sign in</Link>
              <Link href="/login" className="rounded-lg bg-indigo-600 px-3 py-2 text-white shadow-sm transition hover:bg-indigo-700 sm:px-4">Get started</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
