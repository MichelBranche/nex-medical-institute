import { NextResponse } from "next/server";

const returnPaths = new Set(["/prenota", "/contatti"]);

/** Refuses a no-JavaScript submit. The body is cancelled, never read or stored. */
export async function POST(request: Request) {
  await request.body?.cancel().catch(() => undefined);

  let path = "/prenota";
  const referer = request.headers.get("referer");
  if (referer) {
    try {
      const pathname = new URL(referer).pathname;
      if (returnPaths.has(pathname)) path = pathname;
    } catch {
      path = "/prenota";
    }
  }

  const destination = new URL(path, request.url);
  destination.searchParams.set("esito", "solo-browser");
  return NextResponse.redirect(destination, 303);
}
