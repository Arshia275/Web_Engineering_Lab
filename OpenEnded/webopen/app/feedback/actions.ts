"use server";

import { addFeedback } from "@/lib/feedback";
import { revalidatePath } from "next/cache";

export async function saveFeedback(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  if (name === "" || message === "") return;
  await addFeedback(name, message);
  revalidatePath("/feedback");
}