'use client';
import {savePageSettings, saveProfileImage} from "@/actions/pageActions";
import SubmitButton from "@/components/buttons/SubmitButton";
import RadioTogglers from "@/components/formItems/radioTogglers";
import SectionBox from "@/components/layout/SectionBox";
import {upload} from "@/libs/upload";
import {faCloudArrowUp, faImage, faPalette, faSave, faUpload} from "@fortawesome/free-solid-svg-icons";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import Image from "next/image";
import {useState} from "react";
import toast from "react-hot-toast";


export default function PageSettingsForm({page,user}) {
  const [bgType, setBgType] = useState(page.bgType);
  const [bgColor, setBgColor] = useState(page.bgColor);
  const [bgImage, setBgImage] = useState(page.bgImage);
  const [avatar, setAvatar] = useState(user?.image || '');
  async function saveBaseSettings(formData) {
    const result = await savePageSettings(formData);
    if (result) {
      toast.success('Saved!');
    }
  }

  async function handleCoverImageChange(ev) {
    await upload(ev, link => {
      setBgImage(link);
    });
  }
  async function handleAvatarImageChange(ev) {
    const link = await upload(ev);
    if (!link) return;

    try {
      const saved = await saveProfileImage(link);
      if (!saved) {
        toast.error('The image uploaded, but the profile photo could not be saved.');
        return;
      }

      setAvatar(link);
      toast.success('Profile photo saved.');
    } catch (error) {
      console.error('Failed to save profile photo.', error);
      toast.error('The image uploaded, but the profile photo could not be saved. Check your database connection.');
    }
  }
  return (
    <div>
      <SectionBox>
        <form action={saveBaseSettings} className="space-y-6">
          <header className="mb-2">
            <h2 className="text-xl font-bold text-slate-950">Profile & appearance</h2>
            <p className="mt-1 text-sm text-slate-500">Set the details people see when they visit your page.</p>
          </header>
          <div
            className="flex min-h-[260px] items-center justify-center rounded-2xl border border-slate-200 bg-cover bg-center p-6 shadow-inner"
            style={
              bgType === 'color'
                ? {backgroundColor:bgColor}
                : {backgroundImage:`url(${bgImage})`}
            }
          >
            <div>
              <RadioTogglers
                defaultValue={page.bgType}
                options={[
                  {value:'color', icon: faPalette, label: 'Color'},
                  {value:'image', icon: faImage, label: 'Image'},
                ]}
                onChange={val => setBgType(val)}
              />
              {bgType === 'color' && (
                <div className="mt-3 rounded-xl border border-white/70 bg-white/90 p-3 text-sm text-slate-700 shadow-lg backdrop-blur">
                  <div className="flex items-center justify-center gap-3">
                    <span className="font-medium">Background color</span>
                    <input
                      type="color"
                      name="bgColor"
                      className="h-9 w-12 cursor-pointer rounded-lg border-0 bg-transparent p-0"
                      onChange={ev => setBgColor(ev.target.value)}
                      defaultValue={page.bgColor} />
                  </div>
                </div>
              )}
              {bgType === 'image' && (
                <div className="flex justify-center">
                  <label
                    className="mt-3 flex cursor-pointer items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-lg transition hover:bg-indigo-50"
                  >
                    <input type="hidden" name="bgImage" value={bgImage}/>
                    <input
                      type="file"
                      onChange={handleCoverImageChange}
                      className="hidden"/>
                    <div className="flex gap-2 items-center cursor-pointer">
                      <FontAwesomeIcon
                        icon={faCloudArrowUp}
                        className="text-gray-700" />
                      <span>Change image</span>
                    </div>
                  </label>
                </div>
              )}
            </div>
          </div>
          <div className="flex justify-center">
            <div className="relative -mt-14 mb-2 h-32 w-32">
              <div className="h-full overflow-hidden rounded-full border-4 border-white bg-indigo-100 shadow-lg shadow-slate-900/10">
                {avatar ? (
                  <Image
                    className="w-full h-full object-cover"
                    src={avatar}
                    alt={'avatar'}
                    width={128} height={128} />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-blue-600 to-violet-600 text-3xl font-semibold text-white">
                    {user?.name?.trim().charAt(0).toUpperCase() || '?'}
                  </div>
                )}
              </div>
              <label
                htmlFor="avatarIn"
                className="absolute bottom-0 -right-1 flex aspect-square cursor-pointer items-center rounded-full border border-slate-200 bg-white p-2.5 text-indigo-700 shadow-md transition hover:bg-indigo-50">
                <FontAwesomeIcon size={'xl'} icon={faCloudArrowUp} className="" />
              </label>
              <input onChange={handleAvatarImageChange} id="avatarIn" type="file" accept="image/*" className="hidden"/>
              <input type="hidden" name="avatar" value={avatar}/>
            </div>
          </div>
          <div className="grid gap-x-5 md:grid-cols-2">
            <div>
            <label className="input-label" htmlFor="nameIn">Display name</label>
            <input
              type="text"
              id="nameIn"
              name="displayName"
              defaultValue={page.displayName}
              placeholder="John Doe"/>
            </div>
            <div>
            <label className="input-label" htmlFor="locationIn">Location</label>
            <input
              type="text"
              id="locationIn"
              name="location"
              defaultValue={page.location}
              placeholder="Somewhere in the world"/>
            </div>
          </div>
          <div>
            <label className="input-label" htmlFor="bioIn">Bio</label>
            <textarea
              name="bio"
              defaultValue={page.bio}
              id="bioIn"
              placeholder="Your bio goes here..." />
            <div className="max-w-[200px] mx-auto">
              <SubmitButton>
                <FontAwesomeIcon icon={faSave} className="" />
                <span>Save</span>
              </SubmitButton>
            </div>
          </div>
        </form>
      </SectionBox>
    </div>
  );
}