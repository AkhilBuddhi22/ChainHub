import {authOptions} from "@/app/api/auth/[...nextauth]/route";
import PageButtonsForm from "@/components/forms/PageButtonsForm";
import PageLinksForm from "@/components/forms/PageLinksForm";
import PageSettingsForm from "@/components/forms/PageSettingsForm";
import UsernameForm from "@/components/forms/UsernameForm";
import SectionBox from "@/components/layout/SectionBox";
import dbConnect from "@/libs/mongoose";
import {Page} from "@/models/Page";
import {User} from "@/models/User";
import {getServerSession} from "next-auth";
import {redirect} from "next/navigation";

export default async function AccountPage({searchParams}) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return redirect('/');
  }

  await dbConnect();
  const user = await User.findOne({ email: session.user.email });
  const page = await Page.findOne({ owner: session.user.email });

  // If the user has no page yet, show the username claim flow
  if (!page) {
    const desiredUsername = (await searchParams)?.desiredUsername || '';
    return (
      <div className="mx-auto max-w-4xl">
        <SectionBox>
          <UsernameForm desiredUsername={desiredUsername} />
        </SectionBox>
      </div>
    );
  }

  // Serialize Mongoose documents to plain objects for client components
  const plainPage = JSON.parse(JSON.stringify(page));
  const plainUser = user ? JSON.parse(JSON.stringify(user)) : null;

  // Otherwise, render the full editor experience
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <header className="mb-2">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-indigo-600">Workspace</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">My page</h1>
        <p className="mt-2 text-slate-600">Customize how people see and connect with you.</p>
      </header>
      <PageSettingsForm page={plainPage} user={plainUser} />
      <PageLinksForm page={plainPage} user={plainUser} />
      <PageButtonsForm user={plainUser} page={plainPage} />
    </div>
  );
}
