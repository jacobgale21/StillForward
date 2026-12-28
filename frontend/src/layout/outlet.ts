import { useOutletContext } from "react-router";

export interface AppOutletContext {
  openLog: () => void;
}

export function useAppOutlet() {
  return useOutletContext<AppOutletContext>();
}
