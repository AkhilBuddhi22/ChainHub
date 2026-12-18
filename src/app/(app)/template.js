import {authOptions} from "@/app/api/auth/[...nextauth]/route";
import BrandMark from "@/components/BrandMark";
import AppSidebar from "@/components/layout/AppSidebar";
import {Page} from "@/models/Page";
import {faBars, faLink} from "@fortawesome/free-solid-svg-icons";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import dbConnect from "@/libs/mongoose";
import {getServerSession} from "next-auth";
import Image from "next/image";
import Link from "next/link";
import {redirect} from "next/navigation";
import {Toaster} from "react-hot-toast";
import {Suspense} from "react";

export default async function AppTemplate({children}) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return redirect('/');
  }

  return (
    <Suspense fallback={<p role="status" className="mx-auto max-w-lg p-6">Loading your dashboard…</p>}>
      <Dashboard session={session}>{children}</Dashboard>
    </Suspense>
  );
}

async function Dashboard({session, children}) {
  let page;
  try {
    await dbConnect();
    page = await Page.findOne({owner: session.user.email});
  } catch {
    return (
      <main className="flex min-h-screen items-center justify-center px-5 py-12">
        <section className="w-full max-w-lg rounded-3xl border border-amber-200 bg-white p-8 text-center shadow-xl shadow-slate-200/60">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 text-xl text-amber-700">!</div>
          <h1 className="mt-5 text-2xl font-bold text-slate-900">Your dashboard is temporarily unavailable</h1>
          <p className="my-3 leading-6 text-slate-600">ChainHub couldn’t load your page from the database. Refresh this page to try again.</p>
          <Link href="/" className="mt-3 inline-flex rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-700">Back to home</Link>
        </section>
      </main>
    );
  }

  return (
    <>
      <Toaster position="bottom-right" />
      <main className="min-h-screen bg-slate-50 md:flex">
        <label htmlFor="navCb" className="fixed left-4 top-4 z-30 inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 font-medium text-slate-700 shadow-lg md:hidden">
          <FontAwesomeIcon icon={faBars} className="" />
          <span>Menu</span>
        </label>
        <input id="navCb" type="checkbox" className="hidden" />
        <label htmlFor="navCb" aria-label="Close navigation" className="backdrop fixed inset-0 z-30 hidden bg-slate-950/40 backdrop-blur-sm md:hidden" />
        <aside className="fixed inset-y-0 -left-72 z-40 w-72 border-r border-slate-200 bg-white px-5 py-6 shadow-xl transition-all md:sticky md:left-0 md:top-0 md:z-10 md:h-screen md:w-64 md:shadow-none">
          <div className="flex h-full flex-col">
            <Link href="/" className="mb-9 flex items-center gap-3 px-2">
              <BrandMark className="h-10 w-10" />
              <span className="text-lg font-bold tracking-tight text-slate-900">ChainHub</span>
            </Link>
            <div className="mb-7 rounded-2xl bg-slate-50 p-4 text-center">
              <div className="mx-auto aspect-square w-20 overflow-hidden rounded-full border-4 border-white bg-indigo-100 shadow-sm">
                {session.user.image ? (
                  <Image src={session.user.image} width={256} height={256} alt="Avatar" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center rounded-full bg-indigo-700 text-2xl font-semibold text-white">
                    {session.user.name?.trim().charAt(0).toUpperCase() || '?'}
                  </div>
                )}
              </div>
              <p className="mt-3 truncate text-sm font-semibold text-slate-800">{session.user.name || 'Your account'}</p>
              <p className="mt-1 truncate text-xs text-slate-500">{session.user.email}</p>
              {page && (
                <Link
                  target="_blank"
                  rel="noopener noreferrer"
                  href={'/'+page.uri}
                  className="mt-3 inline-flex max-w-full items-center gap-1 rounded-full bg-white px-3 py-1.5 text-sm font-semibold text-indigo-700 shadow-sm transition hover:bg-indigo-50">
                  <FontAwesomeIcon size="sm" icon={faLink} className="" />
                  <span className="truncate">{page.uri}</span>
                </Link>
              )}
            </div>
            <AppSidebar />
            <div className="mt-auto rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-600 p-4 text-white">
              <p className="text-sm font-semibold">Make it yours</p>
              <p className="mt-1 text-xs leading-5 text-white/80">Keep your links and profile up to date.</p>
            </div>
          </div>
        </aside>
        <div className="min-w-0 grow">
          <div className="mx-auto max-w-6xl px-4 pb-10 pt-20 md:px-8 md:pb-12 md:pt-10">
            {children}
          </div>
        </div>
      </main>
    </>
  );
}
