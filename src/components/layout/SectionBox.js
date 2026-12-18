export default function SectionBox({children}) {
  return (
    <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-7">
      {children}
    </section>
  );
}