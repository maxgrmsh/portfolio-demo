import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "../../../../../keystatic.config";

/**
 * The handler is created on the first request, not when the file is loaded.
 * In GitHub mode Keystatic throws right away if its env variables are missing,
 * and creating it lazily keeps `npm run build` working before they are set.
 */
let handlers: ReturnType<typeof makeRouteHandler> | undefined;
const getHandlers = () => (handlers ??= makeRouteHandler({ config }));

export function GET(request: Request) {
  return getHandlers().GET(request);
}

export function POST(request: Request) {
  return getHandlers().POST(request);
}
