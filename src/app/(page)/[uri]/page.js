import {Page} from "@/models/Page";
import {User} from "@/models/User";
import {Event} from "@/models/Event";
import {
  faDiscord,
  faFacebook,
  faGithub,
  faInstagram, faTelegram,
  faTiktok,
  faWhatsapp,
  faYoutube
} from "@fortawesome/free-brands-svg-icons";
import {faEnvelope, faLink, faLocationDot, faMobile, faPhone} from "@fortawesome/free-solid-svg-icons";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import dbConnect from "@/libs/mongoose";
import Image from "next/image";
import Link from "next/link";

export const buttonsIcons = {
  email: faEnvelope,
  mobile: faPhone,
  instagram: faInstagram,
  facebook: faFacebook,
  discord: faDiscord,
  tiktok: faTiktok,
  youtube: faYoutube,
  whatsapp: faWhatsapp,
  github: faGithub,
  telegram: faTelegram,
};

function buttonLink(key, value) {
  if (key === 'mobile') {
    return 'tel:'+value;
  }
  if (key === 'email') {
    return 'mailto:'+value;
  }
  return value;
}

function getInitials(name) {
  if (!name || typeof name !== 'string') return '?';
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return '?';
  const first = parts[0][0] || '';
  const last = parts.length > 1 ? parts[parts.length - 1][0] || '' : '';
  return (first + last).toUpperCase() || '?';
}

export default async function UserPage({params}) {
  const {uri} = await params;
  await dbConnect();
  const page = await Page.findOne({uri});
  
  if (!page) {
    return (
      <div className="bg-blue-950 text-white min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Page Not Found</h1>
          <p className="text-white/70">The page &quot;{uri}&quot; does not exist.</p>
        </div>
      </div>
    );
  }
  
  const user = await User.findOne({email:page.owner});
  await Event.create({uri:uri, page:uri, type:'view'});
  const initials = getInitials(page.displayName || page.uri);
  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 px-4 py-12 text-white sm:px-6 sm:py-16">
      <div className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-indigo-600/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl" />
      <div className="relative mx-auto max-w-3xl">
        <Link href="/" className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-white/70 transition hover:text-white">
          <FontAwesomeIcon icon={faLink} className="" />
          ChainHub
        </Link>
        <section className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.06] shadow-2xl shadow-black/30 backdrop-blur">
          <div
            className="relative h-40 bg-cover bg-center sm:h-52"
            style={
              page.bgType === 'color'
                ? {backgroundColor:page.bgColor}
                : {backgroundImage:`url(${page.bgImage})`}
            }
          >
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent" />
          </div>
          <div className="px-5 pb-8 text-center sm:px-10 sm:pb-10">
            <div className="relative mx-auto -mt-16 mb-4 h-32 w-32">
              {user?.image ? (
                <Image
                  className="h-full w-full rounded-full border-4 border-slate-950 object-cover shadow-xl"
                  src={user.image}
                  alt="avatar"
                  width={256} height={256}
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center rounded-full border-4 border-slate-950 bg-gradient-to-br from-blue-500 to-violet-600 text-3xl font-semibold shadow-xl">
                  {initials}
                </div>
              )}
            </div>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{page.displayName || page.uri}</h1>
            {page.location && (
              <p className="mt-2 inline-flex items-center gap-2 text-sm text-white/65">
                <FontAwesomeIcon className="h-4" icon={faLocationDot} />
                {page.location}
              </p>
            )}
            {page.bio && (
              <p className="mx-auto mt-4 max-w-xl whitespace-pre-wrap leading-7 text-white/75">{page.bio}</p>
            )}
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {Object.keys(page.buttons || {}).map(buttonKey => {
                const icon = buttonsIcons[buttonKey];
                if (!icon || !page.buttons[buttonKey]) return null;
                return (
                  <Link
                    key={buttonKey}
                    href={buttonLink(buttonKey, page.buttons[buttonKey])}
                    aria-label={buttonKey}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white transition hover:-translate-y-0.5 hover:bg-white/20">
                    <FontAwesomeIcon className="h-5 w-5" icon={icon} />
                  </Link>
                );
              })}
            </div>
          </div>
          <div className="grid gap-3 border-t border-white/10 bg-black/10 p-5 sm:grid-cols-2 sm:p-8">
            {page.links.map(link => (
              <Link
                key={link.url}
                target="_blank"
                rel="noopener noreferrer"
                ping={'/api/click?' + new URLSearchParams({url: Buffer.from(link.url).toString('base64'), page: page.uri})}
                className="group flex min-h-24 items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.07] p-4 transition hover:-translate-y-0.5 hover:border-indigo-300/40 hover:bg-white/[0.12]"
                href={link.url}>
                <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-indigo-500 to-blue-600 text-white shadow-md">
                  {link.icon ? (
                    <Image
                      className="h-full w-full object-cover"
                      src={link.icon}
                      alt=""
                      width={64} height={64} />
                  ) : (
                    <FontAwesomeIcon icon={faLink} className="h-6 w-6" />
                  )}
                </div>
                <div className="min-w-0">
                  <h2 className="truncate font-semibold text-white transition group-hover:text-indigo-200">{link.title || 'Untitled link'}</h2>
                  {link.subtitle && <p className="mt-1 line-clamp-2 text-sm leading-5 text-white/55">{link.subtitle}</p>}
                </div>
              </Link>
            ))}
          </div>
        </section>
        <p className="mt-6 text-center text-xs text-white/40">Made with ChainHub</p>
      </div>
    </main>
  );
}
