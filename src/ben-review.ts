// What Mr. Ben Venello says when a player comes back to him. The first meeting is in BenTutorial.svelte.
export const benReviewTopics = [
  {
    id: 'job', label: 'My job here', lines: [
      'You represent the people back home. They sent you to turn a good idea into a law.',
      'Your bill has to pass the House, then the Senate, then reach the President. Same three stops every bill makes.'
    ]
  },
  {
    id: 'bill', label: 'My bill', lines: [
      'It is the Connected Classrooms Act. It has three goals: reliable school internet, up-to-date learning tools, and support for the teachers who use them.',
      'Read the Bill Scroll in the Rotunda any time. It changes as Congress works on your bill.'
    ]
  },
  {
    id: 'votes', label: 'Earning votes', lines: [
      'Walk up to a member, listen, and answer the civics question. A correct answer earns that member\'s votes.',
      'You get two tries with each member. After two misses, that conversation closes, so review first if you are unsure.',
      'You need 218 votes in the House. In the Senate, you need 60 to end a filibuster.'
    ]
  },
  {
    id: 'influence', label: 'Influence (INF)', lines: [
      'Every correct answer earns Influence. Harder questions pay more.',
      'Finding Notebook entries pays a little too. Spend it at the Rotunda Shop. Your final score counts what you earn, so spending never hurts you.'
    ]
  },
  {
    id: 'notebook', label: 'My Notebook', lines: [
      'Your Notebook holds study questions and their answers. Fill it from message boards, side rooms, the shop, and visitors around D.C.',
      'Read it between conversations. Once a question starts, you are on your own.'
    ]
  },
  {
    id: 'shop', label: 'Rotunda Shop', lines: [
      'Study questions show the answer and go in your Notebook. A Talking Points Memo turns a typed question into choices, or crosses out wrong ones. Coffee pauses the timer, and a Hearing Aid clears up a mumbled question.',
      'You can carry three of each tool. Every fifth question you buy comes with a free Memo.'
    ]
  },
  {
    id: 'super-pac', label: 'Super PAC', lines: [
      'It costs a lot, and you can carry two. Use one for a stronger Committee hearing, or save it for a Senate filibuster.',
      'In the Cloakroom Subway, it clears five Rogue Nodes at once. You can finish the game without it.'
    ]
  },
  { id: 'next', label: 'What do I do next?', lines: [] as string[] }
];
