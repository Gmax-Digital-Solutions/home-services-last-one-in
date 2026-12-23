/** `then` is what each answer adds to the plan. {days} becomes "five" or "nine". */
export const book = {
  title: "Which day?",
  lead: "Five quick questions. The pool fills up as you go.",
  need: {
    title: "What do you need?",
    choices: [
      { slug: "week", name: "Somebody every week", then: "Then every week." },
      { slug: "green", name: "It’s gone green", then: "Then about {days} days." },
      { slug: "once", name: "One visit, before a party", then: "Then a party." },
    ],
  },
  look: {
    title: "What does it look like?",
    then: {
      clear: "It’s clear. You’re just being sensible.",
      cloudy: "It’s cloudy.",
      green: "It’s green.",
      ask: "We won’t ask.",
    },
  },
  day: {
    title: "When should we come and look?",
    text: "{Window}. It takes ten minutes.",
    soon: "A morning, soon.",
  },
  gate: {
    title: "How do we get in?",
    /** Never add a box for the code itself. */
    text: "If there’s a code, don’t type it here. We’ll call you for it.",
    choices: [
      { slug: "home", name: "Somebody’s home", then: "We’ll knock." },
      { slug: "open", name: "The gate’s open", then: "We’ll let ourselves in." },
      { slug: "code", name: "There’s a code", then: "We’ll call for the code." },
    ],
  },
  you: {
    title: "And who are we helping?",
    text: "One text to confirm, and one when we’re on the way.",
    name: "First name",
    phone: "Mobile number",
    street: "Street address",
  },
  button: "Get in the water",
  privacy: "What we do with this",
  problems: {
    need: "Pick one, and we’ll bring the right van.",
    look: "A guess is fine.",
    day: "Pick a morning.",
    gate: "We’d rather not climb.",
    you: "We need a first name, a ten-digit mobile number and a street address.",
  },
  done: {
    title: "See you {day}, {name}.",
    text: "Put a towel somewhere you can reach it.",
    demo: "This is a concept site, so nothing was really sent.",
    live: "We’ll text you to confirm.",
    change: "Change something",
  },
} as const;
