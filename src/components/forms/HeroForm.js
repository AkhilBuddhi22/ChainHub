'use client';

import {signIn} from "next-auth/react";
import {useRouter} from "next/navigation";
import {useEffect} from "react";

export default function HeroForm({user}) {
  const router = useRouter();
  useEffect(() => {
    if (user) {
      const username = window.localStorage.getItem('desiredUsername');
      if (!username) return;
      window.localStorage.removeItem('desiredUsername');
      router.replace('/account?desiredUsername=' + encodeURIComponent(username));
    }
  }, [router, user]);
  async function handleSubmit(ev) {
    ev.preventDefault();
    const form = ev.target;
    const input = form.querySelector('input');
    const username = input.value.trim();
    if (username.length > 0) {
      const callbackUrl = '/account?desiredUsername=' + encodeURIComponent(username);
      if (user) {
        router.push(callbackUrl);
      } else {
        await signIn('google', {callbackUrl});
      }
    }
  }
  return (
    <form
      onSubmit={handleSubmit}
      className="flex max-w-2xl flex-col gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-200/70 sm:flex-row sm:items-center">
      <div className="flex min-w-0 flex-1 items-center px-2">
        <span className="whitespace-nowrap text-sm font-semibold text-slate-500">chainhub.to/</span>
        <input
          type="text"
          className="!mb-0 !border-0 !bg-transparent !px-2 !py-3 !shadow-none !ring-0"
          aria-label="Choose a username"
          placeholder="yourname"
          autoComplete="off"/>
      </div>
      <button
        type="submit"
        className="whitespace-nowrap rounded-xl bg-indigo-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-200">
        Create your page
      </button>
    </form>
  );
}
