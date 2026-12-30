import { useSyncExternalStore } from "react";
import { getAge } from "../utils/age";

const subscribe = () => () => {};

/** Current age. Prerendered pages ship the age at build time, then this corrects it on load. */
export function useAge() {
  return useSyncExternalStore(
    subscribe,
    () => getAge(),
    () => __BUILD_AGE__,
  );
}
