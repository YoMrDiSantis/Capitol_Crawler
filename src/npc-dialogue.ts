import { houseLeaderStories } from './story-dialogue';

export type NpcDialogue = {
  background: string;
  prompt: string;
  tell: string;
  practical: string;
  idealistic: string;
  neutral: string;
  success: string;
  firstMiss: string;
  locked: string;
  override: string;
};

const defaultDialogue: NpcDialogue = {
  background: 'I have spent enough time listening to schools and families to know that a good idea still needs a workable plan.',
  prompt: 'Before the civics question, how will you explain the Connected Classrooms Act?',
  tell: 'I listen closely for a plan that respects both people and the work ahead.',
  practical: 'The bill has a clear plan for equipment, maintenance, and teacher support.',
  idealistic: 'Every student deserves a fair chance to learn with the tools they need.',
  neutral: 'I want to hear what families and educators in your district need most.',
  success: 'That is a clear answer. I can support this effort.',
  firstMiss: 'That one did not land. Review the fact, then take a fresh question. Good preparation is part of public service.',
  locked: 'We have used both meetings for now. Keep building your coalition; a different colleague may see a path forward.',
  override: 'Congress has raised the stakes. This is one final meeting, so bring a clear case and your best civics.'
};

export const npcDialogue: Record<string, Partial<NpcDialogue>> = {
  'wren-castellano': {
    background: 'I was a public-school counselor before I ran for office. I still keep a folded list of student questions in my desk drawer.',
    prompt: 'The bill has a good goal, but good goals do not pass bills by themselves. What will you tell members who are not sure yet?',
    tell: 'A bill lasts longer when people can see their concerns in it.',
    practical: 'I will listen to concerns and find a version schools across the country can support.',
    idealistic: 'I will protect every student’s chance to learn, wherever they live.',
    neutral: 'I will start by asking what students and teachers in your district need most.',
    success: 'You came prepared and listened. That is how a new Representative earns trust.',
    firstMiss: 'Close, but do not rush it. Take a breath, use the new question, and show me what you learned.',
    locked: 'That is two attempts for today. It is all right to regroup; the House has more than one conversation happening.',
    override: 'An override asks everyone to look again. I can offer one fresh question, and then I need your clearest answer.'
  },
  'sarah-sterling': { background: 'I grew up helping in my family’s hardware store. I learned that a project only works when every person has a job they can actually do.', prompt: 'What would you say to a colleague who worries that this bill asks too many different groups to work together?', tell: 'I am looking for bridges sturdy enough to carry real work.', success: 'Clean answer. The Bipartisan Solvers are with you.', firstMiss: 'A bridge needs a sound footing. Try the fresh question and show your work.', locked: 'Two attempts is enough for this meeting. Keep the bridge-building going elsewhere.', override: 'The override is a test of whether a coalition can return with stronger answers. You have one question.' },
  'diane-okafor': { background: 'I began as a city budget analyst. I still mark up every proposal with a green pen, a calculator, and a list of questions from local principals.', prompt: 'My caucus wants to know what happens after the cameras leave and the work begins. How do you make the case?', tell: 'I keep a headcount in one hand and an implementation plan in the other.', success: 'The vote math works. My caucus can move with you.', firstMiss: 'Mark that fact for review. The second question is a new line item, not a penalty.', locked: 'We have reached the end of this review. Continue gathering support and information.', override: 'The House has reopened the file. One answer remains before I decide whether to join the override count.' },
  'tom-bracewell': { background: 'I taught American history for nearly two decades. My former students still send me postcards when they visit Washington.', prompt: 'I have seen popular ideas fade because nobody explained their next step. What is your answer to that?', tell: 'A long story is useful only if it ends with a lesson people can use.', success: 'You have done the homework. My caucus will give this bill a fair push.', firstMiss: 'Not every lesson arrives on the first try. Use the next question to show what you retained.', locked: 'Class is not over, Representative. This particular conversation is; take the lesson to the next office.', override: 'History includes second looks. Congress has asked for one more answer from you.' },
  'marcus-vance': { background: 'I ran a youth sports program before I came to Congress. I believe clear rules make it easier for everyone to contribute.', tell: 'A promise without a standard behind it is only a slogan.', success: 'You defended the foundation. I will bring the coalition in.' },
  'priya-anand': { background: 'I spent years checking how well school technology programs worked. I have seen strong programs fail because nobody planned for repairs or training.', prompt: 'I am not signing a slogan. What do you say when I ask how this bill will actually work?', tell: 'Show me the evidence, the timeline, and the part that actually works.', success: 'Specific, accurate, and useful. That earns my support.' },
  'hank-delgado': { background: 'My family runs a small print shop. I know that the best plan in the world still has to fit into a busy workday.', prompt: 'A school leader in my district asks whether this plan will still make sense on a busy Monday. What do you tell them?', tell: 'The test is simple: would this make sense back home on Monday morning?', success: 'That would work back home. You have my bloc.' },
  'gus-whitfield': { background: 'I took care of the buildings at a community college. One late shipment there could change an entire semester.', prompt: 'Committee rooms are full of good intentions. How will you show this one is ready for the real work?', tell: 'Preparation is the quickest way to make a committee veteran pay attention.', success: 'You came ready. I respect that.' },
  'naomi-cho': { background: 'I was a local radio host before I ran for office. I learned that people ask better questions when someone explains the basics plainly.', prompt: 'A parent sees only the headline. How would you explain why this bill matters?', tell: 'If people cannot understand a bill, they cannot tell whether it helps them.', success: 'You made the case clearly. I can stand beside that message.' },
  'earl-pruitt': { background: 'I represent towns where a school bus ride can take an hour. I want to know if a service reaches the last road on the map.', prompt: 'My rural districts need more than a promise made in a city. How do you answer that concern?', tell: 'A map looks different when the nearest help is a long drive away.', success: 'You remembered communities outside the big cities. That matters.' },
  'selena-marsh': { background: 'I organized neighborhood cleanups before I ran for office. I got used to finding one useful task for every person at the table.', prompt: 'Different leaders want different things from this bill. How will you keep them in the same coalition?', tell: 'The strongest coalitions have room for people who arrived by different roads.', success: 'You know how to bring people in. I will help build the count.' },
  'otis-reinholt': { background: 'I served on my town’s finance committee. I still keep a worn notebook of the questions taxpayers asked at open meetings.', prompt: 'Before I support this, tell me why it will be worth the public resources it uses.', tell: 'Every good intention needs a number attached to it eventually.', success: 'The details are sound enough for my vote.' },
  'ines-falkenrath': { background: 'I was the first in my family to attend college. A teacher stayed late to help me study, and that still shapes how I think about opportunity.', prompt: 'What do you want a student to feel is different because this bill passed?', tell: 'A first-term Representative should never be embarrassed to care about the purpose.', success: 'You did not lose sight of why this matters. I am with you.' },
  'cyrus-boone': { background: 'I grew up around a county courthouse. I learned early that rules can protect people when everyone understands them.', prompt: 'A committee chair has heard every confident speech. What makes your proposal more than a speech?', tell: 'A committee chair can hear the difference between confidence and preparation.', success: 'You came with substance. That is enough for me.' },
  'alma-judd': { background: 'I coached debate after school for years. I like a claim that is stated clearly and supported quickly.', tell: 'I do not need a long speech. I need a clear reason.', success: 'Clear answer. Clear vote.' },
  'dez-okonkwo': { background: 'I started a weekend arts program for young people. I know how quickly a room changes when someone feels included.', tell: 'People will talk if you give them a reason to feel heard.', success: 'That is the kind of conversation I can support.' },
  'fritz-callahan': { background: 'I spent my early career as a paramedic. I have little patience for fuss, but plenty of patience for people who come prepared.', tell: 'Keep it short, keep it useful, and do not waste the good coffee.', success: 'You made the point. I am in.' },
  'robin-yates': { background: 'I manage a family orchard. I have learned not to bet a season on a promise without checking the weather and the soil first.', tell: 'I am not opposed. I just need a reason to be sure.', success: 'You gave me one. I will vote yes.' },
  'marv-tillson': { background: 'I was a science teacher before I came to Congress. I still carry a mechanical pencil, and I still ask everyone to show their work.', tell: 'I have heard plenty of promises. Facts are harder to come by.', success: 'That answer earned my trust.' },
  'ada-boykin': { background: 'I helped rebuild a neighborhood library after a flood. I remember which promises turned into action and which ones disappeared.', tell: 'If a commitment matters, it should survive a hard question.', success: 'You held the line. I will support it.' },
  'silas-kroft': { background: 'I trained as an engineer. To me, a vague answer is not an insult. It is an unfinished blueprint.', tell: 'Precision is not a trick. It is respect for the people affected.', success: 'Accurate. You have my vote.' },
  'clem-osgood': { background: 'I worked in a public records office. I trust facts that can be checked, and I get suspicious when a claim cannot be traced.', tell: 'Talking points drift away. Facts stay put.', success: 'You knew the fact. That is enough.' },
  'regina-alvarez': { background: 'I learned to negotiate in my grandparents’ restaurant. Keeping a table talking mattered as much as getting the order right.', prompt: 'A good deal lets people say yes without pretending they agree on everything. How do you make that possible?', tell: 'A deal is not a shortcut. It is a craft.', success: 'You understand the terms. I can make this work.' },
  'walt-iverson': { background: 'I began as a Senate page. I remember the stories behind this chamber’s old rules and traditions.', prompt: 'The Senate remembers every promise someone made too quickly. What kind of case are you bringing today?', tell: 'Precedent is simply the Senate remembering what it has learned.', success: 'Well grounded. You have my vote.' },
  'bee-nakamura': { background: 'I founded a neighborhood tutoring network while I was still in college. I always have a clipboard and a list of the next five steps.', tell: 'New leaders have to prove they can carry both energy and responsibility.', success: 'That is how we move a bill forward.' },
  'roland-fitch': { background: 'I am finishing my final term after a long career in public service. I no longer see much value in polite answers that dodge the point.', tell: 'Retirement makes honesty much easier to afford.', success: 'Straight answer. Straight vote.' },
  'eleanor-vance': { background: 'I spent years preserving local history. I believe every policy should leave a record clear enough for the next generation to understand.', tell: 'A bill should survive the archive as well as the floor.', success: 'The briefing and the answer hold together. My Hold is released.' },
  'corinne-vasquez': { background: 'I learned politics by helping my neighbors get city services. I respect a favor that is direct, useful, and returned.', tell: 'Every vote has a story. The useful question is whether you know how to finish it.', success: 'Favor returned. My vote is yours.' },
  'del-ashworth': { background: 'I keep the civics textbook from my first teaching job in my office. I think preparation is a way to respect the public.', tell: 'Civics is not a trivia trick if you have taken time to study it.', success: 'You did the preparation. I will end my Hold.' },
  'priya-okafor-lin': { background: 'I ran emergency schedules before I entered public office. People tease me about my color-coded calendar, but I notice who arrives prepared.', tell: 'Prepared people respect other people’s time.', success: 'You came ready. I can support this.' },
  'augustus-kane': { background: 'I built my reputation as a radio commentator before I came to the Senate. I treat every disagreement like a speech that needs a clear ending.', tell: 'The Cloakroom staffer was right: I respect a firm commitment, not a foggy promise.', success: 'That is a commitment I can hear from the back row.' },
  'lucia-marchetti': { background: 'I organized projects to restore our coastline before I ran for office. I have little patience for plans that forget why people are doing the work.', tell: 'The Press Row intern was right: I want to know what larger purpose this serves.', success: 'You did not lose the larger purpose. I will listen.' }
};

export function dialogueFor(id: string): NpcDialogue {
  return { ...defaultDialogue, ...houseLeaderStories[id], ...npcDialogue[id] };
}

