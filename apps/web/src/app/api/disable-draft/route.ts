import { draftMode } from "next/headers";
import { redirect } from "next/navigation";

export async function GET(request: Request) {
  const draft = await draftMode();
  draft.disable();

  const referer = request.headers.get("referer");

  if (referer) {
    const refererUrl = new URL(referer);
    const requestUrl = new URL(request.url);

    if (refererUrl.origin === requestUrl.origin) {
      redirect(`${refererUrl.pathname}${refererUrl.search}`);
    }
  }

  redirect("/");
}
