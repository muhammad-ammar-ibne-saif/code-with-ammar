"use client";

import { useActionState } from "react";
import { sendMessage } from "@/app/contact/actions";
import { type Errors, type FormState, topics } from "@/lib/contact";

function Wrong({ id, message }: { id: string; message?: string }) {
  return message ? (
    <span id={id} className="wrong">
      {message}
    </span>
  ) : null;
}

export function ContactForm({ askForTime }: { askForTime: boolean }) {
  const [state, action, pending] = useActionState<FormState, FormData>(sendMessage, { status: "idle" });

  if (state.status === "sent")
    return (
      <div role="status" className="grid gap-3">
        <h3 className="text-step-2">Your message is on its way</h3>
        <p>I will reply to the email address you gave.</p>
      </div>
    );

  if (state.status === "unsent")
    return (
      <div role="status" className="grid justify-items-start gap-4">
        <h3 className="text-step-2">One more step</h3>
        <p>The form could not send this by itself. Open it in your email app, already filled in, and press send.</p>
        <a className="button" href={state.mailto}>
          Open in email app
        </a>
      </div>
    );

  const fields = state.status === "invalid" ? state.fields : undefined;
  const errors: Errors = state.status === "invalid" ? state.errors : {};
  const wrong = (key: keyof Errors) => ({ "aria-invalid": errors[key] ? true : undefined, "aria-describedby": errors[key] ? `${key}-wrong` : undefined });

  return (
    <form action={action} noValidate className="grid gap-6">
      {state.status === "invalid" && (
        <p role="alert" className="font-semibold text-(--error)">
          Check the marked fields and send again.
        </p>
      )}
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="field">
          <label htmlFor="name">Your name</label>
          <input id="name" name="name" autoComplete="name" defaultValue={fields?.name} required {...wrong("name")} />
          <Wrong id="name-wrong" message={errors.name} />
        </div>
        <div className="field">
          <label htmlFor="email">Your email</label>
          <input id="email" name="email" type="email" autoComplete="email" defaultValue={fields?.email} required {...wrong("email")} />
          <Wrong id="email-wrong" message={errors.email} />
        </div>
      </div>
      <div className="field">
        <label htmlFor="topic">What do you need?</label>
        <select id="topic" name="topic" key={fields?.topic} defaultValue={fields?.topic ?? ""} required {...wrong("topic")}>
          <option value="" disabled>
            Choose one
          </option>
          {topics.map((topic) => (
            <option key={topic}>{topic}</option>
          ))}
        </select>
        <Wrong id="topic-wrong" message={errors.topic} />
      </div>
      <div className="field">
        <label htmlFor="message">About the project</label>
        <textarea id="message" name="message" defaultValue={fields?.message} required {...wrong("message")} />
        <Wrong id="message-wrong" message={errors.message} />
      </div>
      {askForTime && (
        <div className="field">
          <label htmlFor="call">A good time for a call, if you want one</label>
          <input id="call" name="call" type="datetime-local" defaultValue={fields?.call} />
        </div>
      )}
      <div className="trap" aria-hidden="true">
        <label htmlFor="website">Leave this empty</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <button type="submit" className="button justify-self-start" disabled={pending}>
        {pending ? "Sending" : "Send message"}
      </button>
    </form>
  );
}
