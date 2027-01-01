/**
 * Short chats about how Congress works. Each member covers one job: what it is,
 * what it is really like, and one piece of advice for a new Representative.
 */
export type CongressTopic = { ask: string; tell: string };
export type CongressTalk = { job: string; welcome: string; topics: [CongressTopic, CongressTopic, CongressTopic] };

export const congressTalks: Record<string, CongressTalk> = {
  // House of Representatives
  'wren-castellano': {
    job: 'A Representative’s day',
    welcome: 'Welcome, neighbor! I got lost twice on my first day here. Let me tell you what your days will look like.',
    topics: [
      { ask: 'What do we do all day?', tell: 'A bit of everything. We study bills, go to committee meetings, vote, and meet people from home. The people in our district are called constituents, and they are the reason we have a job.' },
      { ask: 'Is it always this busy?', tell: 'Usually. Bells ring in our office buildings when it is time to vote. I once left half a sandwich on my desk and came back to it three hours later. I still ate it.' },
      { ask: 'Any advice for my first week?', tell: 'Wear comfortable shoes and learn people’s names. Start with the guards, the cooks, and the clerks. They know this building better than any of us, and they have helped plenty of lost new members.' }
    ]
  },
  'alma-judd': {
    job: 'Floor speeches',
    welcome: 'Welcome. You will be speaking on the House floor soon, so let us talk about talking. I will be brief.',
    topics: [
      { ask: 'What is a floor speech?', tell: 'It is a talk you give to the whole House. On many days, members can also give one-minute speeches on almost any topic. One minute. My old debate students would have panicked.' },
      { ask: 'Does everybody listen?', tell: 'Honestly, no. Some days most of the seats are empty because members are in meetings. But cameras carry your words home, and a written record is kept. Speak to the people who are not in the room.' },
      { ask: 'How do I give a good one?', tell: 'Pick one point. Say it, back it up, and sit down. Practice out loud with a timer, because a minute is shorter than you think. Mine once ran out in the middle of a joke.' }
    ]
  },
  'dez-okonkwo': {
    job: 'Town hall meetings',
    welcome: 'Hey, welcome! My favorite part of this job happens far from this building, usually in a school gym with squeaky chairs.',
    topics: [
      { ask: 'What is a town hall?', tell: 'It is a meeting where anyone from your district can ask you questions. Some are in person, and some are by phone or online. You bring answers. They bring everything from potholes to world peace.' },
      { ask: 'Do people ever get mad?', tell: 'Sure. People get loud about things they care about. One man argued with me for ten minutes, then helped me stack the chairs. We still disagree, and he still comes every time.' },
      { ask: 'How do I run a good one?', tell: 'Listen longer than you talk. If you do not know an answer, say so, write it down, and call the person back. People can forgive “I don’t know.” They remember when you never call.' }
    ]
  },
  'fritz-callahan': {
    job: 'Clerk and parliamentarian',
    welcome: 'Welcome aboard. Coffee is over there. Now meet the folks at the front desk, because they keep this place running.',
    topics: [
      { ask: 'Who works at that front desk?', tell: 'Two big ones. The Clerk’s team keeps the records and handles the bills. The parliamentarian is the rules expert who tells the person in charge what the rules say. They are staff, not members of Congress.' },
      { ask: 'Do they pick a side?', tell: 'The parliamentarian does not. Same rules, both parties. It reminds me of riding in an ambulance. You do not ask who somebody voted for. You do the job right.' },
      { ask: 'When should I ask them for help?', tell: 'Early. Ask before you walk up to the microphone, not while everybody is staring at you. I learned that one the hard way. Also, say thank you. They are often here very late.' }
    ]
  },
  'sarah-sterling': {
    job: 'Bipartisan co-sponsors',
    welcome: 'Welcome! In my family’s store, nobody carried a ladder alone. Bills work the same way, so let us find you some partners.',
    topics: [
      { ask: 'What is a co-sponsor?', tell: 'The sponsor is the member who introduces a bill. Co-sponsors are members who add their names to show support. When they come from both parties, we call it bipartisan. There is no limit on how many can join.' },
      { ask: 'How do you find partners?', tell: 'I knock on doors. We also send “Dear Colleague” letters, which are notes asking other members to join a bill. My best partner disagrees with me on most things, but we both care about safe bridges.' },
      { ask: 'What should I say to them?', tell: 'Start by asking what their district needs. Then show them the part of your bill that might help. If they say no, stay friendly. Today’s no could be your partner on the next bill.' }
    ]
  },
  'selena-marsh': {
    job: 'Caucus organizer',
    welcome: 'Come on in, there is always room for one more chair! Let me tell you about our clubs. We call them caucuses.',
    topics: [
      { ask: 'What is a caucus?', tell: 'It is a group of members who share a goal or an interest. There are caucuses for all kinds of topics, from farming to the arts. Each party also has its own big group, called a caucus or a conference.' },
      { ask: 'What happens at a meeting?', tell: 'We trade ideas, hear from experts, and plan which bills to work on. I bring a sign-up sheet and snacks. The snacks do more work than the sheet, if I am being honest.' },
      { ask: 'Which one should I join?', tell: 'Pick a few that fit your district, then really show up. Some new members join everything and attend nothing. Take one small job, like making calls. That is how people learn they can count on you.' }
    ]
  },
  'priya-anand': {
    job: 'Committee hearings',
    welcome: 'Welcome. If you enjoy asking “how do you know that?”, you will love committee hearings. I certainly do.',
    topics: [
      { ask: 'What is a committee hearing?', tell: 'Committees are smaller groups that study one subject, such as farming or schools. Many split into even smaller subcommittees. At a hearing, we invite people called witnesses to share facts, and then we ask them questions.' },
      { ask: 'What is it really like?', tell: 'Each member usually gets five minutes to ask questions, and a clock is running. I bring twelve questions and get to about three. The best witness I ever heard was a school repair worker with a box of broken chargers.' },
      { ask: 'How do I ask good questions?', tell: 'Read the witness’s written statement the night before. Then ask something it does not answer. And listen to the reply! Many members stare at their next question and miss the most useful thing said all day.' }
    ]
  },
  'hank-delgado': {
    job: 'District office',
    welcome: 'Good to have you here. Just remember, you have two shops to run now: one in Washington and one back home.',
    topics: [
      { ask: 'Why do we have two offices?', tell: 'The D.C. office works mostly on bills and votes. The district office is back home, where people can walk in and get help. Many members have more than one, so folks do not have to drive so far.' },
      { ask: 'What is it like going home?', tell: 'I fly back most weekends. By Saturday lunch I have toured a bakery, shaken forty hands, and heard about one very bad intersection. I learn more there than in a week of memos.' },
      { ask: 'How do I set up mine?', tell: 'Put it where people already go, near a bus stop or a main street. Then hire folks who know the area. If nobody can find your front door, it does not matter how nice the sign is.' }
    ]
  },
  'naomi-cho': {
    job: 'Office staff team',
    welcome: 'Welcome to the show! You are the voice people hear, but a whole crew works behind you. Let me introduce them.',
    topics: [
      { ask: 'Who works in my office?', tell: 'A chief of staff runs the team. Legislative staff study bills. A press person talks with reporters. Others answer phones, plan your calendar, and help people back home. Think of a radio station with more paperwork.' },
      { ask: 'What are their days like?', tell: 'Fast. The phone rings, a tour group arrives, and a reporter needs an answer by noon. One of my interns explained a long bill in two sentences. I used her version on the air that night.' },
      { ask: 'How do I lead a team?', tell: 'Ask them to tell you when you are wrong. Then thank them for it. My press person once stopped me from reading the wrong speech. That took courage, and it saved me a very odd evening.' }
    ]
  },
  'otis-reinholt': {
    job: 'Power of the purse',
    welcome: 'Welcome. You now help decide how the public’s money is spent. Sharpen your pencil. I brought a spare.',
    topics: [
      { ask: 'What is the power of the purse?', tell: 'It means Congress controls federal spending. The government cannot spend money from the Treasury unless a law allows it. Tax bills must start here in the House, because we are the ones closest to the voters.' },
      { ask: 'Is budget work boring?', tell: 'Some call it boring. I call it a treasure hunt with footnotes. Each year Congress works on twelve regular spending bills. Every line is a choice about something real, like a road, a lab, or a park.' },
      { ask: 'What should I watch for?', tell: 'Ask three things: what does it cost, who pays, and what do we get? Ask them about ideas you love, too. That is the hard part. My notebook has caught me being too hopeful more than once.' }
    ]
  },
  'robin-yates': {
    job: 'Two-year terms',
    welcome: 'Hello there. Welcome to a short growing season. In the House, you plant fast, because voters check the crop every two years.',
    topics: [
      { ask: 'Why only two years?', tell: 'The people who wrote the Constitution wanted the House to stay close to the voters. So all 435 seats are up for election every two years. If folks do not like the harvest, they can pick another farmer.' },
      { ask: 'Does two years feel short?', tell: 'Very. A young apple tree can take longer than that to give fruit. You learn the job, you do the job, and people are already asking if you will run again. I keep a calendar in the barn.' },
      { ask: 'How should I use my time?', tell: 'Choose two or three things and tend them well. A bill that has not become law when a Congress ends has to be introduced again in the next one. So do not wait for perfect weather to start.' }
    ]
  },
  'marv-tillson': {
    job: 'Roll-call voting',
    welcome: 'Welcome to the lab. You are about to push a button that people will ask you about for years. Let me show you how.',
    topics: [
      { ask: 'How do we vote?', tell: 'For a recorded vote, you put your voting card into a small machine and press a button: yea for yes, nay for no, or present. Then your name lights up on a big board. No hiding your answer.' },
      { ask: 'Do we have to hurry?', tell: 'The first vote usually stays open at least fifteen minutes. Later ones can be much shorter. I have seen grown adults jog down a hallway with one shoe untied. I will not say who. It was me.' },
      { ask: 'How do I avoid mistakes?', tell: 'Check your work. After you vote, look up at the board and make sure the light by your name is right. And keep a note about why you voted that way. Somebody back home will ask.' }
    ]
  },
  'gus-whitfield': {
    job: 'Committee markup',
    welcome: 'Welcome. Every bill needs an inspection before it opens to the public. We call that a markup, and it is my kind of day.',
    topics: [
      { ask: 'What is a markup?', tell: 'It is a meeting where a committee goes through a bill and votes on changes, called amendments. At the end, the committee votes on whether to send the bill on to the full House. Many bills never get that far.' },
      { ask: 'What is it really like?', tell: 'Long. We once spent most of an hour on one small word. That sounds silly until you know that “may” means you can and “shall” means you must. One loose bolt can shake the whole boiler.' },
      { ask: 'How do I get ready?', tell: 'Read the bill itself, not just the summary. Put sticky notes on the parts that worry you. Then share your amendment early, so people have time to think. Nobody likes a surprise repair.' }
    ]
  },
  'cyrus-boone': {
    job: 'Committee chair',
    welcome: 'Good day, and welcome. You will see me holding a gavel. It is smaller than people expect, but it keeps me busy.',
    topics: [
      { ask: 'What does a committee chair do?', tell: 'A chair leads a committee. I help decide which bills we study, when we meet, and which topics get a hearing. Chairs come from the majority party, which is the party with the most seats.' },
      { ask: 'Is it fun having the gavel?', tell: 'Some days. Mostly I watch the clock and make sure each person gets a fair turn. Far more bills arrive than we could ever study. Choosing which ones must wait is the part that keeps me up at night.' },
      { ask: 'How do I get your attention?', tell: 'Come early, bring one page, and know who your bill helps. Then talk with my staff, because they read everything. And never tell a chair your bill is “simple.” I have not met a simple one yet.' }
    ]
  },
  'marcus-vance': {
    job: 'House Rules Committee',
    welcome: 'Welcome to the team. Every game needs ground rules before the whistle blows. Here, one small committee helps write them.',
    topics: [
      { ask: 'What is the Rules Committee?', tell: 'It sets the game plan for most big bills. It says how long we can debate and which changes members may offer. Then the whole House votes on that plan before the debate begins.' },
      { ask: 'Why do people argue about it?', tell: 'Because rules shape the game. Say you have a great idea to fix a bill, but the plan does not allow it. Then you may not get a vote on it. I have seen that room packed late at night.' },
      { ask: 'How do I get my idea in?', tell: 'Turn in your amendment before the deadline, then go explain it to the committee in person. Be clear and be on time. I told my youth teams the same thing: you cannot play if you miss sign-ups.' }
    ]
  },
  'diane-okafor': {
    job: 'Party whip',
    welcome: 'Welcome. I already have you on my list, under “not sure yet.” Do not worry. Counting votes is what whips do.',
    topics: [
      { ask: 'What does a whip do?', tell: 'A whip counts votes for a party before the real vote happens. We ask members if they are a yes, a no, or undecided. We also try to win people over and remind them when to show up.' },
      { ask: 'Is it hard to count votes?', tell: 'Harder than any city budget. Numbers do not change their minds at lunch, but people do. “I like it” is not a yes. “Probably” is not a yes. Only “yes” goes in the yes column, in green ink.' },
      { ask: 'What if I disagree with my party?', tell: 'Then tell your whip early and say why. A whip can ask, and even push, but your vote belongs to you. What we cannot stand is a surprise. An honest no is better than a yes that disappears.' }
    ]
  },
  'ines-falkenrath': {
    job: 'Casework for constituents',
    welcome: 'I am so glad you are here! I am in my first term too. Can I tell you about the quiet work I love most?',
    topics: [
      { ask: 'What is casework?', tell: 'It is helping one person at a time with the federal government. Maybe a veteran’s benefits are late, or a passport is stuck. Our staff contacts the agency, asks what happened, and helps the person get an answer.' },
      { ask: 'Can you fix every problem?', tell: 'No, and that is hard. We can ask questions and push for a fair look, but we cannot order an agency to say yes. Still, one grandmother got her passport in time for a wedding. I keep the photo she sent.' },
      { ask: 'How do I do it well?', tell: 'Get the person’s signed permission first, because agencies must protect private information. Then keep them updated, even when there is no news. Waiting is easier when you know somebody remembers you.' }
    ]
  },
  'earl-pruitt': {
    job: 'Representing a rural district',
    welcome: 'Howdy and welcome. My district has more cows than stoplights. Representing a big, quiet place is its own kind of job.',
    topics: [
      { ask: 'What makes a rural district different?', tell: 'Space. Districts in the same state must have about the same number of people. Where homes are far apart, a district has to stretch a long way to reach that number. A city district might fit inside one of my counties.' },
      { ask: 'How do you meet everybody?', tell: 'I put a lot of miles on my truck. I stop at feed stores, ball games, and the diner in every town. One lady saves up her questions and hands me the list with a slice of pie.' },
      { ask: 'What if my district is a city?', tell: 'Then come ride along with me, and I will come ride your subway. We vote on laws for the whole country, not just home. You will write a better bill once you have seen where it has to work.' }
    ]
  },
  'tom-bracewell': {
    job: 'Speaker of the House',
    welcome: 'Welcome, my friend. Pull up a chair. You cannot understand this room until you understand the big seat at the front.',
    topics: [
      { ask: 'What does the Speaker do?', tell: 'The Speaker leads the House. The members elect one when each new Congress begins. The Speaker helps decide which bills come up for a vote, and is next in line to be President after the Vice President.' },
      { ask: 'Is the Speaker always up there?', tell: 'Hardly ever, which surprised my students. The Speaker often picks another member to run the debate. The Speaker’s days fill up with meetings, reporters, and settling arguments. It is a bit like being principal of a very loud school.' },
      { ask: 'How do I talk in here?', tell: 'Speak to the chair, not to the person you are arguing with. You say “Mr. Speaker” or “Madam Speaker” first. It feels stiff, but it is hard to shout at somebody when you have to be that polite.' }
    ]
  },
  'ada-boykin': {
    job: 'Ranking member',
    welcome: 'So you are the new one. Good. Welcome. Let me tell you how to matter in a room where you do not have the most votes.',
    topics: [
      { ask: 'What is a ranking member?', tell: 'The majority party has the most seats, so it picks the committee chair. The ranking member is the top person from the other party, the minority. That member leads their side, asks hard questions, and offers different ideas.' },
      { ask: 'Is it hard being outnumbered?', tell: 'Yes. You can be ready, be loud, and still lose the vote. But I have seen one good question change a bill. And elections can switch the seats, so today’s chair could be tomorrow’s ranking member.' },
      { ask: 'What if I keep losing votes?', tell: 'Say your piece and get it in the record. Then come back tomorrow. Do not turn mean about it. The person who beat you today may need your help next month, and you should make them glad to ask.' }
    ]
  },
  'silas-kroft': {
    job: 'Writing a bill',
    welcome: 'Welcome. You arrived on time, which I noted. Let us discuss how an idea becomes exact words on paper.',
    topics: [
      { ask: 'Who actually writes the bills?', tell: 'Members bring the ideas. Then lawyers in the Office of the Legislative Counsel help turn them into legal language. They do not work for either party. They ask what you mean until you finally know.' },
      { ask: 'Why are bills so hard to read?', tell: 'Many bills change older laws, so they say things like “strike this word and insert that one.” It is like getting repair notes without the machine. I keep the old law open beside the new bill.' },
      { ask: 'How do I write a good one?', tell: 'Define your words. If a bill helps “schools,” does that include preschools? I once found four meanings for “new.” Ask a stranger to read it and tell you what it does. If they are wrong, fix the bill, not the stranger.' }
    ]
  },
  'clem-osgood': {
    job: 'Hopper and bill numbers',
    welcome: 'Welcome. I checked, and you are in fact on the member list. Now I will show you where every House bill begins.',
    topics: [
      { ask: 'What is the hopper?', tell: 'It is a wooden box near the front of the House chamber. A member can introduce a bill by dropping it in. Bills can be sent in by computer now too. I prefer the box. A box does not need a password.' },
      { ask: 'What does H.R. mean?', tell: 'It stands for House of Representatives. Each bill gets a number, like H.R. 50, and the count starts over with each new Congress. Senate bills start with an S. I find that pleasingly tidy.' },
      { ask: 'How can I check on a bill?', tell: 'Go to Congress.gov. Anyone can use it for free. You can read the words, see who signed on, and find the last thing that happened. When somebody tells you what a bill says, look it up. Even if it is me.' }
    ]
  },

  // Senate
  'regina-alvarez': {
    job: 'Conference committee',
    welcome: 'Welcome to our side of the Capitol! Sit, sit. Let me explain what happens when the House and Senate order different dishes.',
    topics: [
      { ask: 'What is a conference committee?', tell: 'The House and Senate must pass the exact same bill before it goes to the President. If their versions differ, members from both sides can meet to write one version. That group is a conference committee.' },
      { ask: 'What happens in the room?', tell: 'Lots of trading. You keep my school money, I accept your start date. We do not always use a conference, though. Sometimes the two sides just send changes back and forth until they match, like passing a plate.' },
      { ask: 'How do I make a good deal?', tell: 'Know what you must have and what you would only like to have. Then find out the same about them. In my grandparents’ kitchen, we never fought over the last dumpling before asking who was still hungry.' }
    ]
  },
  'walt-iverson': {
    job: 'Senate pages and traditions',
    welcome: 'Welcome, young friend. I first walked in here as a teenager carrying papers. Let me show you the Senate that visitors miss.',
    topics: [
      { ask: 'What does a Senate page do?', tell: 'Pages are high school juniors who help on the Senate floor. They carry bills, messages, and papers, and they set up the chamber. The House had pages too, but it ended its program in 2011.' },
      { ask: 'What was it like?', tell: 'Tiring and wonderful. Pages today start school at 6:15 in the morning, before a day of work in the Capitol. I once delivered a note to the wrong senator. He read it, smiled, and passed it down the row.' },
      { ask: 'What are your favorite traditions?', tell: 'Many senators sign their names inside their desk drawers. There is also a candy desk, kept full of sweets for everyone. My advice is to learn the old stories. They remind you that others sat here first, and others will follow.' }
    ]
  },
  'bee-nakamura': {
    job: 'Senate presiding officer',
    welcome: 'Hi, welcome! I have five things to do and you are number one. Want to hear about the time I ran the Senate?',
    topics: [
      { ask: 'Who runs Senate meetings?', tell: 'The Vice President is president of the Senate, but is often away. Next comes the president pro tempore, Latin for “for a time.” By custom, that is the longest-serving senator in the majority party. That senator can ask others to fill in.' },
      { ask: 'What was it like up there?', tell: 'Newer senators often get a turn, so it is great training. You keep order and say who may speak. My hands shook the first time. A staff expert sat right in front of me and quietly told me what to say.' },
      { ask: 'What did it teach you?', tell: 'How to sit still and listen, which is not my best skill! You hear every side, and you start to learn the rules by heart. So say yes to the jobs nobody is fighting over. They teach you the most.' }
    ]
  },
  'roland-fitch': {
    job: 'Six-year Senate terms',
    welcome: 'Welcome. I am on my way out, so you get the honest version. Senators get six years. Here is what that does to a person.',
    topics: [
      { ask: 'Why do senators get six years?', tell: 'The idea was a steadier, slower group than the House. Six years gives you room to think past the next election. About one third of the seats are up every two years, so we never all change at once.' },
      { ask: 'Do senators get lazy?', tell: 'Some coast. I coasted one spring, and a woman at the hardware store called me on it. She was right. A senator serves the whole state, so there is always a town you have not visited in too long.' },
      { ask: 'What would you do differently?', tell: 'I would do the hard things sooner. In year one I said, “There is plenty of time.” There was not. Also, write more thank-you notes. No one has ever stopped me at the airport to praise a press release.' }
    ]
  },
  'eleanor-vance': {
    job: 'Treaties with other countries',
    welcome: 'Welcome, Representative. Some papers in this building are promises between nations. The Senate has a special part in those.',
    topics: [
      { ask: 'What is a treaty?', tell: 'It is a formal agreement between countries. The President’s team works it out, and then the Senate votes on it. Two thirds of the senators present must approve. This power is part of what we call “advice and consent.”' },
      { ask: 'What happens after you vote?', tell: 'If we approve, the President can take the last step and make it official. Some treaties wait years for a vote. A bill dies when a Congress ends, but a treaty can stay with us. I find that rather patient of it.' },
      { ask: 'How do you decide?', tell: 'I read what both countries promised, and I ask who will check that the promises are kept. Then I look at how older agreements turned out. Before you sign anything, find out what happened the last time.' }
    ]
  },
  'corinne-vasquez': {
    job: 'Senate holds',
    welcome: 'Welcome. You have already met my Hold, so you may as well learn what one is. No hard feelings, I hope?',
    topics: [
      { ask: 'What is a hold?', tell: 'It is a senator telling their party leader, “Please do not bring this up yet. I object.” The Senate often moves by asking if everyone agrees. If one senator plans to say no, things slow way down.' },
      { ask: 'Why would you use one?', tell: 'Sometimes I need answers about a bill. Sometimes I need someone to finally return my call. It is amazing how fast a phone rings after you place a hold. But if you use it too often, people stop trusting you.' },
      { ask: 'Can anyone get past a hold?', tell: 'Yes. It is a warning, not a lock. The leader can still try to move ahead, but it can eat up days. The quickest way is to ask the senator, “What do you need?” Try that one. It works on neighbors too.' }
    ]
  },
  'del-ashworth': {
    job: 'Confirming nominees',
    welcome: 'Welcome. You study for tests, and so do the people who want big government jobs. Around here, senators ask the questions.',
    topics: [
      { ask: 'What does confirming mean?', tell: 'The President picks people for top jobs, such as federal judges, ambassadors, and Cabinet members who lead departments. Those picks are called nominees. The Senate votes on whether each one gets the job. The House does not vote on them.' },
      { ask: 'What is it really like?', tell: 'Like a job interview with cameras. Nominees fill out long forms, and then a committee can question them for hours. I read the whole file first. Once I found a nominee’s old school essay. It was quite good.' },
      { ask: 'How do you judge fairly?', tell: 'I write my questions before I know if I like the person. Then I ask the same kind of questions whichever party picked them. Try that with anyone you have to judge. It keeps you honest.' }
    ]
  },
  'priya-okafor-lin': {
    job: 'Unanimous consent',
    welcome: 'Welcome. You have four minutes, and I have marked them in blue. Let us talk about how the Senate keeps a schedule.',
    topics: [
      { ask: 'What is unanimous consent?', tell: 'Unanimous means everybody agrees. A senator asks to do something, like set a time for a vote. If no one objects, it is done. If even one senator says “I object,” we need another way. We use this every day.' },
      { ask: 'Who plans the schedule?', tell: 'Mostly the majority leader, who is chosen by the party with the most seats. That leader works with the minority leader on a plan. Then someone objects, and my lovely calendar turns into a coloring book.' },
      { ask: 'How do I get things done?', tell: 'Call people before you need them. Most agreements happen in hallways, long before anyone stands up to speak. Ask who might object, then go see that person first. And please, be five minutes early.' }
    ]
  },
  'augustus-kane': {
    job: 'Filibuster and cloture',
    welcome: 'Welcome to the Senate, where a microphone may stay warm for a very long time. Allow me to explain. I will try to stop.',
    topics: [
      { ask: 'What is a filibuster?', tell: 'It is a way to delay or block a vote, often by keeping debate going. The House has strict time limits. The Senate usually does not. So a senator who will not stop can hold up the whole show.' },
      { ask: 'How do you end one?', tell: 'With a vote called cloture, which limits debate. For most bills it takes 60 of the 100 senators. So a bill can have more than half the Senate behind it and still get stuck. That is what we call gridlock.' },
      { ask: 'Do you really talk all night?', tell: 'Rarely. These days, just showing that 60 votes are not there is often enough to stall a bill. If you ever do give a long speech, bring water and a real point. Listeners forgive length. They do not forgive fog.' }
    ]
  },
  'lucia-marchetti': {
    job: 'Impeachment trials',
    welcome: 'Welcome. Some days here are about bills. A few are about something heavier: judging whether a leader has broken the public’s trust.',
    topics: [
      { ask: 'What is an impeachment trial?', tell: 'Impeach means to formally accuse an official of serious wrongdoing. Only the House can do that. Then the Senate holds the trial. If two thirds of the senators present vote guilty, the official is removed from office.' },
      { ask: 'What is the Senate’s part like?', tell: 'Quiet and serious. Senators take a special oath to be fair. We listen, and we send our questions in writing. If the President is on trial, the Chief Justice of the United States runs it.' },
      { ask: 'How should a person prepare for that?', tell: 'Remember that the job belongs to the people, not to the person holding it. Hear all the facts before you decide, even when your friends already have. The tide will pull at you. Know where your feet are.' }
    ]
  }
};

/** Staff in the four House side rooms: their own job, then one true gameplay tip. */
export const staffTips: Record<'west-caucus' | 'east-caucus' | 'west-cloakroom' | 'east-cloakroom', { speaker: string; text: string }> = {
  'west-caucus': {
    speaker: 'CAUCUS RESEARCHER',
    text: 'I read long reports and turn them into one page a busy member can use. Here is a tip from my desk: every member’s question is drawn at random. You cannot guess what is coming, so study a little of everything.'
  },
  'east-caucus': {
    speaker: 'DISTRICT AIDE',
    text: 'I help people back home when a letter or a form goes missing. I learn from every mix-up, and you can too. If you miss a question, the right answer is shown. Read it slowly before you try again.'
  },
  'west-cloakroom': {
    speaker: 'CLOAKROOM STAFFER',
    text: 'I tell members when votes are coming, and I know who likes which snack. Stuck on hard questions? Buy a Talking Points Memo in the shop. It turns a typed question into choices, or takes away some wrong choices.'
  },
  'east-cloakroom': {
    speaker: 'MESSAGE BOARD INTERN',
    text: 'I pass along messages, answer phones, and learn how this place works. I also know a bargain. A Notebook question in the shop costs less than one correct answer earns you. Spend a little and fill those pages!'
  }
};

/** The player's new assistant, right after the first win. */
export const scoutIntro: string[] = [
  'Representative! You won your first vote! I am your new assistant. I have two pens, a building map, and a granola bar we can share. I start today, if that is all right.',
  'Members of Congress do not work alone. Staff like me read bills, answer mail, plan the day, and help people back home. You make the decisions. We make sure you are ready to make them.',
  'Staffers all over this building know useful things. Look in the side rooms and cloakrooms, and later in the Senate. Stop and say hello. A two-minute chat can save you a lot of trouble.'
];

/** Senate staff on the two members with the hardest questions. */
export const senateStaffTips: Record<'augustus-kane' | 'lucia-marchetti', string> = {
  'augustus-kane': 'Senator Kane practices his speeches in here, out loud, to the coats. He always writes the last line first. Be ready, though. Members at the far ends of the Senate ask harder questions, so review your Notebook.',
  'lucia-marchetti': 'Senator Marchetti writes “Who does this help?” at the top of every bill she reads. Reporters love that. Study before you go in, because members at the far ends of the Senate ask harder questions.'
};
