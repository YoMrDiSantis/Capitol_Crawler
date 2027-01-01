<script lang="ts">
  import { onMount } from 'svelte';
  import EncounterPanel from './EncounterPanel.svelte';
  import CommitteeDungeon from './CommitteeDungeon.svelte';
  import { committeeChangesToPass } from './committee-members';
  import CommitteeAmbush from './CommitteeAmbush.svelte';
  import ScoutTraining from './ScoutTraining.svelte';
  import BillScroll from './BillScroll.svelte';
  import HousePassage from './HousePassage.svelte';
   import BenTutorial from './BenTutorial.svelte';
   import BenReview from './BenReview.svelte';
   import CarOwner from './CarOwner.svelte';
   import CheaterCertificate from './CheaterCertificate.svelte';
   import FilibusterIntro from './FilibusterIntro.svelte';
   import FilibusterGauntlet from './FilibusterGauntlet.svelte';
  import SenateHold from './SenateHold.svelte';
  import ClotureTransition from './ClotureTransition.svelte';
  import WhiteHouse from './WhiteHouse.svelte';
  import OvalOffice from './OvalOffice.svelte';
  import OvalOfficeRoom from './OvalOfficeRoom.svelte';
  import { holdToWalk } from './hold-to-walk';
  import MusicToggle from './MusicToggle.svelte';
  import type { LedgerLine, LedgerStep } from './CampaignLedger.svelte';
  import BillCelebration from './BillCelebration.svelte';
  import VetoOverride from './VetoOverride.svelte';
  import OverrideFinale from './OverrideFinale.svelte';
  import DcMap from './DcMap.svelte';
  import CompletionCertificate from './CompletionCertificate.svelte';
  import CharacterCreation from './CharacterCreation.svelte';
  import RepresentativeLookup from './RepresentativeLookup.svelte';
  import ScoutLeader from './ScoutLeader.svelte';
  import AssetCredits from './AssetCredits.svelte';
  import TouristEncounters from './TouristEncounters.svelte';
  import DcNightAlternates from './DcNightAlternates.svelte';
  import WashingtonGhost from './WashingtonGhost.svelte';
  import LincolnGhost from './LincolnGhost.svelte';
  import StudentProfile from './StudentProfile.svelte';
  import RotundaHub from './RotundaHub.svelte';
  import RotundaMap from './RotundaMap.svelte';
  import OfficeDoorNotice from './OfficeDoorNotice.svelte';
  import SenateMap from './SenateMap.svelte';
  import MapRoom from './MapRoom.svelte';
  import ArchiveBasement from './ArchiveBasement.svelte';
  import LeadershipOffice from './LeadershipOffice.svelte';
  import SubwayOvertimeMap from './SubwayOvertimeMap.svelte';
   import DcOverworld from './DcOverworld.svelte';
   import LandmarkCard from './LandmarkCard.svelte';
  import RotundaShop, { type Inventory, type PowerUpId } from './RotundaShop.svelte';
   import Notebook from './Notebook.svelte';
   import TitleScreen from './TitleScreen.svelte';
   import World from './World.svelte';
   import { defaultHouseLayout, HOUSE_LAYOUT_KEY, loadHouseLayout, type HouseLayout } from './house-layout';
  import AboutPage from './AboutPage.svelte';
  import PrivacyPage from './PrivacyPage.svelte';
  import { route } from './route.svelte';
  import { civicsQuestionById, civicsStudyNotes, type CivicsCategory } from './civics-questions';
  import { isSupportedDynamicQuestion, jurisdictionByCode } from './jurisdictions';
  import { isCorrectCivicsAnswer, validateSupportedDynamicAnswer } from './civics-validation';
  import { dynamicAnswerSummary } from './dynamic-answers';
  import { districtsForZip } from './zip-lookup';
  import { applyHouseVoteLedger, encounterModeFor, encounters, generateHouseVoteLedger, houseQuestionBank, houseStart, requiredVotes, senateEncounters, senateQuestionBank, type Encounter, type HouseVoteLedger } from './game';
  import { easyModePenalty, answerReward, findReward, questionsPerFreeMemo, shopPrices, shopQuestionIds } from './economy';
  import LossScreen from './LossScreen.svelte';
  import RogueQuestion from './RogueQuestion.svelte';

   type Save = {
    version: 28; playerX: number; playerY: number; votes: number; influence: number; completed: string[]; locked: string[];
      committeeStatus: string; committeeAmendments: string[]; encounteredQuestionIds: number[]; correctQuestionIds: number[]; notebookQuestionIds: number[]; notebookSources: Record<number, string>; touristClaims: string[]; delNotebookCountAtContact: number | null; committeeQuestionIds: number[]; filibusterQuestionIds: number[]; filibusterIntroSeen?: boolean; overtimeQuestionIds: number[]; ovalOfficeQuestionIds: number[]; attempts: Record<string, number>; scoutedLeaders: string[]; archiveBriefingRecovered: boolean; priyaBriefcaseRecovered: boolean; abbonizioOfficeClosed?: boolean; abbonizioMet?: boolean; billChosen?: boolean; influenceEarned?: number; easyMode?: boolean; scoutTrainingSeen?: boolean; houseLedger: HouseVoteLedger; inventory: Inventory; housePassageSeen: boolean; benTutorialComplete: boolean; senateVotes: number; senateCompleted: string[]; senateLocked: string[]; senateAttempts: Record<string, number>; filibusterResolved: boolean; resolvedHolds: string[]; gridlock: boolean; rogueNodes: number[]; bossAttempts: string[]; whiteHouseUnlocked: boolean; presidentAlignment: 'ally' | 'opposition'; billBecameLaw: boolean; scoreLocked: boolean; overrideActive: boolean; jurisdictionCode: string; zip?: string; minutes: number; completionMinutes: number | null; ovalOfficeAccuracyBonus: number; washingtonGhostComplete: boolean; lincolnGhostComplete: boolean; ghostWhispers: string[]; seenVocabulary: string[]; vocabularyEasterEggSeen: boolean; playerName: string; playerFirstName: string; playerLastName: string; playerPresentation: 'female' | 'male'; playerSkinTone: string; playerParty: 'D' | 'R'; completionRoute: 'signed' | 'override'; duncanFound: boolean; cheated?: boolean; ovalIntroSeen?: boolean;
  };
   const SAVE_KEY = 'capitol-hill-crawler-save-v28';
  const CERTIFICATE_KEY = 'capitol-hill-crawler-last-completion-v1';
  // Set the first time a campaign is lost on this browser. It opens Easy Mode for good.
  const EASY_KEY = 'capitol-hill-crawler-easy-mode-v1';
  type CompletionRecord = { playerName: string; route: 'signed' | 'override'; houseVotes: number; senateVotes: number; notebookEntries: number; influence: number; score: number; cheated?: boolean; easy?: boolean };

  let screen = $state<'title' | 'game' | 'rotunda' | 'senate' | 'archive' | 'office' | 'subway' | 'whiteHouse' | 'ovalRoom' | 'dc'>('title');
  let playerX = $state(houseStart.x);
  let playerY = $state(houseStart.y);
  let votes = $state(0);
  let influence = $state(0);
  /** Everything earned this campaign. The score uses this, so spending never costs points. */
  let influenceEarned = $state(0);
  let easyMode = $state(false);
  let easyUnlocked = $state(false);
  let lossOpen = $state(false);
  let rogueNodeOpen = $state<number | null>(null);
  let completed = $state<string[]>([]);
  let locked = $state<string[]>([]);
  let committeeStatus = $state('Not started');
  let committeeAmendments = $state<string[]>([]);
  let committeeOpen = $state(false);
  let committeeAmbushOpen = $state(false);
  let committeeAmbushQuestionId = $state<number | null>(null);
  let committeeEased = $state(false);
  let billScrollOpen = $state(false);
  let housePassageSeen = $state(false);
  let housePassageOpen = $state(false);
  let benTutorialComplete = $state(false);
  let benTutorialOpen = $state(false);
  /** True once the player has said yes to the newspaper clipping at the Bill Scroll. */
  let billChosen = $state(false);
  let benReviewOpen = $state(false);
  let carOwnerOpen = $state(false);
  // Set by the code word at the blue car in D.C. It opens every door and voids the final score.
  let cheated = $state(false);
  let senateVotes = $state(0);
  let senatePlayerX = $state(3100);
  let senatePlayerY = $state(920);
  let senateCompleted = $state<string[]>([]);
  let senateLocked = $state<string[]>([]);
  let senateAttempts = $state<Record<string, number>>({});
   let filibusterOpen = $state(false);
   let filibusterIntroSeen = $state(false);
  let filibusterResolved = $state(false);
  let gridlock = $state(false);
  let rogueNodes = $state<number[]>([]);
  let bossAttempts = $state<string[]>([]);
  let clotureOpen = $state(false);
  let whiteHouseUnlocked = $state(false);
  let ovalOfficeOpen = $state(false);
  let ovalIntroSeen = $state(false);
  let cameFromOval = $state(false);
  let presidentAlignment = $state<'ally' | 'opposition'>(Math.random() < .5 ? 'ally' : 'opposition');
  let billBecameLaw = $state(false);
  let scoreLocked = $state(false);
  let overrideActive = $state(false);
  let celebrationOpen = $state(false);
  let overrideOpen = $state(false);
  let overrideFinaleOpen = $state(false);
  let jurisdictionCode = $state('');
  // Optional. Narrows question 29 from the whole delegation to the student's own district. Resolved
  // against a table bundled with the app, so it never leaves the device.
  let zip = $state('');
  let zipDistricts = $state<number[] | null>(null);
  let profileOpen = $state(false);
  let nightAlternatesOpen = $state(false);
  let afterHours = $state(false);
  let pendingQuestionIds: Record<string, number> = {};
  let washingtonGhostOpen = $state(false);
  let lincolnGhostOpen = $state(false);
  let washingtonGhostComplete = $state(false);
  let lincolnGhostComplete = $state(false);
  let ghostWhispers = $state<string[]>([]);
  let seenVocabulary = $state<string[]>([]);
  let vocabularyEasterEggSeen = $state(false);
  let playerName = $state('Representative');
  let playerFirstName = $state('');
  let playerLastName = $state('');
  let playerPresentation = $state<'female' | 'male'>('female');
  let playerSkinTone = $state('#d8a57c');
  let playerParty = $state<'D' | 'R'>('D');
  let characterCreationOpen = $state(false);
  let representativeLookupOpen = $state(false);
  let assetCreditsOpen = $state(false);
  let mapRoom = $state<{ roomId: 'west-cloakroom' | 'east-cloakroom' | 'west-caucus' | 'east-caucus'; title: string; description: string; source: string } | null>(null);
  let houseInteractionBlocked = $state(false);
  let scoutedLeaders = $state<string[]>([]);
  let scoutLeaderId = $state<'augustus-kane' | 'lucia-marchetti' | null>(null);
  let scoutTrainingOpen = $state(false);
  let scoutTrainingSeen = $state(false);
  let wrenWasFirstMeeting = $state(false);
  let touristClaims = $state<string[]>([]);
   let touristPanelOpen = $state(false);
   let touristVisitorName = $state('');
   let landmarkCard = $state<string | null>(null);
  let houseContactOpen = $state(false);
  let archiveBriefingRecovered = $state(false);
  let priyaBriefcaseRecovered = $state(false);
  /** Her office opens only after the player has met Sen. Abbonizio on the Senate floor. */
  let abbonizioMet = $state(false);
  let officeDoorNotice = $state(false);
  let abbonizioOfficeClosed = $state(false);
  let delNotebookCountAtContact = $state<number | null>(null);
  let completionRoute = $state<'signed' | 'override'>('signed');
  let certificateOpen = $state(false);
  let duncanFound = $state(false);
  let completionMinutes = $state<number | null>(null);
  let ovalOfficeAccuracyBonus = $state(0);
  let lastCompletion = $state<CompletionRecord | null>(null);
  let resolvedHolds = $state<string[]>([]);
  let activeHoldId = $state<string | null>(null);
  let corinneHoldQuestionId = $state<number | null>(null);
  let activeLevel = $state<'house' | 'senate'>('house');
  let shopOpen = $state(false);
  let notebookTab = $state<'entries' | 'vocabulary'>('entries');
  let inventory = $state<Inventory>({ coffee: 0, memo: 0, hearingAid: 0, superPac: 0 });
   let active = $state<Encounter | null>(null);
   let activeQuestionId = $state<number | null>(null);
   let activeQuestionData = $state<import('./civics-questions').CivicsQuestion | null>(null);
  let attempts = $state<Record<string, number>>({});
  let encounteredQuestionIds = $state<number[]>([]);
  let correctQuestionIds = $state<number[]>([]);
  let notebookQuestionIds = $state<number[]>([]);
  let notebookSources = $state<Record<number, string>>({});
  let questionsBought = $derived(Object.values(notebookSources).filter((source) => source === 'Rotunda Shop').length);
  let committeeQuestionIds = $state<number[]>([]);
  let filibusterQuestionIds = $state<number[]>([]);
  let overtimeQuestionIds = $state<number[]>([]);
  let ovalOfficeQuestionIds = $state<number[]>([]);
  let minutes = $state(8 * 60);
  let houseLedger = $state<HouseVoteLedger>(generateHouseVoteLedger());
  let notebookOpen = $state(false);
   let focusedNotebookEntryIds = $state<number[]>([]);
  let announcement = $state('');
   let studyNotice = $state<{ questionId: number; question: string; answer: string; stepsRemaining: number; questionIds?: number[] } | null>(null);
  let hasSave = $state(false);
   let showBrief = $state(true);
   let houseLayout = $state<HouseLayout>(defaultHouseLayout);
   let buildMode = $state(false);

  let notes = $derived(civicsQuestionIds(notebookQuestionIds).map((id) => {
    const question = civicsQuestionById.get(id)!;
    // Dynamic questions store USCIS proctor boilerplate as their accepted answer, so the Notebook
    // shows the resolved current answer, or a short note when there is none, instead of "Answers will vary."
    const currentAnswer = dynamicAnswerSummary(question, jurisdictionCode, zipDistricts ?? undefined);
    const answers = currentAnswer ? [currentAnswer] : question.dynamic ? ['This answer changes over time. Ask your teacher who it is now.'] : question.acceptedAnswers;
    return { id, category: question.category as CivicsCategory, title: question.prompt, source: notebookSources[id] ?? 'Study find', answers, studyNote: civicsStudyNotes[id] };
  }));
  let whiteHouseOpen = $derived(whiteHouseUnlocked || cheated);
  let overrideReady = $derived(overrideActive && (cheated || (votes >= 290 && senateVotes >= 67)));
  let benNextStep = $derived(
    billBecameLaw ? 'Your bill is law. Explore Washington, fill your Notebook, or lock in your final score.'
    : overrideActive ? 'The President vetoed the bill. Congress can still make it law with two-thirds of each chamber: 290 votes in the House and 67 in the Senate.'
    : whiteHouseUnlocked ? 'The Senate is behind you. Go to the White House and meet the President in the Oval Office.'
    : votes >= requiredVotes ? `The House passed your bill. Cross the Rotunda to the Senate. You have ${senateVotes} of the 60 votes you need there.`
    : !completed.includes('wren-castellano') && !locked.includes('wren-castellano') ? 'Start on the House floor with Representative Wren Castellano. Look for the gold circle, or follow the gold arrow. She remembers being new, and she will give you a fair hearing.'
    : `Keep talking to members on the House floor. You have ${votes} of the 218 votes you need.`
  );
  let progress = $derived(Math.min(100, Math.round(votes / requiredVotes * 100)));
   let activeQuestion = $derived(activeQuestionData ?? (activeQuestionId === null ? null : civicsQuestionById.get(activeQuestionId) ?? null));
  let activeDynamicAnswer = $derived(activeQuestion ? dynamicAnswerSummary(activeQuestion, jurisdictionCode, zipDistricts ?? undefined) : null);
  let houseEncounters = $derived(applyHouseVoteLedger(houseLedger));
  function partyAdjustedEncounter(encounter: Encounter, question?: import('./civics-questions').CivicsQuestion | null) {
    const party = encounter.polarization < 50 ? 'D' : encounter.polarization > 50 ? 'R' : 'I';
    let mode = encounterModeFor(encounter.polarization, playerParty);
    // A multiple-choice option list is built from the question's stored accepted answer, which for
    // a dynamic question is USCIS proctor boilerplate rather than a name. Ask these open-response,
    // which is also how "name your representative" is asked in the real interview.
    if (easyMode) mode = 'multiple';
    else if (question?.dynamic && (mode === 'multiple' || mode === 'matrix')) mode = 'short';
    return { ...encounter, affiliation: `${party}-${encounter.affiliation.split('-')[1]}`, mode };
  }
  let alignedHouseEncounters = $derived(houseEncounters.map((encounter) => partyAdjustedEncounter(encounter)));
  let alignedSenateEncounters = $derived(senateEncounters.map((encounter) => partyAdjustedEncounter(encounter)));
  // A chamber is lost once its remaining members cannot bring the bill to the votes it needs.
  let lostChamber = $derived.by((): 'House' | 'Senate' | null => {
    if (easyMode || cheated || overrideActive || billBecameLaw || whiteHouseUnlocked) return null;
    if (votes < requiredVotes) {
      const open = houseEncounters.filter((encounter) => !completed.includes(encounter.id) && !locked.includes(encounter.id)).reduce((total, encounter) => total + encounter.votes, 0);
      const markup = committeeStatus.startsWith('Markup passed') || committeeStatus.startsWith('Markup incomplete') || votes + open < 175 ? 0 : houseLedger.committeeVotes;
      return votes + open + markup < requiredVotes ? 'House' : null;
    }
    const open = senateEncounters.filter((encounter) => !['augustus-kane', 'lucia-marchetti'].includes(encounter.id) && !senateCompleted.includes(encounter.id) && !senateLocked.includes(encounter.id)).reduce((total, encounter) => total + encounter.votes, 0);
    return !filibusterResolved && senateVotes + open < 50 ? 'Senate' : null;
  });
  let speedBonus = $derived(completionMinutes === null ? 0 : completionMinutes <= 4320 ? 2000 : completionMinutes <= 5760 ? 1000 : 0);
  let correctAnswerPoints = $derived(correctQuestionIds.length * 25);
  let notebookEntryPoints = $derived(notes.length * 10);
  let finalScore = $derived(2000 + correctAnswerPoints + notebookEntryPoints + ovalOfficeAccuracyBonus + (notes.length === 128 ? 2000 : 0) + speedBonus + Math.min(3200, influenceEarned) - (easyMode ? easyModePenalty : 0));
  // The Campaign Ledger in the Oval Office shows the same score as it builds, before the bill is law.
  let ledgerLines = $derived<LedgerLine[]>([
    { label: 'Bill becomes law', points: billBecameLaw ? 2000 : 0, note: billBecameLaw ? 'Earned' : 'Worth 2,000' },
    { label: 'Correct answers', points: correctAnswerPoints, note: `${correctQuestionIds.length} right, 25 points each` },
    { label: 'Notebook entries', points: notebookEntryPoints, note: `${notes.length} of 128, 10 points each` },
    { label: 'Full Notebook', points: notes.length === 128 ? 2000 : 0, note: notes.length === 128 ? 'All 128 found' : 'Find all 128 for 2,000' },
    { label: 'INF earned', points: Math.min(3200, influenceEarned), note: 'Spending never lowers this' },
    { label: 'Speed bonus', points: speedBonus, note: completionMinutes !== null ? 'Set when the bill became law' : minutes <= 4320 ? 'Worth 2,000 if it becomes law now' : minutes <= 5760 ? 'Worth 1,000 if it becomes law now' : 'Time has run out' },
    { label: 'Oval Office accuracy', points: ovalOfficeAccuracyBonus, note: 'Up to 800 for a quick finish' },
    ...(easyMode && billBecameLaw ? [{ label: 'Easy Mode', points: -easyModePenalty, note: 'Taken off at the end' }] : [])
  ]);
  let ledgerScore = $derived(scoreLocked && lastCompletion ? lastCompletion.score : ledgerLines.reduce((total, line) => total + line.points, 0));
  let ledgerSteps = $derived<LedgerStep[]>([
    { label: 'Pass the House', note: `${votes} votes · ${requiredVotes} needed`, done: votes >= requiredVotes },
    { label: 'Committee changes', note: committeeAmendments.length ? committeeAmendments.join(', ') : 'None added to the bill', done: committeeAmendments.length > 0 },
    { label: 'Clear the Senate', note: `${senateVotes} votes`, done: whiteHouseUnlocked },
    ...(overrideActive || completionRoute === 'override' ? [{ label: 'Override the veto', note: `House ${votes} of 290 · Senate ${senateVotes} of 67`, done: billBecameLaw }] : []),
    { label: 'Make it law', note: billBecameLaw ? completionRoute === 'override' ? 'Passed over a veto' : 'Signed by the President' : overrideActive ? 'Vetoed for now' : 'Meet with the President', done: billBecameLaw },
    { label: 'Fill the Notebook', note: `${notes.length} of 128 entries`, done: notes.length === 128 }
  ]);

   onMount(holdToWalk);

   onMount(() => {
     hasSave = Boolean(localStorage.getItem(SAVE_KEY));
     easyUnlocked = localStorage.getItem(EASY_KEY) === 'yes';
     try { lastCompletion = JSON.parse(localStorage.getItem(CERTIFICATE_KEY) ?? 'null') as CompletionRecord | null; } catch { lastCompletion = null; }
     try {
      houseLayout = loadHouseLayout(localStorage);
     } catch { houseLayout = defaultHouseLayout; }
   });

   function updateHouseLayout(layout: HouseLayout) {
     houseLayout = layout;
     localStorage.setItem(HOUSE_LAYOUT_KEY, JSON.stringify(layout));
   }

  function save() {
    const data: Save = { version: 28, playerX, playerY, votes, influence, completed, locked, committeeStatus, committeeAmendments, encounteredQuestionIds, correctQuestionIds, notebookQuestionIds, notebookSources, touristClaims, delNotebookCountAtContact, committeeQuestionIds, filibusterQuestionIds, filibusterIntroSeen, overtimeQuestionIds, ovalOfficeQuestionIds, attempts, scoutedLeaders, archiveBriefingRecovered, priyaBriefcaseRecovered, abbonizioOfficeClosed, abbonizioMet, billChosen, influenceEarned, easyMode, scoutTrainingSeen, houseLedger, inventory, housePassageSeen, benTutorialComplete, senateVotes, senateCompleted, senateLocked, senateAttempts, filibusterResolved, resolvedHolds, gridlock, rogueNodes, bossAttempts, whiteHouseUnlocked, presidentAlignment, billBecameLaw, scoreLocked, overrideActive, jurisdictionCode, zip, minutes, completionMinutes, ovalOfficeAccuracyBonus, washingtonGhostComplete, lincolnGhostComplete, ghostWhispers, seenVocabulary, vocabularyEasterEggSeen, playerName, playerFirstName, playerLastName, playerPresentation, playerSkinTone, playerParty, completionRoute, duncanFound, cheated, ovalIntroSeen };
    localStorage.setItem(SAVE_KEY, JSON.stringify(data));
    hasSave = true;
  }

  function newGame(easy = false) {
    easyMode = easy;
    playerX = houseStart.x; playerY = houseStart.y; votes = 0; influence = 0; completed = []; locked = []; committeeStatus = 'Not started'; committeeAmendments = []; committeeOpen = false; committeeAmbushOpen = false; committeeAmbushQuestionId = null; committeeEased = false; inventory = { coffee: 0, memo: 0, hearingAid: 0, superPac: 0 }; houseLedger = generateHouseVoteLedger(); housePassageSeen = false; housePassageOpen = false; benTutorialComplete = false; benTutorialOpen = false; senateVotes = 0; senateCompleted = []; senateLocked = []; senateAttempts = {}; filibusterIntroSeen = false; filibusterResolved = false; resolvedHolds = []; gridlock = false; rogueNodes = []; bossAttempts = []; whiteHouseUnlocked = false; presidentAlignment = easy || Math.random() < .5 ? 'ally' : 'opposition'; billBecameLaw = false; scoreLocked = false; overrideActive = false; jurisdictionCode = ''; zip = ''; zipDistricts = null; profileOpen = true;
    pendingQuestionIds = {}; delNotebookCountAtContact = null;
    attempts = {}; influenceEarned = 0; lossOpen = false; rogueNodeOpen = null; scoutTrainingSeen = false; wrenWasFirstMeeting = false; afterHours = false; scoutedLeaders = []; touristClaims = []; archiveBriefingRecovered = false; priyaBriefcaseRecovered = false; abbonizioOfficeClosed = false; abbonizioMet = false; officeDoorNotice = false; billChosen = false; encounteredQuestionIds = []; correctQuestionIds = []; notebookQuestionIds = []; notebookSources = {}; committeeQuestionIds = []; filibusterQuestionIds = []; overtimeQuestionIds = []; ovalOfficeQuestionIds = []; activeQuestionId = null; corinneHoldQuestionId = null; minutes = 8 * 60; completionMinutes = null; ovalOfficeAccuracyBonus = 0; washingtonGhostComplete = false; lincolnGhostComplete = false; ghostWhispers = []; seenVocabulary = []; vocabularyEasterEggSeen = false; playerName = 'Representative'; playerFirstName = ''; playerLastName = ''; playerParty = 'D'; completionRoute = 'signed'; duncanFound = false; cheated = false; ovalIntroSeen = false; cameFromOval = false;
    screen = 'rotunda'; showBrief = false; characterCreationOpen = true; save();
  }

  /** After a loss the player keeps their name, profile and Notebook, and starts again on the House floor. */
  function retryCampaign(easy: boolean) {
    const kept = { notebookQuestionIds, notebookSources, touristClaims, duncanFound, washingtonGhostComplete, lincolnGhostComplete, ghostWhispers, seenVocabulary, vocabularyEasterEggSeen, playerName, playerFirstName, playerLastName, playerPresentation, playerSkinTone, playerParty, jurisdictionCode, zip };
    newGame(easy);
    ({ notebookQuestionIds, notebookSources, touristClaims, duncanFound, washingtonGhostComplete, lincolnGhostComplete, ghostWhispers, seenVocabulary, vocabularyEasterEggSeen, playerName, playerFirstName, playerLastName, playerPresentation, playerSkinTone, playerParty, jurisdictionCode, zip } = kept);
    void refreshZipDistricts();
    characterCreationOpen = false; profileOpen = false; benTutorialComplete = true; billChosen = true;
    enterHouse();
    announcement = easy ? 'Easy Mode is on. Every question is multiple choice.' : 'A new campaign begins. Your Notebook came with you.';
    save();
  }

  function checkForLoss() {
    if (!lostChamber) return;
    localStorage.setItem(EASY_KEY, 'yes');
    easyUnlocked = true;
    lossOpen = true;
  }

  function earnInfluence(amount: number) {
    influence += amount;
    influenceEarned += amount;
  }

  function continueGame() {
    try {
      const data = JSON.parse(localStorage.getItem(SAVE_KEY) ?? '') as Save;
      if (data.version !== 28) return newGame();
      ({ playerX, playerY, votes, influence, completed, locked, committeeStatus, committeeAmendments, encounteredQuestionIds, correctQuestionIds, notebookQuestionIds, notebookSources, touristClaims, delNotebookCountAtContact, committeeQuestionIds, filibusterQuestionIds, overtimeQuestionIds, ovalOfficeQuestionIds, attempts, scoutedLeaders, archiveBriefingRecovered, priyaBriefcaseRecovered, houseLedger, inventory, housePassageSeen, benTutorialComplete, senateVotes, senateCompleted, senateLocked, senateAttempts, filibusterResolved, resolvedHolds, gridlock, rogueNodes, bossAttempts, whiteHouseUnlocked, presidentAlignment, billBecameLaw, scoreLocked, overrideActive, jurisdictionCode, minutes, completionMinutes, ovalOfficeAccuracyBonus, washingtonGhostComplete, lincolnGhostComplete, ghostWhispers, seenVocabulary, vocabularyEasterEggSeen, playerName, playerFirstName, playerLastName, playerPresentation, playerSkinTone, playerParty, completionRoute, duncanFound } = data);
      abbonizioOfficeClosed = data.abbonizioOfficeClosed ?? false;
      abbonizioMet = data.abbonizioMet ?? (priyaBriefcaseRecovered || resolvedHolds.includes('priya-okafor-lin'));
      billChosen = data.billChosen ?? benTutorialComplete;
      officeDoorNotice = false;
      filibusterIntroSeen = data.filibusterIntroSeen ?? false;
      cheated = data.cheated ?? false;
      ovalIntroSeen = data.ovalIntroSeen ?? false;
      cameFromOval = false;
      pendingQuestionIds = {};
      influenceEarned = data.influenceEarned ?? influence;
      easyMode = data.easyMode ?? false;
      scoutTrainingSeen = data.scoutTrainingSeen ?? completed.length > 0;
      lossOpen = false;
      rogueNodeOpen = null;
      // Added after v28 shipped, so it is read defensively rather than bumping the save version
      // and wiping every campaign in progress.
      zip = data.zip ?? '';
      void refreshZipDistricts();
      committeeOpen = false;
      committeeAmbushOpen = committeeStatus === 'Markup interrupted' && committeeQuestionIds[0] !== undefined;
      committeeAmbushQuestionId = committeeAmbushOpen ? committeeQuestionIds[0] : null;
      committeeEased = false;
      screen = 'rotunda';
      showBrief = false;
      // Bring back the Senate step a page reload interrupted, or the White House would never open.
      filibusterOpen = !filibusterResolved && !whiteHouseUnlocked && senateVotes >= 50 && filibusterQuestionIds.length === 5;
      clotureOpen = filibusterResolved && !gridlock && !whiteHouseUnlocked;
      checkForLoss();
    } catch { newGame(); }
  }

  function civicsQuestionIds(ids: number[]) {
    return ids.filter((id) => civicsQuestionById.has(id));
  }

  /**
   * Draws random questions that have not been asked yet in this chamber. When too few are left,
   * the whole bank goes back in the hat.
   */
  function drawQuestions(bank: number[], count: number, fixedAnswersOnly = false) {
    const eligible = bank.filter(fixedAnswersOnly || easyMode ? isEligibleFixedAnswerQuestion : isEligibleLiveQuestion);
    let drawn = shuffleQuestions(eligible.filter((id) => !encounteredQuestionIds.includes(id))).slice(0, count);
    if (drawn.length < count) {
      encounteredQuestionIds = encounteredQuestionIds.filter((id) => !bank.includes(id));
      drawn = [...drawn, ...shuffleQuestions(eligible.filter((id) => !drawn.includes(id))).slice(0, count - drawn.length)];
    }
    encounteredQuestionIds = [...encounteredQuestionIds, ...drawn];
    return drawn;
  }

  function isEligibleLiveQuestion(id: number) {
    const question = civicsQuestionById.get(id);
    return Boolean(question && (!question.dynamic || isSupportedDynamicQuestion(id, jurisdictionCode)));
  }

  /**
   * Committee and the Oval Office ask multiple-choice questions and grade without the dynamic
   * resolver, so a current-officeholder question cannot be answered correctly there. Those
   * questions are asked on the House floor, which is open-response and has the resolver.
   */
  function isEligibleFixedAnswerQuestion(id: number) {
    return isEligibleLiveQuestion(id) && !civicsQuestionById.get(id)?.dynamic;
  }

  function shuffleQuestions(ids: number[]) {
    const shuffled = [...ids];
    for (let index = shuffled.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(Math.random() * (index + 1));
      [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
    }
    return shuffled;
  }

  function beginEncounter(encounter: Encounter) {
    if (screen === 'game') activeLevel = 'house';
    if (encounter.id === 'del-ashworth' && delNotebookCountAtContact === null) delNotebookCountAtContact = notebookQuestionIds.length;
    if (activeLevel === 'senate' && isHoldLeader(encounter.id) && !resolvedHolds.includes(encounter.id)) {
      if (encounter.id === 'corinne-vasquez' && corinneHoldQuestionId === null) {
        corinneHoldQuestionId = drawQuestions(senateQuestionBank, 1, true)[0];
      }
      activeHoldId = encounter.id;
      if (encounter.id === 'priya-okafor-lin' && !abbonizioMet) { abbonizioMet = true; save(); }
      return;
    }
    openEncounter(encounter);
  }
  function openEncounter(encounter: Encounter) {
    // Leaving a conversation does not swap the question: this member asks the same one next time.
    const questionId = pendingQuestionIds[encounter.id] ?? drawQuestions(activeLevel === 'house' ? houseQuestionBank : senateQuestionBank, 1)[0];
    pendingQuestionIds[encounter.id] = questionId;
    activeQuestionId = questionId;
    activeQuestionData = civicsQuestionById.get(questionId) ?? null;
    active = partyAdjustedEncounter(encounter, activeQuestionData);
  }
  function startHouseEncounter(encounter: Encounter) {
    // Keep the House path independent from Senate Holds, Overtime, and any stale
    // active-level state saved during a previous map transition.
    activeLevel = 'house';
    if (encounter.id === 'wren-castellano' && completed.length === 0 && !scoutTrainingSeen) wrenWasFirstMeeting = true;
    openEncounter(encounter);
    houseContactOpen = false;
    announcement = `Opening ${encounter.name}'s encounter.`;
  }

  function beginNightAlternate(id: string) {
    const encounter = houseEncounters.find((item) => item.id === id);
    nightAlternatesOpen = false;
    if (!encounter || completed.includes(id)) return;
    activeLevel = 'house';
    afterHours = true;
    beginEncounter(encounter);
  }

  function resolveEncounter(correct: boolean) {
    if (!active) return;
    delete pendingQuestionIds[active.id];
    const questionId = activeQuestionId;
    const completedIds = activeLevel === 'house' ? completed : senateCompleted;
    const attemptMap = activeLevel === 'house' ? attempts : senateAttempts;
    if (correct && !completedIds.includes(active.id)) {
      if (activeLevel === 'house') {
        const newVotes = votes + active.votes;
        completed = [...completed, active.id];
        votes = newVotes;
        if (active.id === 'wren-castellano' && wrenWasFirstMeeting && !scoutTrainingSeen) scoutTrainingOpen = true;
        minutes = (minutes + active.votes * 10) % 1440;
        if (newVotes >= 175 && committeeStatus === 'Not started') {
          committeeStatus = 'Markup interrupted';
          // One question is used by Ada's floor interruption; seven distinct
          // questions remain for the self-contained Committee sequence.
          committeeQuestionIds = drawQuestions(houseQuestionBank, 8, true);
          committeeAmbushQuestionId = committeeQuestionIds[0] ?? null;
          committeeAmbushOpen = true;
          announcement = 'An extreme House member stops you as your bill is pulled toward Committee markup.';
        }
      }
      else { senateCompleted = [...senateCompleted, active.id]; senateVotes += active.votes; minutes = (minutes + active.votes * 10) % 1440; }
      earnInfluence(answerReward[active.mode]);
      if (questionId !== null && !correctQuestionIds.includes(questionId)) correctQuestionIds = [...correctQuestionIds, questionId];
      announcement = `${active.name} joined your coalition. ${active.votes} votes secured.`;
    } else if (!correct) {
      const nextAttempt = (attemptMap[active.id] ?? 0) + 1;
      if (activeLevel === 'house') { attempts = { ...attempts, [active.id]: nextAttempt }; if (nextAttempt >= 2 && !overrideActive && !easyMode) locked = [...locked, active.id]; }
      else { senateAttempts = { ...senateAttempts, [active.id]: nextAttempt }; if (nextAttempt >= 2 && !overrideActive && !easyMode) senateLocked = [...senateLocked, active.id]; }
    }
    active = null; activeQuestionId = null; activeQuestionData = null; afterHours = false;
    save();
    if (votes >= requiredVotes && !housePassageSeen) housePassageOpen = true;
    if (activeLevel === 'senate' && senateVotes >= 50 && !filibusterResolved) { filibusterQuestionIds = drawQuestions(senateQuestionBank, 5, true); filibusterIntroSeen = false; filibusterOpen = true; save(); }
    if (activeLevel === 'senate' && senateVotes >= 60 && !whiteHouseUnlocked && !gridlock) clotureOpen = true;
    checkForLoss();
  }

  function skipRepresentativeQuestion() {
    representativeLookupOpen = false;
    if (!activeQuestionId || !active) return;
    const replacement = drawQuestions(activeLevel === 'house' ? houseQuestionBank : senateQuestionBank, 1, true)[0];
    activeQuestionId = replacement;
    pendingQuestionIds[active.id] = replacement;
    activeQuestionData = civicsQuestionById.get(replacement) ?? null;
    announcement = 'The U.S. Representative question was swapped without penalty.';
    save();
  }

  function reset() {
    if (!confirm('Erase your saved campaign and return to the title screen?')) return;
    localStorage.removeItem(SAVE_KEY); hasSave = false; screen = 'title';
  }

  function finishCommittee(result: { approvals: number; amendments: string[] }) {
    const passed = result.approvals >= committeeChangesToPass;
    const award = passed ? houseLedger.committeeVotes : 15;
    votes += award;
    committeeAmendments = result.amendments;
    earnInfluence(result.amendments.length * answerReward.multiple);
    committeeStatus = passed ? `Markup passed · +${award} votes` : `Markup incomplete · +15 votes`;
    committeeOpen = false;
    // Markup returns the player to the known-safe center of the House chamber.
    playerX = houseStart.x;
    playerY = houseStart.y;
    announcement = passed ? `Committee markup passed. ${award} House votes secured.` : 'Committee markup is incomplete. 15 House votes secured.';
    save();
    if (votes >= requiredVotes && !housePassageSeen) housePassageOpen = true;
    checkForLoss();
  }

  function openCommittee() {
    if (committeeStatus !== 'Markup unlocked') return;
    committeeAmbushOpen = false;
    committeeOpen = true;
    announcement = 'The Committee is handling the bill now. Complete its markup before returning to the House floor.';
    save();
  }

  function finishCommitteeAmbush(prepared: boolean, answeredRight: boolean) {
    if (answeredRight) earnInfluence(answerReward.multiple);
    committeeEased = prepared;
    committeeStatus = 'Markup unlocked';
    committeeAmbushOpen = false;
    openCommittee();
  }
  function useHouseZone(zone: string) {
    if (zone === 'rotunda') { screen = 'rotunda'; save(); return; }
    if (zone === 'dc') { screen = 'dc'; save(); return; }
    if (zone === 'committee') {
      if (committeeStatus === 'Not started') {
        if (!cheated) { announcement = 'The Committee door is locked. Reach 175 House votes first.'; return; }
        committeeQuestionIds = drawQuestions(houseQuestionBank, 8, true);
        committeeStatus = 'Markup unlocked';
      }
      openCommittee();
      return;
    }
    const rooms = {
      'west-cloakroom': { roomId: 'west-cloakroom', title: 'Democratic Cloakroom', description: 'House Democrats rest, make calls, and talk here between votes. Ask the attendant how the room got its name.', source: 'West Cloakroom message board' },
      'east-cloakroom': { roomId: 'east-cloakroom', title: 'Republican Cloakroom', description: 'House Republicans rest, make calls, and talk here between votes. Ask the attendant how the room got its name.', source: 'East Cloakroom staff memo' },
      'west-caucus': { roomId: 'west-caucus', title: 'Democratic Caucus Room', description: 'House Democrats meet here to plan together. Ask the historian and the platform guide about the party.', source: 'West Caucus briefing papers' },
      'east-caucus': { roomId: 'east-caucus', title: 'Republican Caucus Room', description: 'House Republicans meet here to plan together. Ask the historian and the platform guide about the party.', source: 'East Caucus study card' }
    } as const;
    mapRoom = rooms[zone as keyof typeof rooms] ?? null;
  }
  function returnFromHouseRoom(roomId: NonNullable<typeof mapRoom>['roomId']) {
    // Each position is on the floor just outside that room's door.
    const exits = {
      'west-cloakroom': { x: 1920, y: 528 },
      'east-cloakroom': { x: 7200, y: 528 },
      'west-caucus': { x: 1296, y: 528 },
      'east-caucus': { x: 7776, y: 528 }
    } as const;
    const exit = exits[roomId];
    playerX = exit.x;
    playerY = exit.y;
    houseInteractionBlocked = false;
    mapRoom = null;
    requestAnimationFrame(() => (document.activeElement as HTMLElement | null)?.blur());
  }

  function buyPowerUp(item: PowerUpId) {
    if (influence < shopPrices[item] || inventory[item] >= (item === 'superPac' ? 2 : 3)) return;
    influence -= shopPrices[item];
    inventory = { ...inventory, [item]: inventory[item] + 1 };
    save();
  }
  function buyNotebookQuestion(questionId: number) {
    if (influence < shopPrices.question || notebookQuestionIds.includes(questionId)) return;
    influence -= shopPrices.question;
    notebookQuestionIds = [...notebookQuestionIds, questionId];
    notebookSources = { ...notebookSources, [questionId]: 'Rotunda Shop' };
    announcement = `Notebook entry added: Question ${questionId}.`;
    if (questionsBought % questionsPerFreeMemo === 0 && inventory.memo < 3) {
      inventory = { ...inventory, memo: inventory.memo + 1 };
      announcement += ' A free Talking Points Memo came with it.';
    }
    save();
  }

  function usePowerUp(item: PowerUpId) {
    if (inventory[item] < 1) return false;
    inventory = { ...inventory, [item]: inventory[item] - 1 };
    save();
    return true;
  }

  function continueToRotunda() {
    housePassageSeen = true;
    housePassageOpen = false;
    screen = 'rotunda';
    announcement = votes >= 290 ? 'The House has secured veto-proof support.' : 'The Senate door is now unlocked in the Rotunda.';
    save();
  }

  function enterSenate() {
    screen = 'senate';
    activeLevel = 'senate';
  }

  function enterHouse() {
    screen = 'game';
    activeLevel = 'house';
    // Always enter the House at an open aisle in the main chamber, never inside a room boundary.
    if (playerX < 350 || playerX > 7000 || playerY < 420 || playerY > 1300) { playerX = houseStart.x; playerY = houseStart.y; }
    showBrief = false;
  }

  function openEveryDoor() {
    cheated = true;
    announcement = 'Every building and room is open. This campaign will not earn a score.';
    save();
  }
  function talkToBen() {
    if (benTutorialComplete) benReviewOpen = true;
    else benTutorialOpen = true;
  }
  function closeBenReview() {
    benReviewOpen = false;
    if (screen === 'game' && !sourceAlreadyCollected('Mr. Ben Venello House-floor guidance')) discoverNotebookEntry('Mr. Ben Venello House-floor guidance');
  }

  /** Ben writes the first entry during his tutorial, so every player sees how the Notebook works. */
  function openFirstNotebookEntry() {
    const id = 2;
    if (!notebookQuestionIds.includes(id)) {
      notebookQuestionIds = [...notebookQuestionIds, id];
      notebookSources = { ...notebookSources, [id]: 'Mr. Ben Venello' };
      save();
    }
    focusedNotebookEntryIds = [id];
    notebookTab = 'entries';
    notebookOpen = true;
  }

  function finishBenTutorial() {
    benTutorialComplete = true;
    benTutorialOpen = false;
    save();
  }

  function finishFilibuster(passed: boolean, correct: number) {
    earnInfluence(correct * answerReward.multiple);
    filibusterOpen = false;
    filibusterResolved = true;
    gridlock = !passed;
    if (!passed) { overtimeQuestionIds = drawQuestions(senateQuestionBank, 10, true); screen = 'subway'; activeLevel = 'senate'; }
    if (passed) clotureOpen = true;
    announcement = passed ? 'Cloture achieved. Your bill is headed to the White House.' : 'The filibuster held. Find a route through the Cloakroom and Subway.';
    save();
  }

  function isHoldLeader(id: string) {
    return ['eleanor-vance', 'corinne-vasquez', 'del-ashworth', 'priya-okafor-lin'].includes(id);
  }

  function resolveHold(result: { resolved: boolean; spent?: number }) {
    if (!activeHoldId || !result.resolved) return;
    if (result.spent) influence -= result.spent;
    resolvedHolds = [...resolvedHolds, activeHoldId];
    if (activeHoldId === 'corinne-vasquez') earnInfluence(answerReward.multiple);
    announcement = 'Hold released. This Senator is now available to meet.';
    activeHoldId = null;
    save();
  }
  function recoverLucianaBriefcase() {
    priyaBriefcaseRecovered = true;
    if (!resolvedHolds.includes('priya-okafor-lin')) resolvedHolds = [...resolvedHolds, 'priya-okafor-lin'];
    if (!notebookQuestionIds.includes(46)) notebookQuestionIds = [...notebookQuestionIds, 46];
    notebookSources = { ...notebookSources, 46: 'Luciana Abbonizio missing briefcase' };
    announcement = 'You recovered Luciana Abbonizio’s missing briefcase and notes. Her Hold is released.';
    save();
  }
  function returnFromOffice() { if (priyaBriefcaseRecovered) abbonizioOfficeClosed = true; screen = 'senate'; activeLevel = 'senate'; save(); }
  function recoverArchiveBriefing() {
    archiveBriefingRecovered = true;
    if (!resolvedHolds.includes('eleanor-vance')) resolvedHolds = [...resolvedHolds, 'eleanor-vance'];
    notebookQuestionIds = notebookQuestionIds.includes(24) ? notebookQuestionIds : [...notebookQuestionIds, 24];
    notebookSources = { ...notebookSources, 24: 'Economic Impact Briefing' };
    announcement = 'You found the Economic Impact Briefing. Sen. Eleanor Vance’s Hold is released.';
    save();
  }
  function returnFromArchive() { screen = 'senate'; activeLevel = 'senate'; }

  function resolveRogueNode(id: number, correct: boolean) {
    if (!correct || rogueNodes.includes(id)) return;
    rogueNodes = [...rogueNodes, id];
    senateVotes += 1;
    earnInfluence(answerReward.multiple);
    if (rogueNodes.length >= 10) { gridlock = false; announcement = 'All Rogue Senator Nodes are secured. Gridlock is broken.'; }
    if (!gridlock && senateVotes >= 60 && !whiteHouseUnlocked) clotureOpen = true;
    save();
  }

  function resolveBoss(id: string, passed: boolean) {
    if (bossAttempts.includes(id)) return;
    bossAttempts = [...bossAttempts, id];
    if (passed) { senateVotes += 10; gridlock = false; announcement = 'The Extreme leader breaks Gridlock. +10 Senate votes.'; }
    if (!gridlock && senateVotes >= 60 && !whiteHouseUnlocked) clotureOpen = true;
    save();
  }
  function useSuperPac() {
    if (inventory.superPac < 1) return;
    const additions = Array.from({ length: 10 }, (_, index) => index + 1).filter((id) => !rogueNodes.includes(id)).slice(0, 5);
    inventory = { ...inventory, superPac: inventory.superPac - 1 };
    rogueNodes = [...rogueNodes, ...additions];
    senateVotes += additions.length;
    if (rogueNodes.length >= 10) { gridlock = false; announcement = 'The Super PAC Injection cleared the remaining Rogue Nodes and broke Gridlock.'; }
    else announcement = 'Super PAC Injection cleared five Rogue Senator Nodes.';
    save();
  }
  function answerRogueNode(nodeId: number, answer: string) {
    const question = civicsQuestionById.get(overtimeQuestionIds[nodeId - 1]);
    const correct = Boolean(question && isCorrectCivicsAnswer(question, answer, easyMode ? 0 : 1, resolveDynamicAnswer));
    announcement = correct ? `Rogue Senator ${nodeId} is with you. +1 Senate vote.` : `Rogue Senator ${nodeId} is not convinced yet.`;
    resolveRogueNode(nodeId, correct);
    return correct;
  }
  function returnFromSubway() { screen = 'senate'; activeLevel = 'senate'; }

  function openWhiteHouse() {
    clotureOpen = false;
    whiteHouseUnlocked = true;
    screen = 'whiteHouse';
    save();
  }

  function enterOvalOffice() {
    if (overrideReady) { overrideFinaleOpen = true; return; }
    screen = 'ovalRoom';
  }

  /** The questions start when the player tells the President they are ready. */
  function meetPresident() {
    if (billBecameLaw) return;
    // The President draws from all 128 questions and may repeat ones already asked in Congress.
    ovalOfficeQuestionIds = shuffleQuestions([...civicsQuestionById.keys()].filter(isEligibleFixedAnswerQuestion))
      .slice(0, presidentAlignment === 'ally' ? 20 : 10);
    ovalOfficeOpen = true;
  }

  function finishOvalOffice(passed: boolean, correct: number, asked: number) {
    ovalOfficeOpen = false;
    if (passed) {
      billBecameLaw = true;
      completionMinutes = minutes;
      ovalOfficeAccuracyBonus = presidentAlignment === 'ally' ? Math.min(800, Math.max(0, 20 - asked) * 100) : 0;
      celebrationOpen = true;
      announcement = `The bill is signed. You answered ${correct} questions correctly.`;
    }
    else { overrideActive = true; overrideOpen = true; announcement = 'President DiSantis vetoed the bill. Congress can attempt an override.'; }
    save();
  }

  function lockScore() {
    scoreLocked = true; celebrationOpen = false;
    lastCompletion = { playerName, route: completionRoute, houseVotes: votes, senateVotes, notebookEntries: notes.length, influence: influenceEarned, score: cheated ? 0 : finalScore, cheated, easy: easyMode };
    localStorage.setItem(CERTIFICATE_KEY, JSON.stringify(lastCompletion));
    certificateOpen = true; announcement = cheated ? 'Campaign finished with a cheat code. No score recorded.' : `Final score locked: ${finalScore}.`; save();
  }
  function continueExploring() { celebrationOpen = false; screen = 'dc'; save(); }
  function returnToCongress() {
    overrideOpen = false;
    // Every member in both chambers gets a fresh chance to vote on the override.
    senateLocked = [];
    senateAttempts = {};
    if (votes < 290) {
      locked = [];
      attempts = {};
      // The override route can be opened from the White House or D.C., so do not
      // reuse a saved House coordinate that may be outside the chamber walkways.
      playerX = houseStart.x;
      playerY = houseStart.y;
      houseInteractionBlocked = false;
      mapRoom = null;
      screen = 'game';
      activeLevel = 'house';
      save();
    }
    else {
      senatePlayerX = 3100;
      senatePlayerY = 920;
      screen = 'senate';
      activeLevel = 'senate';
      save();
    }
  }

  function returnToOverrideFinale() {
    if (!overrideReady) {
      announcement = `Override support still needed: House ${votes}/290, Senate ${senateVotes}/67.`;
      return;
    }
    screen = 'whiteHouse';
    save();
  }

  function finishOverride() { overrideFinaleOpen = false; billBecameLaw = true; overrideActive = false; completionRoute = 'override'; completionMinutes = completionMinutes ?? minutes; ovalOfficeAccuracyBonus = 0; celebrationOpen = true; announcement = 'Congress overrode the veto. The bill is now law.'; save(); }
  async function saveProfile(code: string, selectedZip: string) {
    jurisdictionCode = code;
    zip = selectedZip;
    profileOpen = false;
    save();
    await refreshZipDistricts();
  }

  // Resolved once whenever the ZIP or jurisdiction changes, so the async table load never sits in
  // the synchronous path that grades an answer.
  async function refreshZipDistricts() {
    zipDistricts = zip ? await districtsForZip(zip, jurisdictionCode) : null;
  }

  function resolveDynamicAnswer(question: import('./civics-questions').CivicsQuestion, answer: string) {
    return validateSupportedDynamicAnswer(question, answer, jurisdictionCode, zipDistricts ?? undefined);
  }
  async function saveZip(selectedZip: string) {
    zip = selectedZip;
    save();
    await refreshZipDistricts();
  }
  function openProfile() { profileOpen = true; }
  function finishCharacterCreation(profile: { firstName: string; lastName: string; presentation: 'female' | 'male'; skinTone: string; party: 'D' | 'R' }) {
    playerFirstName = profile.firstName;
    playerLastName = profile.lastName;
    playerName = `${profile.firstName} ${profile.lastName}`;
    playerPresentation = profile.presentation;
    playerSkinTone = profile.skinTone;
    playerParty = profile.party;
    characterCreationOpen = false;
    profileOpen = true;
    save();
  }
  function sourceAlreadyCollected(source: string) {
    return Object.values(notebookSources).includes(source);
  }
  function randomFieldEntries(count: number) {
    const available = [...civicsQuestionById.keys()].filter((id) => !shopQuestionIds.includes(id) && !notebookQuestionIds.includes(id));
    const shuffled = [...available].sort(() => Math.random() - .5);
    return shuffled.slice(0, count);
  }
  function discoverNotebookEntry(source = 'Hidden D.C. map find') {
    if (sourceAlreadyCollected(source)) { announcement = `You have already collected the study entry from ${source}.`; return undefined; }
    const [id] = randomFieldEntries(1);
    if (id === undefined) { announcement = 'You have already collected every field Notebook study entry.'; return undefined; }
    notebookQuestionIds = [...notebookQuestionIds, id];
    notebookSources = { ...notebookSources, [id]: source };
    earnInfluence(findReward);
    const question = civicsQuestionById.get(id)!;
    studyNotice = { questionId: id, question: question.prompt, answer: question.acceptedAnswers[0], stepsRemaining: 5 };
    announcement = `Oh look! You found Question ${id}: ${question.prompt} +${findReward} INF.`;
    save();
    return { question: question.prompt, answer: question.acceptedAnswers[0] };
  }
  function waitForNextPeriod() { const hour = Math.floor(minutes / 60) % 24; const target = hour >= 20 || hour < 6 ? 6 * 60 : 20 * 60; minutes = (target > minutes ? target : target + 1440) % 1440; save(); }
  function finishWashingtonGhost() { washingtonGhostOpen = false; washingtonGhostComplete = true; discoverNotebookEntry('Ghost of George Washington'); }
  function finishLincolnGhost() { lincolnGhostOpen = false; lincolnGhostComplete = true; discoverNotebookEntry('Ghost of Abraham Lincoln'); }
  function hearGhostWhisper(ghost: 'washington' | 'lincoln') {
    const key = `whisper-${ghost}`;
    if (!ghostWhispers.includes(key)) ghostWhispers = [...ghostWhispers, key];
    announcement = ghost === 'washington' ? 'A researcher lowers their voice: “Some say Washington still walks the Monument grounds after dark.”' : 'A visitor pauses near a portrait: “People say Lincoln still listens at the Memorial after nightfall.”';
    discoverNotebookEntry(ghost === 'washington' ? 'Library of Congress researcher' : 'Supreme Court visitor');
  }
  function viewVocabulary(term: string) {
    const nextVocabulary = seenVocabulary.includes(term) ? seenVocabulary : [...seenVocabulary, term];
    seenVocabulary = nextVocabulary;
    if (nextVocabulary.length >= 31 && !vocabularyEasterEggSeen) {
      vocabularyEasterEggSeen = true;
      announcement = 'The last vocabulary page turns cold. A faint message appears: “At night, seek Washington at the Monument. When your Notebook is nearly full, Lincoln waits for one final answer.”';
    }
    save();
  }
  function meetDuncan() {
    if (duncanFound) return;
    duncanFound = true;
    const pack = randomFieldEntries(5);
    notebookQuestionIds = [...notebookQuestionIds, ...pack];
    notebookSources = { ...notebookSources, ...Object.fromEntries(pack.map((id) => [id, 'Duncan Johnson 5-pack'])) };
    earnInfluence(pack.length * findReward);
    announcement = `Duncan Johnson shares a 5-pack of Notebook study entries as a special thank you: Questions ${pack.join(', ')}. +${pack.length * findReward} INF.`;
    save();
  }
  function claimTouristPack(id: string, count: number, source: string) {
    if (touristClaims.includes(id)) return;
    const pack = randomFieldEntries(count);
    touristClaims = [...touristClaims, id];
    notebookQuestionIds = [...notebookQuestionIds, ...pack];
    notebookSources = { ...notebookSources, ...Object.fromEntries(pack.map((questionId) => [questionId, `${source} ${count}-pack`])) };
    earnInfluence(pack.length * findReward);
    const question = pack.length ? civicsQuestionById.get(pack[0]) : null;
     if (question) studyNotice = { questionId: question.id, question: question.prompt, answer: question.acceptedAnswers[0], stepsRemaining: 5, questionIds: pack };
    announcement = `${source} shared ${pack.length} new Notebook study ${pack.length === 1 ? 'entry' : 'entries'}. +${pack.length * findReward} INF.`;
    save();
  }
  function finishScouting() {
    if (!scoutLeaderId) return;
    scoutedLeaders = [...scoutedLeaders, scoutLeaderId];
    const source = scoutLeaderId === 'augustus-kane' ? 'Cloakroom scouting intel' : 'Press Row scouting intel';
    discoverNotebookEntry(source);
    scoutLeaderId = null;
    announcement = 'The staffer shared a study entry for your Notebook.';
    save();
  }
</script>

{#if route() === '/about'}
  <AboutPage />
{:else if route() === '/privacy'}
  <PrivacyPage />
{:else}
  {#if screen === 'title'}
    <TitleScreen canContinue={hasSave} {easyUnlocked} hasCertificate={Boolean(lastCompletion)} onstart={() => newGame()} oneasy={() => newGame(true)} oncontinue={continueGame} oncertificate={() => { if (lastCompletion) certificateOpen = true; }} oncredits={() => assetCreditsOpen = true} />
  {:else if screen === 'rotunda'}
    <RotundaMap paused={benTutorialOpen || benReviewOpen || shopOpen || billScrollOpen || notebookOpen || profileOpen || characterCreationOpen} housePassed={votes >= requiredVotes || cheated} tutorialComplete={benTutorialComplete} {billChosen} {jurisdictionCode} onchoosebill={() => { billChosen = true; save(); }} {playerName} playerPresentation={playerPresentation} playerSkinTone={playerSkinTone} playerParty={playerParty} onhouse={enterHouse} onshop={() => shopOpen = true} onbill={() => billScrollOpen = true} onnotebook={() => { notebookTab = 'entries'; notebookOpen = true; }} onguide={() => { notebookTab = 'vocabulary'; notebookOpen = true; }} onprofile={openProfile} ondc={() => screen = 'dc'} onsenate={enterSenate} ondiscover={() => discoverNotebookEntry('Rotunda Civics Exhibit')} onben={talkToBen} />
    {:else if screen === 'dc'}
      <DcOverworld {minutes} paused={carOwnerOpen} oncar={() => carOwnerOpen = true} {whiteHouseOpen} notebookEntries={notes.length} {touristClaims} washingtonGhostComplete={washingtonGhostComplete} lincolnGhostComplete={lincolnGhostComplete} playerSkinTone={playerSkinTone} playerPresentation={playerPresentation} playerParty={playerParty} onrotunda={() => screen='rotunda'} onwashington={() => washingtonGhostOpen = true} onlincoln={() => lincolnGhostOpen = true} onwait={waitForNextPeriod} onspot={(spot) => landmarkCard = spot} ontourist={(name) => { touristVisitorName = name; touristPanelOpen = true; }} />
  {:else if screen === 'whiteHouse'}
    <WhiteHouse amendments={committeeAmendments} paused={shopOpen || billScrollOpen || notebookOpen || ovalOfficeOpen || overrideFinaleOpen} {playerName} {playerPresentation} {playerSkinTone} {playerParty} {overrideReady} lincolnReady={notes.length >= 127 && !lincolnGhostComplete} onshop={() => shopOpen = true} onbill={() => billScrollOpen = true} onnotebook={() => notebookOpen = true} fromOval={cameFromOval} onreturn={() => { cameFromOval = false; screen = 'dc'; }} onovaloffice={enterOvalOffice} onlincoln={() => { announcement = 'Lincoln Memorial is now available as an optional stop on the D.C. map before you enter the Oval Office.'; screen = 'dc'; }} />
  {:else if screen === 'ovalRoom'}
    <OvalOfficeRoom stage={billBecameLaw ? completionRoute === 'override' ? 'override-law' : 'law' : overrideActive ? 'vetoed' : 'before'} showIntro={!ovalIntroSeen} paused={ovalOfficeOpen || celebrationOpen || overrideOpen || certificateOpen} score={ledgerScore} lines={ledgerLines} steps={ledgerSteps} locked={scoreLocked} {cheated} {playerName} {playerPresentation} {playerSkinTone} {playerParty} onintro={() => { ovalIntroSeen = true; save(); }} onmeeting={meetPresident} onlock={lockScore} onreturn={() => { cameFromOval = true; screen = 'whiteHouse'; }} />
  {:else if screen === 'archive'}
    <ArchiveBasement {playerName} {playerPresentation} {playerSkinTone} {playerParty} recovered={archiveBriefingRecovered} onrecover={recoverArchiveBriefing} onreturn={returnFromArchive} />
  {:else if screen === 'office'}
    <LeadershipOffice recovered={priyaBriefcaseRecovered} onrecover={recoverLucianaBriefcase} onreturn={returnFromOffice} />
     {:else if screen === 'subway'}
     <SubwayOvertimeMap paused={Boolean(active) || scoutLeaderId !== null || rogueNodeOpen !== null || clotureOpen} {playerName} {playerPresentation} {playerSkinTone} {playerParty} {gridlock} completedNodes={rogueNodes} superPacAvailable={inventory.superPac > 0} onnode={(id) => rogueNodeOpen = id} onusesuperpac={useSuperPac} onscout={(id) => { scoutLeaderId = id; }} onreturn={returnFromSubway} />
  {:else if screen === 'senate'}
    <main class="game-shell senate-shell">
      <header class="hud"><div class="brand"><span>CHC</span><div>CAPITOL HILL<strong>CRAWLER</strong></div></div><div class="bill-name"><span>SENATE FLOOR</span><strong>CONNECTED CLASSROOMS ACT</strong></div><div class="hud-actions"><button onclick={() => screen = 'rotunda'}>← ROTUNDA</button><button onclick={() => screen = 'subway'}>♢ CLOAKROOM</button><button onclick={() => { notebookTab = 'vocabulary'; notebookOpen = true; }}>? GUIDE</button><button onclick={() => { notebookTab = 'entries'; notebookOpen = true; }}>▤ NOTEBOOK <b>{notes.length}</b></button></div></header>
      <section class="vote-board"><div><span>{overrideActive ? 'SENATE OVERRIDE' : 'SENATE SUPPORT'}</span><strong>{senateVotes} <small>/ {overrideActive ? 67 : 60}</small></strong></div><div class="meter"><i style:width={`${Math.min(100, Math.round(senateVotes / (overrideActive ? 67 : 60) * 100))}%`}></i><span class="threshold">{overrideActive ? 67 : 60}</span></div><div class="inf"><span>INFLUENCE</span><strong>{influence} INF</strong></div></section>
      <SenateMap encounters={alignedSenateEncounters} completed={senateCompleted} locked={senateLocked} paused={Boolean(active) || activeHoldId !== null || filibusterOpen || clotureOpen || overrideOpen || overrideFinaleOpen || notebookOpen || officeDoorNotice} {playerName} held={['eleanor-vance', 'corinne-vasquez', 'del-ashworth', 'priya-okafor-lin'].filter((id) => !resolvedHolds.includes(id))} playerSkinTone={playerSkinTone} playerPresentation={playerPresentation} playerParty={playerParty} playerX={senatePlayerX} playerY={senatePlayerY} leadershipOfficeClosed={(abbonizioOfficeClosed || !abbonizioMet) && !cheated} onmove={(x, y) => { senatePlayerX = x; senatePlayerY = y; }} oninteract={(encounter) => { if(gridlock && !['augustus-kane','lucia-marchetti'].includes(encounter.id)){announcement='Gridlock has stalled regular Senate meetings. Use the Cloakroom and Subway route to break the deadlock.';return;} if(['augustus-kane','lucia-marchetti'].includes(encounter.id)){if(!gridlock){announcement='These extreme leaders become an Overtime option if the Filibuster creates Gridlock. You can still scout them in the Cloakroom and Subway.';return;} screen='subway';return;} if(encounter.id==='eleanor-vance'&&!archiveBriefingRecovered){activeHoldId='eleanor-vance';return;} beginEncounter(encounter); }} onrotunda={() => screen='rotunda'} onarchive={() => screen = 'archive'} onovertime={() => screen='subway'} onprop={(prop) => { if (prop === 'leadership-office') { screen = 'office'; } else if (prop === 'leadership-office-locked') officeDoorNotice = true; else if (prop === 'senate-clerk') discoverNotebookEntry("Senate clerk's table"); else if (prop === 'senate-papers') discoverNotebookEntry('Senate floor papers'); else if (prop === 'senate-ledger') discoverNotebookEntry('Senate vote ledger'); else if (prop === 'senate-board-west') discoverNotebookEntry('West Gallery Senate message board'); else if (prop === 'senate-board-east') discoverNotebookEntry('East Gallery Senate message board'); else if (prop === 'senate-staff') announcement = 'A floor staffer points you toward the Senate rules board and reminds you to prepare before a hard conversation.'; else announcement = 'A Senate page shares the day’s schedule and suggests checking the Cloakrooms for staff contacts.'; }} />
      <footer class="statusbar"><div><span>FILIBUSTER</span><strong class:ready={senateVotes >= 50}>{gridlock ? 'Gridlock · Subway route open' : filibusterResolved ? 'Resolved' : senateVotes >= 50 ? 'Gauntlet ready' : 'Build support to 50'}</strong></div><p>{overrideActive ? `Veto override: ${senateVotes} / 67 Senate votes. Return to the White House when both chambers are ready.` : gridlock ? 'Use the Cloakroom and Subway route to break Gridlock.' : `${senateEncounters.length - senateCompleted.length} Senate leaders remain in this chamber.`}</p>{#if overrideReady}<button class="overtime-button" onclick={returnToOverrideFinale}>WHITE HOUSE</button>{:else}<button class="overtime-button" disabled={!gridlock} onclick={() => screen = 'subway'}>SUBWAY</button>{/if}</footer>
    </main>
  {:else}
    <main class="game-shell">
      <header class="hud">
        <div class="brand"><span>CHC</span><div>CAPITOL HILL<strong>CRAWLER</strong></div></div>
        <div class="bill-name"><span>H.R. 218</span><strong>CONNECTED CLASSROOMS ACT</strong></div>
          <div class="hud-actions"><button onclick={() => houseContactOpen = true}>☏ LEADERS</button><button onclick={() => billScrollOpen = true}>▧ BILL</button><button onclick={() => { notebookTab = 'vocabulary'; notebookOpen = true; }}>? GUIDE</button><button onclick={() => { notebookTab = 'entries'; notebookOpen = true; }}>▤ NOTEBOOK <b>{notes.length}</b></button><button onclick={() => shopOpen = true}>◈ SHOP</button><button class="build" onclick={() => buildMode = true}>BUILD</button><button aria-label="Reset game" onclick={reset}>⚙</button></div>
      </header>
      <section class="vote-board">
        <div><span>{overrideActive ? 'HOUSE OVERRIDE' : 'HOUSE SUPPORT'}</span><strong>{votes} <small>/ {overrideActive ? 290 : requiredVotes}</small></strong>{#if votes >= 290}<em>VETO-PROOF</em>{:else if votes >= requiredVotes}<em>SENATE UNLOCKED</em>{/if}</div>
        <div class="meter"><i style:width={`${overrideActive ? Math.min(100, Math.round(votes / 290 * 100)) : progress}%`}></i><span class="threshold">{overrideActive ? 290 : 218}</span></div>
        <div class="inf"><span>INFLUENCE</span><strong>{influence} INF</strong></div>
      </section>

      <World encounters={alignedHouseEncounters} {playerX} {playerY} playerSkinTone={playerSkinTone} playerPresentation={playerPresentation} playerParty={playerParty} {completed} {locked} paused={Boolean(active) || notebookOpen || showBrief || committeeAmbushOpen || committeeOpen || committeeStatus === 'Markup interrupted' || committeeStatus === 'Markup unlocked' || benTutorialOpen || benReviewOpen || Boolean(mapRoom)} interactionBlocked={houseInteractionBlocked || buildMode} {houseLayout} builderRequested={buildMode} onbuilderclose={() => buildMode = false} onlayoutchange={updateHouseLayout} onmove={(x, y) => { playerX = x; playerY = y; houseInteractionBlocked = false; if (studyNotice) { const stepsRemaining = studyNotice.stepsRemaining - 1; studyNotice = stepsRemaining > 0 ? { ...studyNotice, stepsRemaining } : null; } }} oninteract={startHouseEncounter} onzone={(zone) => { if (zone === 'ben-venello') talkToBen(); else if (zone === 'house-papers') discoverNotebookEntry('House floor papers'); else if (zone === 'house-ledger') discoverNotebookEntry('House vote ledger'); else if (zone === 'house-briefing') discoverNotebookEntry('House briefing table'); else if (zone === 'house-board-west') discoverNotebookEntry('West Corridor message board'); else if (zone === 'house-board-east') discoverNotebookEntry('East Corridor message board'); else if (zone === 'house-board-south') discoverNotebookEntry('House floor message board'); else if (zone === 'rules-office') announcement = 'The Rules Counsel office is locked. A staffer is working behind the frosted glass.'; else if (zone === 'whip-office') announcement = 'The Whip Office is locked. A vote count is underway inside.'; else if (zone === 'budget-office') announcement = 'The Budget Staff office is locked. The papers inside may matter later.'; else useHouseZone(zone); }} />

      <footer class="statusbar">
        <div><span>COMMITTEE</span><button class:ready={committeeStatus !== 'Not started'} disabled={committeeStatus === 'Not started'} onclick={openCommittee}>{committeeStatus}</button></div>
        <p>{overrideActive ? `Veto override: ${votes} / 290 House votes. Every leader has one final chance to support the bill.` : completed.length === 0 ? 'Find representatives with a gold marker and build your coalition.' : `${encounters.length - completed.length - locked.length} conversations remain on this floor.`}</p>
        <span>AUTOSAVE ON</span>
      </footer>
    </main>
  {/if}

  {#if showBrief && screen === 'game'}
    <div class="modal-backdrop">
      <dialog class="bill-brief" open aria-labelledby="brief-title">
        <p class="eyebrow">YOUR FIRST BILL</p><h2 id="brief-title">THE CONNECTED<br />CLASSROOMS ACT</h2>
        <p>Improve reliable internet access, learning tools, and teacher support for public-school students.</p>
        <div><span>STARTING COALITION</span><strong>0 VOTES</strong></div>
        <div><span>NEEDED TO PASS</span><strong>218 VOTES</strong></div>
        <p class="brief-note">Walk through the House chamber. Talk with coalition leaders and answer official U.S. civics questions to earn their support.</p>
        <button class="primary" onclick={() => showBrief = false}>STEP ONTO THE FLOOR →</button>
      </dialog>
    </div>
  {/if}

  {#if active && activeQuestion}{#key activeQuestionId}<EncounterPanel encounter={active} question={activeQuestion} dynamicAnswer={activeDynamicAnswer} paused={representativeLookupOpen} attempt={((activeLevel === 'senate' ? senateAttempts : attempts)[active.id] ?? 0) + 1} {inventory} playerName={playerName} easy={easyMode} relaxed={afterHours} keepsMeeting={easyMode || overrideActive} {resolveDynamicAnswer} onskipdynamic={() => { if (activeQuestionId === 29) representativeLookupOpen = true; }} onuseitem={usePowerUp} oncomplete={resolveEncounter} onclose={() => { active = null; activeQuestionId = null; activeQuestionData = null; afterHours = false; requestAnimationFrame(() => (document.activeElement as HTMLElement | null)?.blur()); }} />{/key}{/if}
   {#if studyNotice}<aside class="study-toast"><button class="dismiss" aria-label="Dismiss study card" onclick={() => studyNotice = null}>×</button><p>NOTEBOOK STUDY FIND</p><strong>{studyNotice.question}</strong><span>{studyNotice.questionIds && studyNotice.questionIds.length > 1 ? `${studyNotice.questionIds.length} new questions are ready to review.` : 'Open your Notebook to review this question.'}</span><button class="open-notebook" onclick={() => { focusedNotebookEntryIds = studyNotice!.questionIds ?? [studyNotice!.questionId]; studyNotice = null; notebookTab = 'entries'; notebookOpen = true; }}>VIEW STUDY FIND</button><small>Review for {studyNotice.stepsRemaining} more steps</small></aside>{/if}
  {#if scoutTrainingOpen}<ScoutTraining oncomplete={() => { scoutTrainingSeen = true; scoutTrainingOpen = false; save(); }} />{/if}
   {#if committeeAmbushOpen && committeeAmbushQuestionId !== null}<CommitteeAmbush easy={easyMode} question={civicsQuestionById.get(committeeAmbushQuestionId)!} superPacAvailable={inventory.superPac > 0} onusesuperpac={() => { inventory = { ...inventory, superPac: inventory.superPac - 1 }; announcement = 'Super PAC support secured a stronger Committee hearing.'; save(); }} oncomplete={finishCommitteeAmbush} />{/if}
   {#if committeeOpen}<CommitteeDungeon questions={committeeQuestionIds.slice(1).map((id) => civicsQuestionById.get(id)!).filter(Boolean)} committeeVotes={houseLedger.committeeVotes} hasPowerUp={inventory.coffee + inventory.memo + inventory.hearingAid > 0} superPacAvailable={inventory.superPac > 0} adaPrepared={committeeEased} easy={easyMode} onstudy={() => discoverNotebookEntry('Committee reference shelf')} onusesuperpac={() => { inventory = { ...inventory, superPac: inventory.superPac - 1 }; save(); }} oncomplete={finishCommittee} />{/if}
  {#if shopOpen}<RotundaShop {influence} {inventory} ownedQuestionIds={notebookQuestionIds} {questionsBought} onbuyquestion={buyNotebookQuestion} onbuy={buyPowerUp} onclose={() => shopOpen = false} />{/if}
  {#if officeDoorNotice}<OfficeDoorNotice delivered={priyaBriefcaseRecovered} onclose={() => officeDoorNotice = false} />{/if}
  {#if billScrollOpen}<BillScroll {committeeStatus} approvedAmendments={committeeAmendments} {jurisdictionCode} onclose={() => billScrollOpen = false} />{/if}
  {#if housePassageOpen}<HousePassage {votes} oncontinue={continueToRotunda} />{/if}
  {#if benTutorialOpen}<BenTutorial playerName={playerName} onnotebook={openFirstNotebookEntry} oncomplete={finishBenTutorial} />{/if}
  {#if benReviewOpen}<BenReview {playerName} nextStep={benNextStep} onclose={closeBenReview} />{/if}
  {#if carOwnerOpen}<CarOwner {cheated} oncheat={openEveryDoor} onclose={() => carOwnerOpen = false} />{/if}
  {#if filibusterOpen && !filibusterIntroSeen}<FilibusterIntro oncontinue={() => { filibusterIntroSeen = true; save(); }} />{/if}
  {#if filibusterOpen && filibusterIntroSeen}<FilibusterGauntlet easy={easyMode} questions={filibusterQuestionIds.map((id) => civicsQuestionById.get(id)!).filter(Boolean)} oncomplete={finishFilibuster} />{/if}
  {#if activeHoldId}{@const holdQuestion = civicsQuestionById.get(corinneHoldQuestionId ?? senateQuestionBank[0])!}<SenateHold leaderId={activeHoldId} notebookEntries={notes.length} newEntriesSinceContact={activeHoldId === 'del-ashworth' && delNotebookCountAtContact !== null ? Math.max(0, notebookQuestionIds.length - delNotebookCountAtContact) : 0} {influence} question={holdQuestion} onresolve={resolveHold} onoffice={() => { activeHoldId = null; screen = 'office'; }} onclose={() => activeHoldId = null} />{/if}
  {#if rogueNodeOpen !== null && civicsQuestionById.has(overtimeQuestionIds[rogueNodeOpen - 1])}{@const nodeId = rogueNodeOpen}<RogueQuestion {nodeId} question={civicsQuestionById.get(overtimeQuestionIds[nodeId - 1])!} easy={easyMode} memos={inventory.memo} onmemo={() => usePowerUp('memo')} onanswer={(answer) => answerRogueNode(nodeId, answer)} onclose={() => rogueNodeOpen = null} />{/if}
  {#if lossOpen && lostChamber}<LossScreen chamber={lostChamber} votes={lostChamber === 'House' ? votes : senateVotes} needed={lostChamber === 'House' ? requiredVotes : 60} onretry={retryCampaign} />{/if}
  {#if clotureOpen}<ClotureTransition oncontinue={openWhiteHouse} />{/if}
  {#if ovalOfficeOpen}<OvalOffice questions={ovalOfficeQuestionIds.map((id) => civicsQuestionById.get(id)!).filter(Boolean)} alignment={presidentAlignment} {inventory} onuseitem={usePowerUp} oncomplete={finishOvalOffice} />{/if}
  {#if celebrationOpen}<BillCelebration {cheated} easyPenalty={easyMode ? easyModePenalty : 0} playerScore={finalScore} notebookEntries={notes.length} correctAnswerPoints={correctAnswerPoints} {notebookEntryPoints} ovalBonus={ovalOfficeAccuracyBonus} {speedBonus} infBonus={Math.min(3200, influenceEarned)} onlock={lockScore} onexplore={continueExploring} />{/if}
  {#if overrideOpen}<VetoOverride houseVotes={votes} {senateVotes} onreturn={returnToCongress} />{/if}
  {#if overrideFinaleOpen}<OverrideFinale oncomplete={finishOverride} />{/if}
  {#if profileOpen}<StudentProfile initialCode={jurisdictionCode} initialZip={zip} oncomplete={saveProfile} />{/if}
  {#if certificateOpen && lastCompletion?.cheated}<CheaterCertificate oncontinue={() => { certificateOpen = false; screen = 'title'; }} />{:else if certificateOpen && lastCompletion}<CompletionCertificate playerName={lastCompletion.playerName} route={lastCompletion.route} houseVotes={lastCompletion.houseVotes} senateVotes={lastCompletion.senateVotes} notebookEntries={lastCompletion.notebookEntries} influence={lastCompletion.influence} score={lastCompletion.score} easy={lastCompletion.easy} oncontinue={() => { certificateOpen = false; screen = 'title'; }} />{/if}
  {#if characterCreationOpen}<CharacterCreation oncomplete={finishCharacterCreation} />{/if}
  {#if representativeLookupOpen}<RepresentativeLookup jurisdictionName={jurisdictionByCode(jurisdictionCode)?.name ?? 'your state'} initialZip={zip} districtCount={zipDistricts?.length ?? 0} onskip={skipRepresentativeQuestion} onsave={saveZip} onclose={() => representativeLookupOpen = false} />{/if}
  {#if assetCreditsOpen}<AssetCredits onclose={() => assetCreditsOpen = false} />{/if}
  {#if houseContactOpen}<div class="modal-backdrop"><dialog class="leader-contact-panel" open aria-labelledby="leader-contact-title"><button class="close" aria-label="Close leader directory" onclick={() => houseContactOpen = false}>×</button><p class="eyebrow">HOUSE CONTACT LIST</p><h2 id="leader-contact-title">AVAILABLE LEADERS</h2><p>Select a leader to begin an encounter directly. This is a reliable alternative while the map interaction layer is being refined.</p><div class="leader-contact-list">{#each houseEncounters.filter((encounter) => !completed.includes(encounter.id) && !locked.includes(encounter.id)) as encounter}<button onclick={() => startHouseEncounter(encounter)}><b>{encounter.name}</b><span>{encounter.affiliation} · {encounter.votes} votes</span></button>{/each}</div></dialog></div>{/if}
   {#if mapRoom}<MapRoom {...mapRoom} discovered={Object.values(notebookSources).includes(mapRoom.source)} playerSkinTone={playerSkinTone} playerPresentation={playerPresentation} playerParty={playerParty} ondiscover={discoverNotebookEntry} onnotebook={() => { notebookTab = 'entries'; notebookOpen = true; }} onreturn={() => returnFromHouseRoom(mapRoom!.roomId)} />{/if}
  {#if scoutLeaderId}<ScoutLeader leaderId={scoutLeaderId} oncomplete={finishScouting} onclose={() => scoutLeaderId = null} />{/if}
   {#if landmarkCard}<LandmarkCard landmark={landmarkCard} onclose={() => landmarkCard = null} oncontinue={() => { const spot = landmarkCard; landmarkCard = null; if(spot==='capitol'){screen='rotunda';} else if(spot==='white-house'){if(whiteHouseOpen)screen='whiteHouse';else announcement='The White House opens after Congress passes the bill.';} else if(spot==='monument'){if((Math.floor(minutes/60)%24>=20||Math.floor(minutes/60)%24<6)&&notes.length>=100&&(encounteredQuestionIds.includes(37)||notebookQuestionIds.includes(37)))washingtonGhostOpen=true;else discoverNotebookEntry('Washington Monument tourist board');} else if(spot==='reflecting'){discoverNotebookEntry('Reflecting Pool visitor guide');} else if(spot==='lincoln'){discoverNotebookEntry('Lincoln Memorial visitor guide');} else if(spot==='smithsonian'){discoverNotebookEntry('Smithsonian museum guide');} else if(spot==='library'){hearGhostWhisper('washington');} else if(spot==='court'){hearGhostWhisper('lincoln');} else if(spot==='duncan'){meetDuncan();} else if(spot==='tourists'){announcement='Walk up to any visitor with an exclamation point to begin a one-on-one conversation.';} else if(spot==='cafe'||spot==='press'){if(Math.floor(minutes/60)%24>=20||Math.floor(minutes/60)%24<6)nightAlternatesOpen=true;else announcement='Visitors nearby each have their own D.C. story to share.';} }} />{/if}
   {#if touristPanelOpen && touristVisitorName}<TouristEncounters visitorName={touristVisitorName} claimed={touristClaims} onclaim={claimTouristPack} onclose={() => { touristPanelOpen = false; touristVisitorName = ''; }} />{/if}
  {#if nightAlternatesOpen}<DcNightAlternates {completed} onselect={beginNightAlternate} onclose={() => nightAlternatesOpen = false} />{/if}
  {#if washingtonGhostOpen}<WashingtonGhost hasPriorKnowledge={encounteredQuestionIds.includes(37) || notebookQuestionIds.includes(37)} oncomplete={finishWashingtonGhost} onclose={() => washingtonGhostOpen = false} />{/if}
  {#if lincolnGhostOpen}<LincolnGhost oncomplete={finishLincolnGhost} />{/if}
   {#if notebookOpen}<Notebook entries={notes} initialTab={notebookTab} focusEntryIds={focusedNotebookEntryIds} {seenVocabulary} {vocabularyEasterEggSeen} onviewvocabulary={viewVocabulary} onclose={() => { notebookOpen = false; focusedNotebookEntryIds = []; }} />{/if}
  <MusicToggle />
  <div class="sr-only" aria-live="polite">{#key announcement}{#if announcement}<span>{announcement}</span>{/if}{/key}</div>
{/if}
