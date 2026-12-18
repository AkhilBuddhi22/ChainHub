'use client';
import {savePageLinks} from "@/actions/pageActions";
import SubmitButton from "@/components/buttons/SubmitButton";
import SectionBox from "@/components/layout/SectionBox";
import {upload} from "@/libs/upload";
import {faCloudArrowUp, faGripLines, faLink, faPlus, faSave, faTrash} from "@fortawesome/free-solid-svg-icons";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import Image from "next/image";
import {useState} from "react";
import toast from "react-hot-toast";
import {ReactSortable} from "react-sortablejs";

export default function PageLinksForm({page,user}) {
  const [links,setLinks] = useState(page.links || []);
  async function save() {
    await savePageLinks(links);
    toast.success('Saved!');
  }
  function addNewLink() {
    setLinks(prev => {
      return [...prev, {
        key: Date.now().toString(),
        title:'',
        subtitle:'',
        icon:'',
        url:'',
      }];
    });
  }
  function handleUpload(ev, linkKeyForUpload) {
    upload(ev, uploadedImageUrl => {
      setLinks(prevLinks => {
        const newLinks = [...prevLinks];
        newLinks.forEach((link,index) => {
          if (link.key === linkKeyForUpload) {
            link.icon = uploadedImageUrl;
          }
        });
        return newLinks;
      });
    });
  }
  function handleLinkChange(keyOfLinkToChange, prop, ev) {
    const value = ev.target.value;
    setLinks(prev => prev.map(link => (
      link.key === keyOfLinkToChange
        ? {...link, [prop]: value}
        : link
    )));
  }
  function removeLink(linkKeyToRemove) {
    setLinks(prevLinks =>
      [...prevLinks].filter(l => l.key !== linkKeyToRemove)
    );
  }
  return (
    <SectionBox>
      <form action={save} className="space-y-5">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-950">Links</h2>
            <p className="mt-1 text-sm text-slate-500">Add the destinations you want people to visit.</p>
          </div>
        <button
          onClick={addNewLink}
          type="button"
          className="inline-flex items-center justify-center gap-2 self-start rounded-xl border border-indigo-100 bg-indigo-50 px-4 py-2.5 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-100 sm:self-auto">
          <FontAwesomeIcon className="rounded-full bg-indigo-600 p-1 text-white" icon={faPlus} />
          <span>Add a link</span>
        </button>
        </header>
        <div className="space-y-4">
          <ReactSortable
            handle={'.handle'}
            list={links} setList={setLinks}>
            {links.map(l => (
              <div key={l.key} className="grid gap-5 rounded-2xl border border-slate-200 bg-slate-50/80 p-4 sm:p-5 md:grid-cols-[150px_1fr] md:items-center">
                <div className="text-center">
                  <div className="mb-3 flex items-center justify-center gap-2 text-xs font-medium text-slate-400">
                  <FontAwesomeIcon
                    className="handle cursor-ns-resize"
                    icon={faGripLines} />
                    Drag to reorder
                  </div>
                  <div className="mx-auto flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-white text-indigo-600 shadow-sm">
                    {l.icon ? (
                      <Image
                        className="h-full w-full object-cover"
                        src={l.icon}
                        alt="Link icon"
                        width={64} height={64} />
                    ) : (
                      <FontAwesomeIcon size="xl" icon={faLink} className="" />
                    )}
                  </div>
                  <input
                    onChange={ev => handleUpload(ev,l.key)}
                    id={'icon'+l.key}
                    type="file"
                    accept="image/*"
                    className="hidden"/>
                  <label htmlFor={'icon'+l.key} className="mt-3 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-indigo-200 hover:text-indigo-700">
                    <FontAwesomeIcon icon={faCloudArrowUp} className="" />
                    <span>Upload icon</span>
                  </label>
                </div>
                <div className="min-w-0">
                  <label className="input-label">Link title</label>
                  <input
                    value={l.title}
                    onChange={ev => handleLinkChange(l.key, 'title', ev)}
                    type="text" placeholder="e.g. My portfolio"/>
                  <label className="input-label">Description</label>
                  <input
                    value={l.subtitle}
                    onChange={ev => handleLinkChange(l.key, 'subtitle', ev)}
                    type="text" placeholder="A short note about this link"/>
                  <label className="input-label">Destination URL</label>
                  <input
                    value={l.url}
                    onChange={ev => handleLinkChange(l.key, 'url', ev)}
                    type="text" placeholder="https://example.com"/>
                  <button
                    onClick={() => removeLink(l.key)}
                    type="button"
                    className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-rose-600 transition hover:bg-rose-50">
                    <FontAwesomeIcon icon={faTrash} className="" />
                    Remove link
                  </button>
                </div>
              </div>
            ))}
          </ReactSortable>
        </div>
        <div className="border-t border-slate-200 pt-5">
          <SubmitButton className="max-w-xs mx-auto">
            <FontAwesomeIcon icon={faSave} className="" />
            <span>Save</span>
          </SubmitButton>
        </div>
      </form>
    </SectionBox>
  );
}