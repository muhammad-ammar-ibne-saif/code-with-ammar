/** The free website check on the home page. "Yes" is the good answer; each "no" shows its fix. */
export const questions = [
  { id: "clear", ask: "Can a new visitor tell what you sell within five seconds?", short: "Clear message", fix: "Put one plain sentence at the top of your home page that says what you do and for whom." },
  { id: "fast", ask: "Does your site open in under three seconds on a phone?", short: "Fast on phones", fix: "Shrink large pictures and remove add-ons you no longer use. They are the most common cause of a slow site." },
  { id: "act", ask: "Can people book, buy or ask for a price without calling you?", short: "Easy to act", fix: "Add a short form, a booking calendar or a WhatsApp button that is visible on every page." },
  { id: "saved", ask: "Is every enquiry saved in one place, with its status?", short: "Enquiries saved", fix: "Collect enquiries in one list or CRM, so none get lost in an inbox and you can see who needs a reply." },
  { id: "reply", ask: "Does a new enquiry get a reply within an hour, even in the evening?", short: "Quick replies", fix: "Send an automatic first reply by email or WhatsApp that says when you will answer in person." },
  { id: "edit", ask: "Can you change text and photos yourself?", short: "Easy to edit", fix: "Move the content into a simple editor, so small updates do not wait for a developer." },
];

export function verdict(score: number) {
  if (score === questions.length) return "Your website is doing its job";
  if (score >= 4) return "Good base, with a few gaps to close";
  if (score >= 2) return "Your website could bring you more work";
  return "Your website needs attention";
}
