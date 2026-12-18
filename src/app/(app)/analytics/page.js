import {authOptions} from "@/app/api/auth/[...nextauth]/route";
import Chart from "@/components/Chart";
import SectionBox from "@/components/layout/SectionBox";
import {Event} from "@/models/Event";
import {Page} from "@/models/Page";
import {faLink} from "@fortawesome/free-solid-svg-icons";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {isToday} from "date-fns";
import dbConnect from "@/libs/mongoose";
import {getServerSession} from "next-auth";
import {redirect} from "next/navigation";


export default async function AnalyticsPage() {
  const session = await getServerSession(authOptions);
  if (!session) {
    return redirect('/');
  }
  await dbConnect();
  const page = await Page.findOne({owner: session.user.email});

  if (!page) {
    return (
      <SectionBox>
        <p className="text-center">No page found. Create one first.</p>
      </SectionBox>
    );
  }

  const groupedViews = await Event.aggregate([
    {
      $match: {
        type: 'view',
        uri: page.uri,
      }
    },
    {
      $group: {
        _id: {
          $dateToString: {
            date: "$createdAt",
            format: "%Y-%m-%d"
          },
        },
        count: {
          "$count": {},
        }
      },
    },
    {
      $sort: {_id: 1}
    }
  ]);

  const clicks = await Event.find({
    page: page.uri,
    type: 'click',
  });

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <header className="mb-2">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-indigo-600">Your workspace</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Analytics</h1>
        <p className="mt-2 text-slate-600">A quick look at how people discover and use your page.</p>
      </header>
      <SectionBox>
        <div className="mb-5">
          <h2 className="text-lg font-semibold text-slate-900">Page views</h2>
          <p className="mt-1 text-sm text-slate-500">Daily views over time</p>
        </div>
        <Chart data={groupedViews.map(o => ({
          'date': o._id,
          'views': o.count,
        }))} />
      </SectionBox>
      <SectionBox>
        <div className="mb-5">
          <h2 className="text-lg font-semibold text-slate-900">Link performance</h2>
          <p className="mt-1 text-sm text-slate-500">Clicks on each link in your page</p>
        </div>
        {page.links && page.links.length > 0 ? (
          page.links.map(link => (
            <div key={link.title} className="grid gap-4 border-t border-slate-100 py-5 sm:grid-cols-[minmax(0,1fr)_auto_auto] sm:items-center">
              <div className="flex min-w-0 items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <FontAwesomeIcon icon={faLink} className="" />
                </div>
                <div className="min-w-0">
                  <h3 className="truncate font-semibold text-slate-800">{link.title || 'Untitled link'}</h3>
                  <p className="truncate text-sm text-slate-500">{link.subtitle || 'No description'}</p>
                  <a className="mt-1 block truncate text-xs text-indigo-600 hover:text-indigo-800" target="_blank" rel="noopener noreferrer" href={link.url}>{link.url}</a>
                </div>
              </div>
              <div className="flex items-center justify-between gap-2 rounded-xl bg-slate-50 px-4 py-3 sm:block sm:min-w-24 sm:text-center">
                <div className="text-2xl font-bold text-slate-900">
                  {clicks.filter(c => c.uri === link.url && isToday(c.createdAt)).length}
                </div>
                <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">Today</div>
              </div>
              <div className="flex items-center justify-between gap-2 rounded-xl bg-slate-50 px-4 py-3 sm:block sm:min-w-24 sm:text-center">
                <div className="text-2xl font-bold text-slate-900">
                  {clicks.filter(c => c.uri === link.url).length}
                </div>
                <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">Total</div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500">No links added yet</p>
        )}
      </SectionBox>
    </div>
  );
}
