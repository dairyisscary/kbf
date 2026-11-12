import type { StartRequestEvent } from "@solidjs/vite-plugin";
import { getRequestEvent } from "@solidjs/web";

import { checkSession } from "#/session";

declare module "@solidjs/web" {
  interface RequestEventLocals {
    isValidSession: boolean;
  }
}

function attachSessionValid(event: StartRequestEvent, next: () => Promise<Response>) {
  getRequestEvent()!.locals.isValidSession = checkSession(event.request);
  return next();
}

export default [attachSessionValid];
