"use client";

import { useRef, useState } from "react";
import { WhatsAppIcon } from "@/components/whatsapp";
import { questions, verdict } from "@/content/check";
import { whatsapp } from "@/content/site";

type Answers = Record<string, "yes" | "no">;

/** Runs entirely in the browser. Nothing is stored or sent unless the visitor opens WhatsApp. */
export function SiteCheck() {
  const [answers, setAnswers] = useState<Answers>({});
  const [done, setDone] = useState(false);
  const [missing, setMissing] = useState(false);
  const result = useRef<HTMLHeadingElement>(null);

  const answered = Object.keys(answers).length;
  const gaps = questions.filter((question) => answers[question.id] === "no");
  const score = questions.length - gaps.length;

  function finish(event: React.FormEvent) {
    event.preventDefault();
    if (answered < questions.length) {
      setMissing(true);
      const next = questions.find((question) => !answers[question.id]);
      document.getElementById(`${next?.id}-yes`)?.focus();
      return;
    }
    setDone(true);
    requestAnimationFrame(() => result.current?.focus());
  }

  if (done) {
    const message = [
      `Hi Ammar, I did the website check on your portfolio and scored ${score} out of ${questions.length}.`,
      gaps.length ? `I need help with: ${gaps.map((gap) => gap.short.toLowerCase()).join(", ")}.` : "I would still like your view on my website.",
      "My website is: ",
    ].join("\n");
    return (
      <div className="check-card grid gap-6">
        <div>
          <p className="check-score">
            {score} out of {questions.length}
          </p>
          <h3 ref={result} tabIndex={-1} className="mt-2 text-step-2 outline-none">
            {verdict(score)}
          </h3>
        </div>
        {gaps.length > 0 && (
          <ul className="grid gap-4">
            {gaps.map((gap) => (
              <li key={gap.id}>
                <b className="font-semibold">{gap.short}</b>
                <span className="block text-(--quiet)">{gap.fix}</span>
              </li>
            ))}
          </ul>
        )}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <a className="button" href={whatsapp(message)} target="_blank" rel="noopener">
            <WhatsAppIcon className="mr-2.5 size-5" />
            Send my result to Ammar
          </a>
          <button
            type="button"
            className="link min-h-11 cursor-pointer font-medium"
            onClick={() => {
              setAnswers({});
              setMissing(false);
              setDone(false);
            }}
          >
            Start again
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className="check-card" onSubmit={finish}>
      {questions.map((question) => (
        <fieldset key={question.id} className="check-row">
          <legend>{question.ask}</legend>
          <div className="check-options">
            {(["yes", "no"] as const).map((value) => (
              <label key={value} htmlFor={`${question.id}-${value}`}>
                <input
                  type="radio"
                  id={`${question.id}-${value}`}
                  name={question.id}
                  value={value}
                  checked={answers[question.id] === value}
                  onChange={() => setAnswers((now) => ({ ...now, [question.id]: value }))}
                />
                <span>{value === "yes" ? "Yes" : "No"}</span>
              </label>
            ))}
          </div>
        </fieldset>
      ))}
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
        <button type="submit" className="button">
          Show my result
        </button>
        <p role="status" className={missing && answered < questions.length ? "font-medium text-(--error)" : "text-(--quiet)"}>
          {missing && answered < questions.length ? "Answer the remaining questions to see your result" : `${answered} of ${questions.length} answered`}
        </p>
      </div>
    </form>
  );
}
