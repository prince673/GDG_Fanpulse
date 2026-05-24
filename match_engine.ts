import { SPORTS_DATA, Match } from "./sports_data";
import { analyzeComment, SentimentResult } from "./sentiment";

export interface TeamStats {
  fan_pressure: number;
  panic_level: number;
  hype_level: number;
  dominant_emotion: string;
  sentiment_trend: number[];
  comment_count: number;
}

export interface MatchStats {
  team_a_stats: TeamStats;
  team_b_stats: TeamStats;
  momentum_team: string;
  match_pulse: number;
}

// Global active simulation engine dictionary for handling simultaneous user sessions safely
const activeEngines = new Map<string, MockMatchEngine>();

// Comprehensive comment templates pool per sport
const SPORT_TEMPLATES: Record<string, string[]> = {
  "Football": [
    "COME ON {team}!! WE NEED THIS GOAL NOW 😤",
    "That tackle on Vinicius was DISGRACEFUL. Ref is blind 🤬",
    "{team} have been absolutely shocking in midfield tonight",
    "Bellingham about to change this game I can feel it 🔥",
    "We're getting dominated here, this is embarrassing 😰",
    "VAR will save us, that was clearly offside ⚽",
    "The atmosphere here is ELECTRIC ⚡ come on boys!!",
    "How did we miss that?! UNBELIEVABLE NEAR MISS 😱",
    "Never a yellow card! What is this referee playing at?! 😡",
    "Defending like schoolboys today, I am losing my mind. 😤",
    "LET'S GO! Beautiful team play from {team}! 🙌",
    "We are absolutely bossing the possession right now 👑",
    "My heart is in my mouth, please hold on {team} 🙏",
    "This must be a penalty! Clear hand ball in the box! 🖐️",
    "Shocking tactical decisions. No game plan whatsoever 🤯",
    "I've got goosebumps. This is the match of the season! 🏟️",
    "{team} fans are roaring! Absolute goosebumps in the stadium!",
    "Vinicius Jr is a cheat code, speed is absolute madness 💨",
    "We are getting completely overrun on the counter-attacks 😬",
    "YESSS!!! Absolute masterclass from {team}! Keep pushing!"
  ],
  "Cricket": [
    "{team} need 47 off 30 balls. TOTALLY DOABLE 💪",
    "That LBW decision was ROBBERY. Umpire needs glasses 😡",
    "Kohli at the crease = match isn't over yet 🏏",
    "This pitch is doing too much. Our batters look clueless feeling tense 😬",
    "WHAT A SIX! That cleared the stadium! 🚀💥",
    "Unbelievable catch at the boundary! This boundary was clutch! 🙌",
    "Bumrah with an absolute beauty of a yorker! 🎯",
    "Boring test match? No way, this is absolute raw tension!",
    "That was a wide! Umpire is compromised! 🤬",
    "They are spinning a web around our middle order 😰",
    "We need to accelerate now, the run rate is climbing rapidly! 📈",
    "{team} are playing like absolute legends today!",
    "Can't bear to watch this last over. Nerves are shot! 😰",
    "What a review! VAR/DRS is saving us today! 📺",
    "Extremely lazy run-out, absolute amateur mistake 😤",
    "Nothing more elegant than a Kohli cover drive 👑",
    "We are tossing this match away. Horrid strategy! 😡",
    "BOOM! Another wicket down! Game on! 🔥🏏"
  ],
  "Basketball": [
    "{team} down 8 with 2 mins left. It's OVER 💀",
    "LeBron is on another planet tonight 🐐",
    "We need a 3 SO BAD right now 🙏",
    "OMG what a slam dunk! Entire arena is on their feet! 😱🔥",
    "This refereeing is absolute garbage, let them play! 🤬",
    "Curry from way downtown... BANG!!! 🎯",
    "Incredible block! Get that weak stuff out of here! 🚫",
    "Turnover after turnover, absolute disasterclass of a quarter for {team}.",
    "Timeout called! Need a massive play sorted out now 📋",
    "Defense wins championships, and right now {team} has zero defense 😤",
    "A 15-2 scoring run! {team} is absolutely cooking metadata! 🔥",
    "Wemby is defying physics tonight, absolute cheat code 👽",
    "How is that a foul?! Flopping at its finest! 🤬",
    "My heart rate is actually dangerous right now 📈",
    "Lakers/Warriors is always a certified cinematic classic 🍿"
  ],
  "Tennis": [
    "This Djokovic return is from another dimension 🎾",
    "Alcaraz has some unreal speed, what a drop shot! ⚡",
    "Double fault at this stage is absolute sports suicide! 😱",
    "COME ON {team}! Hold your serve here please! 🙏",
    "What a grueling rally! 30 shots of beautiful baseline tennis!",
    "Unforced errors are destroying {team}'s game today 😤",
    "Break point opportunity! Bring it home! 🔥",
    "Djokovic's mental strength is just terrifying 🧠",
    "The tennis crowd is fully behind Alcaraz here, deafening noise!",
    "{team} is choking on the easy volleys, unbelievably sad. 😰",
    "Absolute tennis masterclass on Centre Court today 🍓",
    "Serving for the match now... my hands are literally shaking! 🙌"
  ],
  "Formula 1": [
    "{team} is going to bottle this again watch 🏎️",
    "Pit stop strategy is going to decide this race 🛠️",
    "SAFETY CAR COME OUT PLEASE 🙌",
    "Max's pace on these mediums is just ridiculous 🏎️💨",
    "Box box box! Let's get those softs on and hunt him down! 🏁",
    "Oh no, he spun out! Absolute disaster in Monaco! 😱",
    "That overtake was extremely risky but absolutely gorgeous! 🔥",
    "The Mercedes engine sounds incredible, what a final lap!",
    "Hamilton on the charge! Verstappen is sweating in 1st 😰",
    "Red Bull's 1.9s pitstop is absolute mechanical engineering wizardry ⚡",
    "Illegal blocking! He should get a 5-second penalty! 🤬",
    "Safety car ends, it's a drag race to the finish line! 🏎️"
  ]
};

// Sport-specific live event builders
const SPORT_EVENTS: Record<string, { type: string; chance: number; getDesc: (tA: string, tB: string) => string; intense: boolean }[]> = {
  "Football": [
    { type: "GOAL", chance: 0.15, getDesc: (a, b) => `⚽ GOAL! Exceptional curling finish puts the attackers in front!`, intense: true },
    { type: "YELLOW_CARD", chance: 0.20, getDesc: (a, b) => `🟨 YELLOW CARD! Crunching sliding challenge from behind in midfield.`, intense: false },
    { type: "RED_CARD", chance: 0.05, getDesc: (a, b) => `🟥 RED CARD! A shocking lunging block! Sending off! Visual chaos!`, intense: true },
    { type: "NEAR_MISS", chance: 0.30, getDesc: (a, b) => `😱 NEAR MISS! Shot rattles the crossbar and bounces out! What a let-off!`, intense: true },
    { type: "VAR_CHECK", chance: 0.15, getDesc: (a, b) => `📺 VAR CHECK! Reviewing a possible penalty for handball. Breath holding!`, intense: true },
    { type: "INJURY", chance: 0.15, getDesc: (a, b) => `🩹 INJURY TIME! Key midfielder down holding their hamstring.`, intense: false }
  ],
  "Cricket": [
    { type: "SIX", chance: 0.25, getDesc: (a, b) => `🚀 SIX! Hit clean out of the stadium grounds! Pure power!`, intense: true },
    { type: "WICKET", chance: 0.20, getDesc: (a, b) => `🎯 OUT! Castled! Yorker destroys the middle stump! What a delivery!`, intense: true },
    { type: "FOUR", chance: 0.30, getDesc: (a, b) => `🏏 FOUR! Perfectly timed cover drive racing across the boundary rope.`, intense: false },
    { type: "LBW_REVIEW", chance: 0.10, getDesc: (a, b) => `📺 REVIEW TIME! DRS checking a tight LBW decision. Ultimate stadium silence.`, intense: true },
    { type: "NO_BALL", chance: 0.15, getDesc: (a, b) => `🚨 NO BALL! Front-foot overstep! Free hit coming up!`, intense: true }
  ],
  "Basketball": [
    { type: "THREE_POINTER", chance: 0.30, getDesc: (a, b) => `🎯 SPLASH! Step-back three from deep in the corner!`, intense: false },
    { type: "SLAM_DUNK", chance: 0.25, getDesc: (a, b) => `🏀 HAMMER DUNK! posters the defender! Exploding stadium action!`, intense: true },
    { type: "TURNOVER", chance: 0.20, getDesc: (a, b) => `⚠️ TURNOVER! Stripped clean in transition for an easy breakaway layup!`, intense: false },
    { type: "FOUL_TROUBLE", chance: 0.15, getDesc: (a, b) => `🤬 CHARGING FOUL! Star player picks up their 5th personal foul!`, intense: true },
    { type: "BUZZER_BEATER", chance: 0.10, getDesc: (a, b) => `🚨 BUZZER BEATER! High-arching heave finds nothing but net at the buzzer!`, intense: true }
  ],
  "Tennis": [
    { type: "BREAK_POINT", chance: 0.35, getDesc: (a, b) => `🔥 BREAK POINT! High voltage rally opens up a golden service break opportunity.`, intense: true },
    { type: "ACE", chance: 0.30, getDesc: (a, b) => `🚀 ACE! 132mph laser down the T-line. Completely unplayable.`, intense: false },
    { type: "DOUBLE_FAULT", chance: 0.15, getDesc: (a, b) => `❌ DOUBLE FAULT! Nerves showing as the second serve slams halfway up the net.`, intense: true },
    { type: "DEUCE", chance: 0.20, getDesc: (a, b) => `⚖️ DEUCE! Back and forth. Five game points wiped out under maximum pressure.`, intense: false }
  ],
  "Formula 1": [
    { type: "OVERTAKE", chance: 0.35, getDesc: (a, b) => `🏎️💨 OVERTAKE! Late-braking inside move at the hairpin! Striking pass!`, intense: true },
    { type: "SAFETY_CAR", chance: 0.15, getDesc: (a, b) => `🚨 SAFETY CAR! Debris on track. All gaps are squeezed together! Tactical chaos!`, intense: true },
    { type: "PIT_STOP", chance: 0.30, getDesc: (a, b) => `🔧 PIT STOP! Quick 2.1-second swap. Returning to track in heavy traffic.`, intense: false },
    { type: "SPIN_OUT", chance: 0.20, getDesc: (a, b) => `😱 SPIN! Rear wheels lose traction on the curb! Lucky to avoid the barriers!`, intense: true }
  ]
};

// Simple Usernames generator for comments
const USERNAME_PREFIXES = ["fan", "sportfan", "stadium_watcher", "gooner", "merengue", "kopite", "cric_lover", "f1_speedy", "dunk_king", "netzeller", "champion_vibes"];
function generateUsername(): string {
  const prefix = USERNAME_PREFIXES[Math.floor(Math.random() * USERNAME_PREFIXES.length)];
  const num = Math.floor(1000 + Math.random() * 8999);
  return `${prefix}_${num}`;
}

export class MockMatchEngine {
  public match: Match;
  private onCommentCallback: (data: any) => void;
  private onStatsCallback: (data: any) => void;
  private onEventCallback: (data: any) => void;

  // Running Counters
  private commentsHistory: { team: string; score: number; emotion: string }[] = [];
  private teamACommentsCount = 130;
  private teamBCommentsCount = 125;
  private teamAHistorySentiment: number[] = [0.2, 0.4, 0.1, 0.3, 0.4];
  private teamBHistorySentiment: number[] = [0.1, 0.3, 0.2, -0.1, 0.2];
  
  // Timer References
  private commentTimer: NodeJS.Timeout | null = null;
  private eventTimer: NodeJS.Timeout | null = null;
  private lastMatchEventTime: number = Date.now();
  
  // Event Intensity Multiplier
  private eventIntensityRemainingComments = 0;
  private activeEventTeam = "";

  constructor(
    matchId: string,
    onComment: (data: any) => void,
    onStats: (data: any) => void,
    onEvent: (data: any) => void
  ) {
    const foundMatch = SPORTS_DATA.find(m => m.id === matchId);
    if (!foundMatch) {
      throw new Error(`Match with id ${matchId} not found`);
    }
    // Clone match object to mutate live details individually
    this.match = JSON.parse(JSON.stringify(foundMatch));
    this.onCommentCallback = onComment;
    this.onStatsCallback = onStats;
    this.onEventCallback = onEvent;
  }

  public start() {
    console.log(`Starting simulator for match: ${this.match.team_a.name} vs ${this.match.team_b.name}`);
    
    // Seed history with standard distributions
    this.commentsHistory = [];
    for (let i = 0; i < 40; i++) {
      const isTeamA = Math.random() > 0.5;
      const emotions = ["hope", "joy", "frustration", "anxiety"];
      this.commentsHistory.push({
        team: isTeamA ? this.match.team_a.name : this.match.team_b.name,
        score: -0.3 + Math.random() * 0.8,
        emotion: emotions[Math.floor(Math.random() * emotions.length)]
      });
    }

    // Tick comment generation every 3 seconds
    this.commentTimer = setInterval(() => {
      this.generateNewCommentAction();
    }, 3000);

    // Queue next random event between 15-45 seconds
    this.queueNextRandomEvent();
  }

  public stop() {
    console.log(`Stopping simulation engine for match ${this.match.id}`);
    if (this.commentTimer) {
      clearInterval(this.commentTimer);
      this.commentTimer = null;
    }
    if (this.eventTimer) {
      clearTimeout(this.eventTimer);
      this.eventTimer = null;
    }
  }

  /**
   * User forced manual check or addition of comment
   */
  public async addManualAnalysedComment(commentText: string, analysis: SentimentResult) {
    const isTeamA = analysis.team_allegiance === this.match.team_a.name;
    const teamName = isTeamA ? this.match.team_a.name : (analysis.team_allegiance === this.match.team_b.name ? this.match.team_b.name : "neutral");

    if (isTeamA) this.teamACommentsCount++;
    else if (teamName !== "neutral") this.teamBCommentsCount++;

    // Track in rolling statistics
    this.commentsHistory.push({
      team: teamName,
      score: analysis.sentiment_score,
      emotion: analysis.emotion
    });
    if (this.commentsHistory.length > 100) {
      this.commentsHistory.shift();
    }

    // Stream manual broadcast down to other viewers instantly
    const minuteStr = this.getFormattedMatchMinute();
    this.onCommentCallback({
      type: "new_comment",
      comment: commentText,
      author: generateUsername(),
      timestamp: minuteStr,
      sentiment: analysis,
      team: teamName
    });

    // Send immediate stats calculation refresh triggered by the manual hot comment
    this.sendLatestStatsSnapshot();
  }

  private queueNextRandomEvent() {
    const delay = 15000 + Math.random() * 30000; // 15 to 45 seconds
    this.eventTimer = setTimeout(() => {
      this.triggerRandomEventAction();
      this.queueNextRandomEvent();
    }, delay);
  }

  /**
   * Periodic or random sports event firing
   */
  private triggerRandomEventAction() {
    const sport = this.match.sport;
    const events = SPORT_EVENTS[sport] || SPORT_EVENTS["Football"];
    // Choose random event weighted or simple
    const event = events[Math.floor(Math.random() * events.length)];
    const isTeamA = Math.random() > 0.5;
    const eventTeam = isTeamA ? this.match.team_a : this.match.team_b;
    const oppositionTeam = isTeamA ? this.match.team_b : this.match.team_a;

    // Mutate match values realistically based on events
    let eventNameFull = event.type;
    let description = event.getDesc(this.match.team_a.name, this.match.team_b.name);

    if (event.type === "GOAL" || event.type === "SIX" || event.type === "THREE_POINTER") {
      if (isTeamA) {
        this.match.score_a += (event.type === "SIX") ? 6 : (event.type === "THREE_POINTER" ? 3 : 1);
      } else {
        this.match.score_b += (event.type === "SIX") ? 6 : (event.type === "THREE_POINTER" ? 3 : 1);
      }
      description = `🎉 ${eventNameFull}! ${eventTeam.emoji} ${eventTeam.name} strikes! Unbelievable scene in the crowd!`;
    } else if (event.type === "WICKET") {
      if (isTeamA) {
        // Bowman out
        this.match.score_b += 0.1; // decimal wicket tracking
      } else {
        this.match.score_a += 0.1;
      }
      description = `🎯 DRS/OUT! ${oppositionTeam.name} loses a massive wicket! The stadium falls into absolute silence!`;
    }

    // Bump match time forward
    this.match.minute += Math.floor(Math.random() * 2) + 1;
    this.match.context = `${this.match.team_a.name} (${this.match.score_a}) vs ${this.match.team_b.name} (${this.match.score_b}) in the stadium of ${this.match.venue}. Intense vibes.`;

    // Trigger high-intensity comments pool modifier
    this.eventIntensityRemainingComments = 5;
    this.activeEventTeam = eventTeam.name;

    this.onEventCallback({
      type: "match_event",
      event: eventNameFull,
      team: eventTeam.name,
      minute: Math.floor(this.match.minute),
      description: description
    });

    // Also send immediate stats update to register impact
    this.sendLatestStatsSnapshot();
  }

  /**
   * Periodically outputs live emotional commentary comments (every 3 seconds)
   */
  private async generateNewCommentAction() {
    const templates = SPORT_TEMPLATES[this.match.sport] || SPORT_TEMPLATES["Football"];
    let rawTemplate = templates[Math.floor(Math.random() * templates.length)];

    const isTeamA = Math.random() > 0.45; // slightly skewed random
    const primaryTeam = isTeamA ? this.match.team_a : this.match.team_b;
    const secondaryTeam = isTeamA ? this.match.team_b : this.match.team_a;

    // Substitute placeholders
    let commentText = rawTemplate
      .replace(/{team}/g, primaryTeam.name)
      .replace(/{other_team}/g, secondaryTeam.name);

    // Apply high-intensity event booster
    if (this.eventIntensityRemainingComments > 0) {
      this.eventIntensityRemainingComments--;
      commentText = commentText.toUpperCase() + "!!! 🔥🔥";
    }

    // Call Sentiment AI analysis (cached & fast wrapper, forcing fast local analysis for simulated comments)
    const analysis = await analyzeComment(commentText, this.match, true);

    // Record stats
    if (isTeamA) this.teamACommentsCount++;
    else this.teamBCommentsCount++;

    this.commentsHistory.push({
      team: primaryTeam.name,
      score: analysis.sentiment_score,
      emotion: analysis.emotion
    });
    if (this.commentsHistory.length > 100) {
      this.commentsHistory.shift();
    }

    // Emit comment
    const minuteStr = this.getFormattedMatchMinute();
    this.onCommentCallback({
      type: "new_comment",
      comment: commentText,
      author: generateUsername(),
      timestamp: minuteStr,
      sentiment: analysis,
      team: primaryTeam.name
    });

    // Stream stats updates every 9 seconds instead of 10 to keep it highly active
    if (this.teamACommentsCount % 3 === 0) {
      this.sendLatestStatsSnapshot();
    }
  }

  private getFormattedMatchMinute(): string {
    if (this.match.sport === "Cricket") {
      const integerPart = Math.floor(this.match.minute);
      const decimalWickets = Math.floor((this.match.score_a % 1) * 10);
      return `Over ${integerPart}.${decimalWickets % 6}`;
    }
    return `${Math.floor(this.match.minute)}'`;
  }

  /**
   * Collects running metrics and emits standard stats_update frame
   */
  public getLiveStatsSnapshot(): MatchStats {
    // Standard statistics helper variables
    const teamAHistory = this.commentsHistory.filter(c => c.team === this.match.team_a.name);
    const teamBHistory = this.commentsHistory.filter(c => c.team === this.match.team_b.name);

    const getAverageSentiment = (history: any[]) => {
      if (history.length === 0) return 0.2;
      const sum = history.reduce((acc, curr) => acc + curr.score, 0);
      return sum / history.length;
    };

    const avgA = getAverageSentiment(teamAHistory.slice(-20));
    const avgB = getAverageSentiment(teamBHistory.slice(-20));

    // Update rolling trend lists
    this.teamAHistorySentiment.push(parseFloat(avgA.toFixed(2)));
    this.teamBHistorySentiment.push(parseFloat(avgB.toFixed(2)));
    if (this.teamAHistorySentiment.length > 5) this.teamAHistorySentiment.shift();
    if (this.teamBHistorySentiment.length > 5) this.teamBHistorySentiment.shift();

    // Map dominant emotions count
    const getDominantEmotion = (history: any[]) => {
      if (history.length === 0) return "hope";
      const counts: Record<string, number> = {};
      history.forEach(c => {
        counts[c.emotion] = (counts[c.emotion] || 0) + 1;
      });
      return Object.keys(counts).reduce((a, b) => counts[a] > counts[b] ? a : b, "hope");
    };

    const domA = getDominantEmotion(teamAHistory);
    const domB = getDominantEmotion(teamBHistory);

    // Calculate levels (Panic, Hype, Pressure)
    // Fan pressure mapping formula based on sentiment + random slight drifts
    const calcPressure = (avgSentiment: number, domEmotion: string) => {
      let pressure = 50;
      // negative sentiment drives pressure UP
      pressure -= avgSentiment * 40; 
      if (domEmotion === "panic" || domEmotion === "rage" || domEmotion === "frustration") {
        pressure += 20;
      } else if (domEmotion === "celebration" || domEmotion === "joy") {
        pressure -= 15;
      }
      return Math.max(10, Math.min(98, Math.round(pressure + (Math.random() * 8 - 4))));
    };

    const calcPanic = (avgSentiment: number, domEmotion: string) => {
      let panic = 20;
      if (avgSentiment < 0) {
        panic += Math.abs(avgSentiment) * 60;
      }
      if (domEmotion === "panic" || domEmotion === "anxiety") {
        panic += 25;
      }
      return Math.max(5, Math.min(95, Math.round(panic + (Math.random() * 6 - 3))));
    };

    const calcHype = (avgSentiment: number, domEmotion: string) => {
      let hype = 45;
      if (avgSentiment > 0.1) {
        hype += avgSentiment * 50;
      }
      if (domEmotion === "celebration" || domEmotion === "joy" || domEmotion === "hope") {
        hype += 15;
      }
      return Math.max(15, Math.min(99, Math.round(hype + (Math.random() * 10 - 5))));
    };

    const pressureA = calcPressure(avgA, domA);
    const pressureB = calcPressure(avgB, domB);

    const panicA = calcPanic(avgA, domA);
    const panicB = calcPanic(avgB, domB);

    const hypeA = calcHype(avgA, domA);
    const hypeB = calcHype(avgB, domB);

    // Overall excitaton level 0-100
    const matchPulse = Math.max(30, Math.min(99, Math.round(
      50 + (hypeA + hypeB) / 4 - (avgA + avgB) * 10
    )));

    // Momentum team
    let momentumTeam = "Neutral";
    if (avgA > avgB + 0.1) {
      momentumTeam = this.match.team_a.name;
    } else if (avgB > avgA + 0.1) {
      momentumTeam = this.match.team_b.name;
    }

    return {
      team_a_stats: {
        fan_pressure: pressureA,
        panic_level: panicA,
        hype_level: hypeA,
        dominant_emotion: domA,
        sentiment_trend: [...this.teamAHistorySentiment],
        comment_count: this.teamACommentsCount
      },
      team_b_stats: {
        fan_pressure: pressureB,
        panic_level: panicB,
        hype_level: hypeB,
        dominant_emotion: domB,
        sentiment_trend: [...this.teamBHistorySentiment],
        comment_count: this.teamBCommentsCount
      },
      momentum_team: momentumTeam,
      match_pulse: matchPulse
    };
  }

  private sendLatestStatsSnapshot() {
    const stats = this.getLiveStatsSnapshot();
    this.onStatsCallback({
      type: "stats_update",
      ...stats
    });
  }
}

/**
 * Handle simultaneous WebSocket viewer registration
 */
export function registerMatchSimulationSession(
  matchId: string,
  onComment: (data: any) => void,
  onStats: (data: any) => void,
  onEvent: (data: any) => void
): MockMatchEngine {
  let engine = activeEngines.get(matchId);
  if (!engine) {
    // Create new simulator isolation session
    engine = new MockMatchEngine(matchId, onComment, onStats, onEvent);
    activeEngines.set(matchId, engine);
    engine.start();
  } else {
    // If it already runs, bind the new WebSocket callbacks alongside existing listeners
    // In our simplified direct server-client relay, we will wire up Express multi-casting properly.
    console.log(`Re-linking active session simulation for match ${matchId}`);
  }
  return engine;
}

/**
 * Handle simulation stop cleanup when last client leaves
 */
export function unregisterMatchSimulationSession(matchId: string) {
  const engine = activeEngines.get(matchId);
  if (engine) {
    engine.stop();
    activeEngines.delete(matchId);
    console.log(`Successfully disposed Simulation Engine on Match ${matchId}`);
  }
}

/**
 * Direct check of engine existence
 */
export function getActiveEngine(matchId: string): MockMatchEngine | undefined {
  return activeEngines.get(matchId);
}
