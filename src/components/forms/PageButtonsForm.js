'use client';

import {savePageButtons} from "@/actions/pageActions";
import SubmitButton from "@/components/buttons/SubmitButton";
import SectionBox from "@/components/layout/SectionBox";
import { ReactSortable } from "react-sortablejs";
import {
  faDiscord,
  faFacebook,
  faGithub, faInstagram, faInstagramSquare, faTelegram,
  faTiktok,
  faWhatsapp,
  faYoutube
} from "@fortawesome/free-brands-svg-icons";
import {faEnvelope, faGripLines, faMobile, faPlus, faSave, faTrash} from "@fortawesome/free-solid-svg-icons";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {useState} from "react";
import toast from "react-hot-toast";

export const allButtons = [
  {key: 'email', 'label': 'e-mail', icon: faEnvelope, placeholder: 'test@example.com'},
  {key: 'mobile', 'label': 'mobile', icon: faMobile, placeholder: '+46 123 123 123'},
  {key: 'instagram', 'label': 'instagram', icon: faInstagram, placeholder: 'https://instagram.com/profile/...'},
  {key: 'facebook', 'label': 'facebook', icon: faFacebook},
  {key: 'discord', 'label': 'discord', icon: faDiscord},
  {key: 'tiktok', 'label': 'tiktok', icon: faTiktok},
  {key: 'youtube', 'label': 'youtube', icon: faYoutube},
  {key: 'whatsapp', 'label': 'whatsapp', icon: faWhatsapp},
  {key: 'github', 'label': 'github', icon: faGithub},
  {key: 'telegram', 'label': 'telegram', icon: faTelegram},
];

function upperFirst(str) {
  return str.slice(0,1).toUpperCase() + str.slice(1);
}

export default function PageButtonsForm({user,page}) {

  const pageSavedButtonsKeys = Object.keys(page?.buttons || {});
  const pageSavedButtonsInfo = pageSavedButtonsKeys
    .map(k => allButtons.find(b => b.key === k)).filter(Boolean);
  const [activeButtons, setActiveButtons] = useState(pageSavedButtonsInfo);

  function addButtonToProfile(button) {
    setActiveButtons(prevButtons => {
      return [...prevButtons, button];
    });
  }

  async function saveButtons(formData) {
    await savePageButtons(formData);
    toast.success('Settings saved!');
  }

  function removeButton({key:keyToRemove}) {
    setActiveButtons(prevButtons => {
      return prevButtons
        .filter(button => button.key !== keyToRemove);
    });
  }

  const availableButtons = allButtons.filter(b1 => !activeButtons.find(b2 => b1.key === b2.key));

  return (
    <SectionBox>
      <form action={saveButtons} className="space-y-5">
        <header>
          <h2 className="text-xl font-bold text-slate-950">Contact buttons</h2>
          <p className="mt-1 text-sm text-slate-500">Choose the ways people can reach or follow you.</p>
        </header>
        <ReactSortable
          handle=".handle"
          list={activeButtons}
          setList={setActiveButtons}>
          {activeButtons.map(b => (
            <div key={b.key} className="mb-3 grid gap-3 rounded-xl border border-slate-200 bg-slate-50/80 p-3 sm:grid-cols-[190px_1fr] sm:items-center">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                <FontAwesomeIcon
                  icon={faGripLines}
                  className="handle cursor-pointer p-2 text-slate-400" />
                <FontAwesomeIcon icon={b.icon} className="text-indigo-600" />
                <span>{upperFirst(b.label)}</span>
              </div>
              <div className="flex min-w-0 gap-2">
                <input
                  className="!mb-0"
                  placeholder={b.placeholder}
                  name={b.key}
                  defaultValue={page.buttons?.[b.key]}
                  type="text" />
                <button
                  onClick={() => removeButton(b)}
                  type="button"
                  aria-label={"Remove " + b.label + " button"}
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-rose-100 bg-white text-rose-500 transition hover:bg-rose-50">
                  <FontAwesomeIcon icon={faTrash} className="" />
                </button>
              </div>
            </div>
          ))}
        </ReactSortable>
        <div className="border-y border-slate-200 py-5">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-500">Add a contact option</p>
          <div className="flex flex-wrap gap-2">
          {availableButtons.map(b => (
            <button
              key={b.key}
              type="button"
              onClick={() => addButtonToProfile(b)}
              className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-600 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700">
              <FontAwesomeIcon icon={b.icon} className="" />
              <span>
                {upperFirst(b.label)}
              </span>
              <FontAwesomeIcon icon={faPlus} className="text-xs" />
            </button>
          ))}
          </div>
        </div>
        <div className="max-w-xs">
          <SubmitButton>
            <FontAwesomeIcon icon={faSave} className="" />
            <span>Save</span>
          </SubmitButton>
        </div>
      </form>
    </SectionBox>
  );
}
