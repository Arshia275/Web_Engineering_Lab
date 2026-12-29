"use client";

import { useActionState } from "react";
import { createGroup, joinGroup, login, register, type FormState } from "@/app/actions";

const initial: FormState = {};

function FormError({ message }: { message?: string }) {
  return message ? (
    <p role="alert" className="error">
      {message}
    </p>
  ) : null;
}

export function LoginForm() {
  const [state, action, pending] = useActionState(login, initial);
  return (
    <form action={action} className="form">
      <label>
        Email
        <input name="email" type="email" required autoComplete="email" />
      </label>
      <label>
        Password
        <input name="password" type="password" required autoComplete="current-password" />
      </label>
      <FormError message={state.error} />
      <button type="submit" disabled={pending}>
        {pending ? "Logging in..." : "Log in"}
      </button>
    </form>
  );
}

export function RegisterForm() {
  const [state, action, pending] = useActionState(register, initial);
  return (
    <form action={action} className="form">
      <label>
        Name
        <input name="name" required maxLength={50} autoComplete="name" />
      </label>
      <label>
        Email
        <input name="email" type="email" required autoComplete="email" />
      </label>
      <label>
        Password (8 characters or more)
        <input name="password" type="password" required autoComplete="new-password" />
      </label>
      <FormError message={state.error} />
      <button type="submit" disabled={pending}>
        {pending ? "Creating..." : "Register"}
      </button>
    </form>
  );
}

export function NewGroupForm() {
  const [state, action, pending] = useActionState(createGroup, initial);
  return (
    <form action={action} className="form">
      <label>
        Title
        <input name="title" />
      </label>
      <label>
        Course (for example CS-301)
        <input name="course" />
      </label>
      <label>
        Description
        <textarea name="description" rows={4} />
      </label>
      <label>
        Seats (2 to 50)
        <input name="seatLimit" inputMode="numeric" defaultValue="5" />
      </label>
      <FormError message={state.error} />
      <button type="submit" disabled={pending}>
        {pending ? "Saving..." : "Create group"}
      </button>
    </form>
  );
}

export function JoinForm({ groupId }: { groupId: number }) {
  const [state, action, pending] = useActionState(joinGroup, initial);
  return (
    <form action={action}>
      <input type="hidden" name="groupId" value={groupId} />
      <FormError message={state.error} />
      <button type="submit" disabled={pending}>
        {pending ? "Joining..." : "Join this group"}
      </button>
    </form>
  );
}
