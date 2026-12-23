// Replaces react-router and App Bridge, so the app's screens run on engine.js.
import { useState, useSyncExternalStore } from "react";
import { getSnapshot, subscribe, refresh, save } from "./engine.js";

let view = "/app/onboarding"; // as on a new install
const viewers = new Set();
export const onView = (f) => viewers.add(f);
export function go(v) { view = v; viewers.forEach((f) => f(v)); }
export const useView = () => useSyncExternalStore((f) => { viewers.add(f); return () => viewers.delete(f); }, () => view);

export const useLoaderData = () => useSyncExternalStore(subscribe, getSnapshot);
const revalidator = { state: "idle", revalidate: refresh };
export const useRevalidator = () => revalidator;
export const useNavigate = () => go;
export const redirect = () => {};
export function useFetcher() {
  const [state, setState] = useState("idle");
  return {
    state,
    submit(form) {
      setState("submitting");
      setTimeout(() => { save(form); setState("idle"); if ("armed" in form) go("/app"); }, 300);
    },
  };
}
export const TitleBar = () => null;
