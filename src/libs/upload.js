import toast from "react-hot-toast";

export async function upload(ev, callbackFn) {
  const file = ev.target.files?.[0];

  if (file) {
    const uploadPromise = (async () => {
      const data = new FormData;
      data.set('file', file);
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: data,
      });

      let result;
      try {
        result = await response.json();
      } catch {
        throw new Error(`Image upload failed (${response.status}); the server returned an invalid response.`);
      }
      if (!response.ok) {
        throw new Error(result.error || `Image upload failed (${response.status}).`);
      }
      if (typeof result !== 'string') {
        throw new Error('The image service returned an invalid response.');
      }

      callbackFn?.(result);
      return result;
    })();

    return toast.promise(uploadPromise, {
      loading: 'Uploading...',
      success: 'Image uploaded.',
      error: error => error?.message || 'Image upload failed.',
    });
  }

  return null;
}