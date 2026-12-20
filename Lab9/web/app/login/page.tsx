import { login } from "./actions";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return (
    <section>
      <h1>Log in</h1>
      {error && <p role="alert">Email or password is incorrect.</p>}
      <form action={login}>
        <p className="span-all"><label>Email <input type="email" name="email" required /></label></p>
        <p className="span-all"><label>Password <input type="password" name="password" required /></label></p>
        <button type="submit">Log in</button>
      </form>
    </section>
  );
}