/* What the two caucus room guides say. The rooms mirror each other, so every topic
   has a version for each party with the same shape and about the same length.

   Party positions are paraphrased from each party's own 2024 platform. Platforms are
   rewritten every four years, so review the "positions" topics after the 2028 conventions:
   https://www.presidency.ucsb.edu/documents/2024-democratic-party-platform
   https://www.presidency.ucsb.edu/documents/2024-republican-party-platform */

export type PartyId = 'D' | 'R';
export type GuideId = 'history' | 'positions' | 'cloakroom';
export type GuideTopic = { id: string; label: string; lines: readonly string[]; shared?: string };
export type Guide = { name: string; greeting: string; topics: readonly GuideTopic[] };

export const partyNames: Record<PartyId, string> = { D: 'Democratic', R: 'Republican' };

/* Told word for word in both rooms. */
const howPartiesChanged: GuideTopic = {
  id: 'change',
  label: 'How parties change',
  lines: [
    'A party can keep its name while its ideas and voters change.',
    'In the 1800s, Democrats were strongest in the South, and many of their leaders defended slavery. Republicans were strongest in the North and worked to stop slavery from spreading.',
    'In the 1930s, Democratic President Franklin D. Roosevelt used new government programs to fight the Great Depression. In the 1980s, Republican President Ronald Reagan called for lower taxes and a smaller government.',
    'Over the 1900s, many voters switched sides. By the end of the century, Republicans were stronger in much of the South, and Democrats were stronger in much of the Northeast.'
  ]
};

const together = {
  space: 'Both parties want Americans to return to the Moon and then go on to Mars.',
  jobs: 'In 2018, both parties backed a law that helps pay for career classes in schools. It is called Perkins V. President Trump, a Republican, signed it.',
  veterans: 'In 2022, members of both parties passed the PACT Act. It helps veterans who got sick from smoke and chemicals. President Biden, a Democrat, signed it.'
} as const;

/* Both cloakrooms tell the same story. Sources:
   https://history.house.gov/Blog/2019/June/6-6-cloakroom/ and https://democraticcloakroom.house.gov/about */
const cloakroomGuide = (party: string): Guide => ({
  name: 'CLOAKROOM ATTENDANT',
  greeting: `Welcome to the ${party} cloakroom! Each party has its own cloakroom right next to the House floor. What would you like to know?`,
  topics: [
    {
      id: 'name',
      label: 'Why “cloakroom”?',
      lines: [
        'A cloak is a kind of long coat. In the late 1850s, these rooms were built so members could store their coats, hats, and bags. Their small desks could not hold it all.',
        'In 1908, a new building gave members their own offices. After that, they did not need this space for coats, but the name stuck.'
      ]
    },
    {
      id: 'today',
      label: 'What happens here?',
      lines: [
        'Members come here between votes to rest, make phone calls, and grab a snack.',
        'It is also a good place to talk about bills. The staff help members keep up with what is happening on the House floor.'
      ]
    },
    {
      id: 'votes',
      label: 'How do votes work?',
      lines: [
        'In many House votes, members use a voting card and an electronic machine. They usually get at least 15 minutes to vote.',
        'When there are several votes in a row, the later ones can be much shorter. Some last only two minutes, so members need to stay close by!'
      ]
    }
  ]
});

export const partyGuides: Record<PartyId, Record<GuideId, Guide>> = {
  D: {
    cloakroom: cloakroomGuide('Democratic'),
    history: {
      name: 'PARTY HISTORIAN',
      greeting: 'Welcome to the Democratic caucus room! A caucus is a group of members who meet to plan together. What would you like to know about our party?',
      topics: [
        {
          id: 'start',
          label: 'How it began',
          lines: [
            'The Democratic Party began around 1828. Its members came together to help elect Andrew Jackson as President.',
            'Jackson won that year and became the first Democratic President. Today it is the oldest active political party in the United States.'
          ]
        },
        {
          id: 'symbol',
          label: 'Why a donkey?',
          lines: [
            'In 1828, people who opposed Andrew Jackson called him a donkey to insult him. Jackson liked it! He saw the donkey as strong-willed and used it himself.',
            'In 1870, cartoonist Thomas Nast drew a donkey in a famous cartoon. His drawings helped make it the symbol people know today.'
          ]
        },
        howPartiesChanged
      ]
    },
    positions: {
      name: 'PLATFORM GUIDE',
      greeting: 'A platform is a list of a party’s goals. Here are a few from the 2024 Democratic platform. Pick a topic, then visit the other caucus room and compare!',
      topics: [
        { id: 'space', label: 'Space', lines: ['The Democratic platform says to keep supporting NASA and the International Space Station.', 'It also says to send Americans back to the Moon, and then to Mars.'], shared: together.space },
        { id: 'jobs', label: 'Job training', lines: ['The Democratic platform says to make trade school and community college free.', 'It also supports apprenticeships, where people get paid while they learn a job.'], shared: together.jobs },
        { id: 'veterans', label: 'Veterans', lines: ['Veterans are people who served in the military. The Democratic platform says to fully fund veterans’ health care and improve care for women veterans.', 'It also says no veteran should be homeless.'], shared: together.veterans }
      ]
    }
  },
  R: {
    cloakroom: cloakroomGuide('Republican'),
    history: {
      name: 'PARTY HISTORIAN',
      greeting: 'Welcome to the Republican caucus room! House Republicans call their group a conference. It is where members meet to plan together. What would you like to know about our party?',
      topics: [
        {
          id: 'start',
          label: 'How it began',
          lines: [
            'The Republican Party began in 1854. One of its first meetings was in Ripon, Wisconsin. Its members wanted to stop slavery from spreading to new territories.',
            'In 1860, Abraham Lincoln was elected the first Republican President. The party is also called the GOP, which stands for “Grand Old Party.”'
          ]
        },
        {
          id: 'symbol',
          label: 'Why an elephant?',
          lines: [
            'In 1874, cartoonist Thomas Nast drew an elephant to stand for Republican voters. The cartoon ran in a magazine called Harper’s Weekly.',
            'He kept drawing it, and the idea stuck. Republicans liked the elephant because it is big and strong.'
          ]
        },
        howPartiesChanged
      ]
    },
    positions: {
      name: 'PLATFORM GUIDE',
      greeting: 'A platform is a list of a party’s goals. Here are a few from the 2024 Republican platform. Pick a topic, then visit the other caucus room and compare!',
      topics: [
        { id: 'space', label: 'Space', lines: ['The Republican platform says to work with private space companies and to build things in orbit around Earth.', 'It also says to send Americans back to the Moon, and then to Mars.'], shared: together.space },
        { id: 'jobs', label: 'Job training', lines: ['The Republican platform says to pay for career training programs that are proven to work.', 'It also supports hands-on projects in school and lower-cost choices besides a four-year college.'], shared: together.jobs },
        { id: 'veterans', label: 'Veterans', lines: ['Veterans are people who served in the military. The Republican platform says to give veterans more choices about where they get health care.', 'It also says to give homeless veterans shelter and treatment.'], shared: together.veterans }
      ]
    }
  }
};
