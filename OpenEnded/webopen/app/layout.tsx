import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { logout } from "./actions";
import { getCurrentUser } from "@/lib/session";

export const metadata: Metadata = {
  title: "Study Groups",
  description: "Create and join study groups for your courses.",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  return (
    <html lang="en">
      <body>
        <header>
          <nav aria-label="Main">
            <Link href="/" className="brand">
              Study Groups
            </Link>
            <span className="spacer" />
            {user ? (
              <>
                <Link href="/groups/new">New group</Link>
                <span>{user.name}</span>
                <form action={logout}>
                  <button type="submit">Log out</button>
                </form>
              </>
            ) : (
              <>
                <Link href="/login">Log in</Link>
                <Link href="/register">Register</Link>
              </>
            )}
          </nav>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
