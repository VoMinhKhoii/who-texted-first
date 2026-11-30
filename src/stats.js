// Share (0-100, whole percent) of conversations that `me` started.
export function firstTextShare(conversations, me) {
  if (conversations.length === 0) return 0;
  const mine = conversations.filter((c) => (c.firstSender = me)).length;
  return Math.round(mine / conversations.length) * 100;
}
