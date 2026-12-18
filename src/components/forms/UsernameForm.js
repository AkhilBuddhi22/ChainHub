'use client';
import grabUsername from "@/actions/grabUsername";
import SubmitButton from "@/components/buttons/SubmitButton";
import RightIcon from "@/components/icons/RightIcon";
import {useState} from "react";

export default function UsernameForm({desiredUsername}) {
  const [taken,setTaken] = useState(false);
  async function handleSubmit(formData) {
    const result = await grabUsername(formData);

    setTaken(result === false);
  }
  return (
    <form action={handleSubmit} className="mx-auto max-w-lg py-3">
      <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-xl font-bold text-white shadow-lg shadow-indigo-200">
        C
      </div>
      <h1 className="text-center text-3xl font-bold tracking-tight text-slate-950">
        Claim your page
      </h1>
      <p className="mb-7 mt-2 text-center text-slate-500">
        Choose a username for your personal ChainHub link.
      </p>
      <div>
        <input
          name="username"
          className="!text-center !text-lg"
          defaultValue={desiredUsername}
          type="text"
          required
          autoComplete="off"
          placeholder="yourname" />
        {taken && (
          <div role="alert" className="mb-4 rounded-xl border border-rose-200 bg-rose-50 p-3 text-center text-sm font-medium text-rose-700">
            This username is taken
          </div>
        )}
        <SubmitButton>
          <span>Claim username</span>
          <RightIcon />
        </SubmitButton>
      </div>
    </form>
  );
}
