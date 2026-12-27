// The seven House Committee members. Each one offers a single change to the bill.
export type CommitteeMember = {
  id: string; name: string; role: string; sprite: string;
  change: string; summary: string;
  /** What they say when the player asks about their idea. */
  pitch: string;
};

export const committeeMembers: CommitteeMember[] = [
  { id: 'priya', name: 'Rep. Priya Anand', role: 'Learning Technology', sprite: 'female-congresswoman-1-tan', change: 'Reliable Connections Standard', summary: 'Participating schools receive dependable classroom internet and a basic backup connection plan.', pitch: '“Your bill says ‘reliable internet.’ How reliable? I want every school to have a backup plan for the day the connection goes down.”' },
  { id: 'gus', name: 'Rep. Gus Whitfield', role: 'School Buildings', sprite: 'male-congressman-2-light', change: 'Classroom Tools Refresh Fund', summary: 'Schools can replace outdated learning and accessibility equipment on a regular review cycle.', pitch: '“Computers get old. If we buy them once and walk away, we are back here in five years. Let schools replace worn-out tools on a schedule.”' },
  { id: 'wren', name: 'Rep. Wren Castellano', role: 'Teacher Support', sprite: 'wren-castellano', change: 'Teacher Ready Grant', summary: 'Schools receive time and training support so teachers can use new tools confidently.', pitch: '“A new tool does not help if nobody has time to learn it. Give teachers training, and the time to do it.”' },
  { id: 'otis', name: 'Rep. Otis Reinholt', role: 'Budget', sprite: 'male-congressman-1-medium', change: 'Spending Report Card', summary: 'Each school district posts a short yearly report that shows how it spent the money.', pitch: '“This is the public’s money. I want a simple report every year that any family can read, so they can see where it went.”' },
  { id: 'naomi', name: 'Rep. Naomi Cho', role: 'Student Privacy', sprite: 'female-congresswoman-1-light', change: 'Local Learning and Privacy Plan', summary: 'Districts explain how resources meet local needs and protect student information.', pitch: '“More screens means more student information online. Each district should tell families how it will keep that information safe.”' },
  { id: 'cyrus', name: 'Rep. Cyrus Boone', role: 'Committee Rules', sprite: 'male-congressman-2-dark', change: 'Public Meeting Rule', summary: 'A district holds a public meeting before it chooses new classroom technology.', pitch: '“People support what they helped decide. Before a district buys anything, it should hold a meeting where families can speak.”' },
  { id: 'hina', name: 'Rep. Hina Khan', role: 'Student Access', sprite: 'female-congresswoman-2-tan', change: 'Access for Every Learner', summary: 'Schools identify accessibility needs and provide compatible tools for students who need them.', pitch: '“Some students need screen readers, captions, or special keyboards. Write them into this bill now, not later.”' }
];

/** The player asks this many members for their change, then the hearing ends. */
export const committeeQuestionCount = 4;
/** Changes needed for the full committee to support the bill. */
export const committeeChangesToPass = 3;
