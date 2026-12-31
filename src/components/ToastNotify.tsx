"use client";

import "izitoast/dist/css/iziToast.min.css";

let toastPromise: Promise<typeof import("izitoast")> | null = null;

function getToast() {
  if (typeof window === "undefined") return null;
  if (!toastPromise) {
    toastPromise = import("izitoast").then((mod) => {
      const izi = mod.default;
      izi.settings({
        position: "topRight",
        timeout: 3500,
        resetOnHover: true,
        progressBar: true,
      });
      return izi;
    });
  }
  return toastPromise;
}

export const notify = {
  async success(message: string, title = "Berhasil") {
    const izi = await getToast();
    izi?.success({ title, message });
  },
  async error(message: string, title = "Gagal") {
    const izi = await getToast();
    izi?.error({ title, message });
  },
};