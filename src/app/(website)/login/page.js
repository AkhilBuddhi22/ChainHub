import LoginWithGoogle from "@/components/buttons/LoginWithGoogle";

export default function LoginPage() {
  return (
    <section className="relative flex min-h-[calc(100vh-4.5rem)] items-center justify-center overflow-hidden px-5 py-14">
      <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-200/50 blur-3xl" />
      <div className="relative w-full max-w-md rounded-3xl border border-white bg-white/90 p-8 shadow-2xl shadow-slate-200/70 backdrop-blur sm:p-10">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-xl font-bold text-white shadow-lg shadow-indigo-200">
          C
        </div>
        <h1 className="mt-6 text-center text-3xl font-bold tracking-tight text-slate-950">
          Welcome to ChainHub
        </h1>
        <p className="mx-auto mb-8 mt-3 max-w-xs text-center leading-6 text-slate-500">
          Sign in to create and manage your personal link page.
        </p>
        <LoginWithGoogle />
        <p className="mt-6 text-center text-xs leading-5 text-slate-400">
          By continuing, you agree to use ChainHub responsibly.
        </p>
      </div>
    </section>
  );
}