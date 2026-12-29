import { LoginForm } from "@/components/Forms";

export const metadata = { title: "Log in" };

export default function LoginPage() {
  return (
    <>
      <h1>Log in</h1>
      <LoginForm />
    </>
  );
}
