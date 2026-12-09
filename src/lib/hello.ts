import { portfolio } from "@/data/portfolio";

let greeted = false;

/** A short note for anyone who opens the developer console. Logged once. */
export function sayHello() {
  if (greeted || typeof window === "undefined") return;
  greeted = true;

  const { contact, identity } = portfolio;
  const github = contact.links.find((link) => link.label === "GitHub")?.href ?? "";

  console.log(
    "%c ✳ hey, you opened the console. ",
    "background:#d8ff43;color:#1d1f21;font:600 14px/2 monospace;padding:2px 6px;border:1px solid #1d1f21",
  );
  console.log(
    `%cYou're clearly the curious type, which is exactly who ${identity.firstName} wants to talk to.\n` +
      `Code: ${github}\nSay hi: ${contact.email}`,
    "font:13px/1.6 monospace;color:#2554d7",
  );
}
