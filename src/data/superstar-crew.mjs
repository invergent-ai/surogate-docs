// The crew as the docs show it: the face each agent wears in Superstar (public/superstar/crew/<slug>.webp, copied
// from the app's frontend/public/crew/<slug>-96.webp) and its one-line job. `anchor` is its section on the crew page.
export const CREW = [
  ['Superstar', 'The lead. Answers what you ask, does small jobs itself, splits bigger ones across the crew and plans the week from your results.', 'superstar'],
  ['Writer', 'Every word in every voice: posts, threads, articles, comments, replies, follow-ups and emails.', 'writer'],
  ['Studio', 'Images, charts from real numbers, carousels, covers and short videos.', 'studio'],
  ['Publisher', 'Posts what a person approved, at its time, from the profile it belongs to. Nothing else.', 'publisher'],
  ['Listener', 'Reads replies, comments, mentions and numbers on your profiles, ranks what it finds, and runs your saved searches.', 'listener'],
].map(([name, job, anchor]) => ({ name, job, anchor, slug: anchor, face: `/superstar/crew/${anchor}.webp` }));

export const crewOf = (name) => CREW.find((c) => c.name === name);
