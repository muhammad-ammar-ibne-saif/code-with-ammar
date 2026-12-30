export const topics = ["A website", "A business system", "A mobile app", "Automation or AI", "Something else"] as const;

export type Fields = { name: string; email: string; topic: string; message: string; call: string };
export type Errors = Partial<Record<keyof Fields, string>>;
export type FormState =
  | { status: "idle" }
  | { status: "invalid"; errors: Errors; fields: Fields }
  | { status: "sent" }
  | { status: "unsent"; fields: Fields; mailto: string };

const text = (form: FormData, key: string, max: number) => String(form.get(key) ?? "").trim().slice(0, max);

export function readForm(form: FormData): Fields {
  return {
    // Line breaks in a name or address could add extra email headers.
    name: text(form, "name", 100).replace(/[\r\n]+/g, " "),
    email: text(form, "email", 200).replace(/[\r\n]+/g, ""),
    topic: text(form, "topic", 40),
    message: text(form, "message", 4000),
    call: text(form, "call", 40),
  };
}

export function check(fields: Fields): Errors {
  const errors: Errors = {};
  if (!fields.name) errors.name = "Enter your name";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) errors.email = "Enter an email address, such as name@company.com";
  if (!(topics as readonly string[]).includes(fields.topic)) errors.topic = "Choose what you need";
  if (fields.message.length < 10) errors.message = "Write a sentence or two about the project";
  return errors;
}

export function compose(fields: Fields) {
  const lines = [fields.message, "", `Name: ${fields.name}`, `Email: ${fields.email}`, `Needs: ${fields.topic}`];
  if (fields.call) lines.push(`Good time for a call: ${fields.call.replace("T", " ")} (their local time)`);
  return { subject: `${fields.topic}: ${fields.name}`, body: lines.join("\n") };
}
