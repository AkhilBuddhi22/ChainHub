'use client';
import LogoutButton from "@/components/buttons/LogoutButton";
import {faFileLines} from "@fortawesome/free-regular-svg-icons";
import {faArrowLeft, faChartLine} from "@fortawesome/free-solid-svg-icons";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import Link from "next/link";
import {usePathname} from "next/navigation";

export default function AppSidebar() {
  const path = usePathname();
  return (
    <nav aria-label="Workspace navigation" className="flex flex-col gap-1 text-sm font-medium text-slate-600">
      <Link
        href="/account"
        aria-current={path === '/account' ? 'page' : undefined}
        className={"flex items-center gap-3 rounded-xl px-3 py-3 transition " + (path === '/account' ? 'bg-indigo-50 text-indigo-700' : 'hover:bg-slate-50 hover:text-slate-900')}>
        <FontAwesomeIcon fixedWidth icon={faFileLines} className="h-4 w-4" />
        <span>My page</span>
      </Link>
      <Link
        href="/analytics"
        aria-current={path === '/analytics' ? 'page' : undefined}
        className={"flex items-center gap-3 rounded-xl px-3 py-3 transition " + (path === '/analytics' ? 'bg-indigo-50 text-indigo-700' : 'hover:bg-slate-50 hover:text-slate-900')}>
        <FontAwesomeIcon fixedWidth icon={faChartLine} className="h-4 w-4" />
        <span>Analytics</span>
      </Link>
      <LogoutButton
        iconLeft
        className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium text-slate-600 transition hover:bg-rose-50 hover:text-rose-700"
        iconClasses="h-4 w-4"
      />
      <Link href="/" className="mt-4 flex items-center gap-3 rounded-xl border-t border-slate-200 px-3 pt-5 text-xs font-medium text-slate-500 transition hover:text-indigo-700">
        <FontAwesomeIcon icon={faArrowLeft} className="h-3 w-3" />
        <span>Back to website</span>
      </Link>
    </nav>
  );
}
