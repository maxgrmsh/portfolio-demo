"use server";

import { draftMode } from "next/headers";
import { redirect } from "next/navigation";

/** "Вийти з превʼю": turns Draft Mode off and opens the list of works (a draft page would now be 404). */
export async function exitPreview() {
  (await draftMode()).disable();
  redirect("/work");
}
