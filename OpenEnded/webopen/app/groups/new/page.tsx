import { redirect } from "next/navigation";
import { NewGroupForm } from "@/components/Forms";
import { getCurrentUser } from "@/lib/session";

export const metadata = { title: "New group" };

export default async function NewGroupPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  return (
    <>
      <h1>New study group</h1>
      <NewGroupForm />
    </>
  );
}
