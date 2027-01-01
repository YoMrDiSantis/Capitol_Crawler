import { wrongAnswers } from './wrong-answers';
import { civicsQuestions, type CivicsQuestion } from './civics-questions';
import { isCorrectCivicsAnswer } from './civics-validation';

export type Mode = 'multiple' | 'short' | 'matrix' | 'mumbled';

/** How far a member sits from the center sets how hard their question format is. */
export function encounterModeFor(polarization: number, playerParty: 'D' | 'R'): Mode {
  const delta = Math.abs(50 - polarization);
  if (delta <= 5) return 'multiple';
  if (delta <= 15) return 'short';
  if (delta <= 39) return 'multiple';
  const npcParty = polarization < 50 ? 'D' : 'R';
  return npcParty === playerParty ? 'matrix' : 'mumbled';
}

export type Encounter = {
  id: string;
  name: string;
  title: string;
  state: string;
  affiliation: string;
  x: number;
  y: number;
  color: string;
  portrait: string;
  polarization: number;
  votes: number;
  voteRange: readonly [number, number];
  mode: Mode;
  greeting: string;
  hint?: string;
  success: string;
  note: { title: string; text: string };
};

function houseEncounter(
  id: string,
  name: string,
  title: string,
  x: number,
  polarization: number,
  votes: number,
  voteRange: readonly [number, number],
  mode: Mode,
  greeting: string,
  color: string,
  portrait: string
): Encounter {
  const mapX = 500 + Math.round((x / 8700) * 6200);
  const mapY = 690 + (Math.floor(x / 360) % 3) * 220;
  const stateCodes = ['AL', 'AZ', 'CA', 'CO', 'CT', 'FL', 'GA', 'IL', 'IN', 'KS', 'KY', 'LA', 'MA', 'MD', 'MI', 'MN', 'MO', 'NC', 'NJ', 'NM', 'NY', 'OH', 'OR', 'PA', 'SC', 'TN', 'TX', 'VA', 'WA', 'WI'];
  const codeIndex = [...id].reduce((total, character) => total + character.charCodeAt(0), 0) % stateCodes.length;
  const party = polarization < 50 ? 'D' : polarization > 50 ? 'R' : 'I';
  return {
    id, name, title, state: 'House of Representatives', affiliation: `${party}-${stateCodes[codeIndex]}`, x: mapX, y: mapY, color, portrait, polarization, votes, voteRange, mode, greeting,
    success: `Thank you, Representative. My ${votes} votes are with the Connected Classrooms Act.`,
    note: { title: name, text: `${title}: a House supporter for the Connected Classrooms Act.` }
  };
}

export const encounters: Encounter[] = [
  houseEncounter('wren-castellano', 'Wren Castellano', 'Freshman Mentor · Chamber', 560, 48, 24, [18, 24], 'multiple', 'New members deserve a fair start. Show me you are ready to listen and build a coalition.', '#e58fc0', 'WC'),
  houseEncounter('alma-judd', 'Alma Judd', 'Near-Center Loner · North Hall', 900, 50, 10, [8, 10], 'multiple', 'I vote quickly when the facts are clear. Start with the basics.', '#65c7c4', 'AJ'),
  houseEncounter('dez-okonkwo', 'Dez Okonkwo', 'Near-Center Loner · North Hall', 1240, 52, 10, [8, 10], 'multiple', 'You are new, so let us make this a useful conversation.', '#f0b75d', 'DO'),
  houseEncounter('fritz-callahan', 'Fritz Callahan', 'Near-Center Loner · House Desk', 1580, 47, 10, [8, 10], 'multiple', 'You have my attention. Keep it clear and keep it moving.', '#8fca68', 'FC'),
  houseEncounter('sarah-sterling', 'Sarah Sterling', 'Major · Bipartisan Solvers', 2050, 62, 40, [35, 40], 'short', 'The Connected Classrooms Act has promise. Show me that its foundation is as solid as its goal.', '#e96a59', 'SS'),
  houseEncounter('selena-marsh', 'Selena Marsh', 'Mid-Tier · Coalition Builder', 2440, 52, 24, [18, 24], 'multiple', 'A good coalition makes room for more than one viewpoint. Let us see how you handle this.', '#d8895b', 'SM'),
  houseEncounter('priya-anand', 'Priya Anand', 'Mid-Tier · Policy Wonk', 2800, 45, 24, [18, 24], 'multiple', 'Bring evidence, not vague promises. The details matter.', '#5e9bd4', 'PA'),
  houseEncounter('hank-delgado', 'Hank Delgado', 'Mid-Tier · Small Business Voice', 3160, 55, 24, [18, 24], 'short', 'Would this work back home? That is the question I ask about every bill.', '#a67148', 'HD'),
  houseEncounter('naomi-cho', 'Naomi Cho', 'Mid-Tier · Public Communication', 3520, 58, 24, [18, 24], 'short', 'People need to understand what this bill does and why it matters.', '#9b7bd4', 'NC'),
  houseEncounter('otis-reinholt', 'Otis Reinholt', 'Mid-Tier · Budget Hawk', 3880, 62, 24, [18, 24], 'short', 'Every good intention needs a workable plan behind it.', '#6b8796', 'OR'),
  houseEncounter('robin-yates', 'Robin Yates', 'Mid-Distance Loner · West Hall', 4240, 35, 8, [5, 7], 'short', 'I am still deciding. Give me one good reason to trust this bill.', '#b26b8d', 'RY'),
  houseEncounter('marv-tillson', 'Marv Tillson', 'Mid-Distance Loner · East Hall', 4580, 68, 8, [5, 7], 'short', 'I have heard plenty of promises. Give me a reason to believe this one.', '#81765d', 'MT'),
  houseEncounter('gus-whitfield', 'Gus Whitfield', 'Mid-Tier · Committee Corridor', 5000, 42, 24, [18, 24], 'multiple', 'Preparation earns respect around here. Let us see yours.', '#718c5e', 'GW'),
  houseEncounter('cyrus-boone', 'Cyrus Boone', 'Mid-Tier · Committee Corridor', 5360, 72, 24, [18, 24], 'short', 'Do your homework before you ask a committee chair for support.', '#835e47', 'CB'),
  houseEncounter('marcus-vance', 'Marcus Vance', 'Mid-Tier · Far-West Gatekeeper', 5780, 5, 24, [18, 24], 'matrix', 'A broad goal is not enough. Show me that you understand the civic foundation beneath your bill.', '#66a9e8', 'MV'),
  houseEncounter('diane-okafor', 'Diane Okafor', 'Major · Loyalist East Caucus', 6280, 70, 38, [35, 40], 'short', 'I count votes and read plans. Give me a reason to put my caucus behind yours.', '#ba5a58', 'DO'),
  houseEncounter('ines-falkenrath', 'Ines Falkenrath', 'Mid-Tier · First-Term Idealist', 6680, 38, 24, [18, 24], 'short', 'A bill should give people something worth believing in.', '#b782c5', 'IF'),
  houseEncounter('earl-pruitt', 'Earl Pruitt', 'Mid-Tier · Rural District Voice', 7060, 65, 24, [18, 24], 'short', 'Tell me how this helps a school that is far from every big-city promise.', '#c6954e', 'EP'),
  houseEncounter('tom-bracewell', 'Tom Bracewell', 'Major · Loyalist West Caucus', 7520, 30, 37, [35, 40], 'short', 'I have seen bills come and go. A little preparation goes a long way.', '#5f8ca0', 'TB'),
  houseEncounter('ada-boykin', 'Ada Boykin', 'Far-Extreme Loner · West Cloakroom', 7960, 12, 4, [2, 4], 'matrix', 'If you believe in this bill, prove you can defend it.', '#b74662', 'AB'),
  houseEncounter('silas-kroft', 'Silas Kroft', 'Far-Extreme Loner · East Cloakroom', 8020, 88, 3, [2, 4], 'matrix', 'No slogans. Give me a precise answer.', '#7251a3', 'SK'),
  houseEncounter('clem-osgood', 'Clem Osgood', 'Far-Extreme Loner · East Cloakroom', 8700, 92, 3, [2, 4], 'matrix', 'Talking points are easy. Knowing the facts is harder.', '#546a8c', 'CO')
];

export const senateEncounters: Encounter[] = [
  houseEncounter('regina-alvarez', 'Regina Alvarez', 'Moderate Core · Deal Maker', 700, 45, 10, [10, 10], 'multiple', 'A workable agreement is a craft. Show me you know the foundation before we begin.', '#b96a70', 'RA'),
  houseEncounter('walt-iverson', 'Walt Iverson', 'Moderate Core · Institutionalist', 1500, 48, 10, [10, 10], 'multiple', 'The Senate runs on rules, memory, and preparation. Let us see yours.', '#688aa2', 'WI'),
  houseEncounter('bee-nakamura', 'Bee Nakamura', 'Moderate Core · New Leadership', 2350, 55, 10, [10, 10], 'multiple', 'This is a chance to show that new leaders can move good work forward.', '#d38a4f', 'BN'),
  houseEncounter('roland-fitch', 'Roland Fitch', 'Moderate Core · Candid Veteran', 3200, 62, 10, [10, 10], 'short', 'I am retiring soon, so I will be direct. Bring me a clear answer and a clear purpose.', '#77966d', 'RF'),
  houseEncounter('eleanor-vance', 'Eleanor Vance', 'Near-Flank · Hold: Impact Briefing', 4000, 35, 10, [10, 10], 'short', 'Bring me the Economic Impact Briefing from the Archive Basement, then we can discuss this bill.', '#7c9da6', 'EV'),
  houseEncounter('corinne-vasquez', 'Corinne Vasquez', 'Near-Flank · Hold: Favor Trade', 4800, 32, 10, [10, 10], 'short', 'Help me persuade a colleague first. Then I will give your bill a fair hearing.', '#bd6e61', 'CV'),
  houseEncounter('del-ashworth', 'Del Ashworth', 'Near-Flank · Hold: Notebook Study', 5600, 68, 10, [10, 10], 'short', 'Show me that you have put in the study time before asking for my vote.', '#8e7959', 'DA'),
  houseEncounter('priya-okafor-lin', 'Luciana Abbonizio', 'Near-Flank · Hold: Missing Notes', 6400, 72, 10, [10, 10], 'short', 'Find my missing notes, or arrange a Scheduling Favor at the Rotunda. Then we will talk.', '#8a6cac', 'LA'),
  houseEncounter('augustus-kane', 'Augustus "The Anchor" Kane', 'Extreme · Cloakroom Scouting', 7200, 15, 10, [10, 10], 'matrix', 'A floor speech needs conviction. After Gridlock, prove yours and I may break it.', '#a65a4d', 'AK'),
  houseEncounter('lucia-marchetti', 'Lucia Marchetti', 'Extreme · Press Scouting', 8000, 85, 10, [10, 10], 'matrix', 'Half-measures do not move history. After Gridlock, show me you can meet the moment.', '#6b5aa2', 'LM')
];

export const requiredVotes = 218;
/** Where a new campaign begins: the House floor, three steps from Wren Castellano. */
export const houseStart = { x: 4560, y: 1056 };
// House Chamber master grid: 192 columns x 40 rows of 48px tiles.
export const worldWidth = 9216;
export const worldHeight = 1920;

export type HouseVoteLedger = { committeeVotes: number; npcVotes: Record<string, number> };

export function generateHouseVoteLedger(random = Math.random): HouseVoteLedger {
  // The 22 floor leaders account for 400 seats. A passed markup supplies the
  // remaining 35, keeping the completed House ledger at the real 435 seats.
  const committeeVotes = 35;
  const target = 400;
  const npcVotes = Object.fromEntries(encounters.map((encounter) => [encounter.id, encounter.voteRange[0]]));
  let remaining = target - Object.values(npcVotes).reduce((total, votes) => total + votes, 0);

  while (remaining > 0) {
    const eligible = encounters.filter((encounter) => npcVotes[encounter.id] < encounter.voteRange[1]);
    if (!eligible.length) throw new Error('House vote ranges cannot reach the generated total.');
    const encounter = eligible[Math.floor(random() * eligible.length)];
    npcVotes[encounter.id] += 1;
    remaining -= 1;
  }

  return { committeeVotes, npcVotes };
}

export function applyHouseVoteLedger(ledger: HouseVoteLedger) {
  return encounters.map((encounter) => {
    const votes = ledger.npcVotes[encounter.id] ?? encounter.votes;
    return { ...encounter, votes, success: `Thank you, Representative. My ${votes} votes are with the Connected Classrooms Act.` };
  });
}

/** The first 68% of the 128 civics questions belong to the House. The rest belong to the Senate. */
export const lastHouseQuestion = 87;
export const houseQuestionBank = civicsQuestions.filter((question) => question.id <= lastHouseQuestion).map((question) => question.id);
export const senateQuestionBank = civicsQuestions.filter((question) => question.id > lastHouseQuestion).map((question) => question.id);

// The answer shown when rotation would pick one far longer or vaguer than the choices around it.
const shownAnswer: Record<number, number> = { 85: 3, 102: 0, 115: 0, 120: 1 };

/** One right answer plus wrong answers written for this question. The order never changes for a question. */
export function questionChoices(question: CivicsQuestion, count: number) {
  // Rotate through official answers so students can encounter more than one valid
  // phrasing in multiple-choice questions, while still showing one correct choice.
  const right = question.acceptedAnswers[shownAnswer[question.id] ?? (question.id - 1) % question.acceptedAnswers.length];
  const choices = [right, ...(wrongAnswers[question.id] ?? []).slice(0, count - 1)];
  const place = (choice: string) => [...choice].reduce((total, letter) => (total * 31 + letter.charCodeAt(0)) % 9973, question.id * 97);
  return choices.sort((left, right) => place(left) - place(right));
}

const smallNumberWords: Record<number, string> = {
  0: 'zero', 1: 'one', 2: 'two', 3: 'three', 4: 'four', 5: 'five', 6: 'six', 7: 'seven', 8: 'eight', 9: 'nine', 10: 'ten',
  11: 'eleven', 12: 'twelve', 13: 'thirteen', 14: 'fourteen', 15: 'fifteen', 16: 'sixteen', 17: 'seventeen', 18: 'eighteen', 19: 'nineteen',
  20: 'twenty', 30: 'thirty', 40: 'forty', 50: 'fifty', 60: 'sixty', 70: 'seventy', 80: 'eighty', 90: 'ninety'
};

function numberToWords(value: number): string | null {
  if (value < 0 || value > 999) return null;
  if (smallNumberWords[value]) return smallNumberWords[value];
  if (value < 100) return `${smallNumberWords[Math.floor(value / 10) * 10]}-${smallNumberWords[value % 10]}`;
  const remainder = value % 100;
  return `${smallNumberWords[Math.floor(value / 100)]} hundred${remainder ? ` ${numberToWords(remainder)}` : ''}`;
}

/** Keeps every numeric choice in a question visually consistent and removes USCIS parenthetical notation. */
export function displayChoice(question: CivicsQuestion, choice: string) {
  // These lose their meaning, or stand out from the other choices, without a word the rules below drop.
  if (choice === '(For) life') return 'For life';
  if (choice === '(Until) retirement') return 'Until retirement';
  if (choice === 'The Civil War') return 'Civil War';
  const numericQuestion = /how many|how long|how old|for how many|how many years/i.test(question.prompt);
  const parentheticalNumber = choice.match(/\((\d+)\)/)?.[1];
  const parentheticalWord = choice.match(/\(([A-Za-z-]+)\)/)?.[1];
  const plainNumber = choice.trim().match(/^\d+$/)?.[0];

  if (numericQuestion && (parentheticalNumber || plainNumber || parentheticalWord)) {
    const words = parentheticalWord
      ? parentheticalWord.toLowerCase()
      : numberToWords(Number(parentheticalNumber ?? plainNumber));
    if (words) {
      const unit = choice.match(/\)\s*(years?|members?|amendments?|seats?)/i)?.[1];
      const formatted = `${words[0].toUpperCase()}${words.slice(1)}`;
      return unit ? `${formatted} ${unit.toLowerCase()}` : formatted;
    }
  }

  // Parenthetical USCIS notation is useful in the source PDF, but it makes one
  // multiple-choice option stand out. Strip it from every displayed choice.
  const parentheticalName = choice.match(/^\(([^)]+)\)\s+(.+)$/);
  if (parentheticalName) {
    const first = parentheticalName[1].trim();
    const last = parentheticalName[2].trim();
    // Historical person answers should display a full recognisable name in choices.
    if (/^[A-Za-z]+$/.test(first) && /^[A-Za-z.'’\-]+$/.test(last)) return `${first} ${last}`;
  }
  // A full stop on one choice but not the others gives the answer away.
  const cleaned = choice.replace(/\s*\([^)]*\)/g, '').replace(/\s+/g, ' ').trim().replace(/(?<!\b(?:D\.C|U\.S|Jr))\.$/, '');
  return cleaned ? `${cleaned[0].toUpperCase()}${cleaned.slice(1)}` : cleaned;
}
