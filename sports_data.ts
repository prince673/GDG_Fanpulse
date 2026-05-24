export interface Team {
  name: string;
  color: string;
  emoji: string;
  players: { name: string; position: string; performance_stat: string }[];
}

export interface Match {
  id: string;
  sport: string;
  sport_emoji: string;
  team_a: Team;
  team_b: Team;
  venue: string;
  status: string;
  score_a: number;
  score_b: number;
  minute: number;
  context: string;
}

export const SPORTS_DATA: Match[] = [
  {
    id: "match_001",
    sport: "Football",
    sport_emoji: "⚽",
    team_a: {
      name: "Real Madrid",
      color: "#F1C40F", // Gold / White accent
      emoji: "👑",
      players: [
        { name: "Jude Bellingham", position: "Midfielder", performance_stat: "92% pass accuracy, 1 assist, 6 recoveries" },
        { name: "Vinicius Jr", position: "Forward", performance_stat: "4 successful dribbles, 1 goal, 3 key passes" },
        { name: "Federico Valverde", position: "Midfielder", performance_stat: "11km covered, 2 shot involvements" }
      ]
    },
    team_b: {
      name: "Manchester City",
      color: "#6CABDD", // Sky Blue
      emoji: "🔵",
      players: [
        { name: "Erling Haaland", position: "Forward", performance_stat: "1 goal, 3 shots on target, 2 header wins" },
        { name: "Kevin De Bruyne", position: "Midfielder", performance_stat: "8 key passes, 4 accurate crosses" },
        { name: "Phil Foden", position: "Midfielder", performance_stat: "5 progressives carries, 1 shot on target" }
      ]
    },
    venue: "Wembley Stadium",
    status: "LIVE",
    score_a: 2,
    score_b: 1,
    minute: 78,
    context: "Real Madrid leading 2-1 in the 78th minute. City pressing hard after a tactical adjustment."
  },
  {
    id: "match_002",
    sport: "Football",
    sport_emoji: "⚽",
    team_a: {
      name: "India",
      color: "#FF9933", // Saffron / Blue
      emoji: "🇮🇳",
      players: [
        { name: "Lallianzuala Chhangte", position: "Winger", performance_stat: "3 tackle attempts, 1 shot on target" },
        { name: "Gurpreet Singh Sandhu", position: "Goalkeeper", performance_stat: "5 saves, 1 penalty blocked" }
      ]
    },
    team_b: {
      name: "Brazil",
      color: "#2ECC71", // Green/Gold
      emoji: "🇧🇷",
      players: [
        { name: "Neymar Jr", position: "Forward", performance_stat: "1 goal, 6 fouls drawn, 2 nutmegs completed" },
        { name: "Vinicius Jr", position: "Forward", performance_stat: "1 assist, 4 sprints completed" }
      ]
    },
    venue: "Maracanã Stadium",
    status: "LIVE",
    score_a: 1,
    score_b: 3,
    minute: 65,
    context: "Brazil dominant at home with 3-1 lead. India displaying an admirable defensively stubborn structure."
  },
  {
    id: "match_003",
    sport: "Cricket",
    sport_emoji: "🏏",
    team_a: {
      name: "India",
      color: "#1F3A60", // Dark Blue
      emoji: "🇮🇳",
      players: [
        { name: "Virat Kohli", position: "Batter", performance_stat: "74 off 48 balls (5x4, 3x6), Strike rate: 154" },
        { name: "Jasprit Bumrah", position: "Bowler", performance_stat: "3.2 overs, 18 runs, 2 wickets (Eco: 5.4)" },
        { name: "Hardik Pandya", position: "All-rounder", performance_stat: "15 runs off 6 balls, 1 wicket in last over" }
      ]
    },
    team_b: {
      name: "Australia",
      color: "#F39C12", // Canary Yellow
      emoji: "🇦🇺",
      players: [
        { name: "Travis Head", position: "Batter", performance_stat: "62 off 37 balls, 6 boundaries, 2 sixes" },
        { name: "Pat Cummins", position: "Bowler", performance_stat: "4 overs, 28 runs, 1 wicket, 12 dot balls" },
        { name: "Glenn Maxwell", position: "All-rounder", performance_stat: "18 off 10 balls, 1 over bowled (11 runs)" }
      ]
    },
    venue: "Kensington Oval, Barbados",
    status: "LIVE",
    score_a: 182, // for 5 wickets (20 overs)
    score_b: 168, // for 6 wickets (18.2 overs)
    minute: 18, // Over number representation in minute
    context: "Australia need 15 runs from 10 balls to win the T20 World Cup Final. Absolute thriller!"
  },
  {
    id: "match_004",
    sport: "Cricket",
    sport_emoji: "🏏",
    team_a: {
      name: "England",
      color: "#C0392B", // Deep Red
      emoji: "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
      players: [
        { name: "Joe Root", position: "Batter", performance_stat: "112 runs off 194 balls, anchor innings" },
        { name: "Ben Stokes", position: "All-rounder", performance_stat: "45 runs, 2 wickets, electric catches" }
      ]
    },
    team_b: {
      name: "Pakistan",
      color: "#16A085", // Dark Green
      emoji: "🇵🇰",
      players: [
        { name: "Babar Azam", position: "Batter", performance_stat: "85 runs off 160 balls, solid resistance" },
        { name: "Shaheen Afridi", position: "Bowler", performance_stat: "18 overs, 4 wickets, 4 maiden overs" }
      ]
    },
    venue: "Rawalpindi Cricket Stadium",
    status: "LIVE",
    score_a: 342, // English 1st innings score
    score_b: 290, // Pakistan current score
    minute: 85, // Current over of Pakistani innings
    context: "England leading by 52 runs in the first innings on Day 3. Spinners are starting to get vicious turn."
  },
  {
    id: "match_005",
    sport: "Basketball",
    sport_emoji: "🏀",
    team_a: {
      name: "LA Lakers",
      color: "#8E44AD", // Purple / Gold
      emoji: "🌟",
      players: [
        { name: "LeBron James", position: "Forward", performance_stat: "28 pts, 8 ast, 10 reb, shooting 58% FG" },
        { name: "Anthony Davis", position: "Center", performance_stat: "22 pts, 14 reb, 4 blk, dominated the paint" }
      ]
    },
    team_b: {
      name: "Golden State Warriors",
      color: "#2980B9", // Blue / Gold
      emoji: "🌉",
      players: [
        { name: "Stephen Curry", position: "Guard", performance_stat: "34 pts, 6 ast, 6/11 from 3-point range" },
        { name: "Draymond Green", position: "Forward", performance_stat: "8 pts, 11 reb, 9 ast, 2 stl, lockdown defense" }
      ]
    },
    venue: "Crypto.com Arena",
    status: "LIVE",
    score_a: 104,
    score_b: 101,
    minute: 46, // Basketball game minute (Q4 near end)
    context: "Lakers up by 3 with 1:45 left in the 4th quarter of NBA Western Conference Semis."
  },
  {
    id: "match_006",
    sport: "Basketball",
    sport_emoji: "🏀",
    team_a: {
      name: "USA",
      color: "#E74C3C", // Red, White, Blue
      emoji: "🇺🇸",
      players: [
        { name: "Kevin Durant", position: "Forward", performance_stat: "26 pts, 5 reb, clutch midranges" },
        { name: "Devin Booker", position: "Guard", performance_stat: "15 pts, 4 ast, high defensive intensity" }
      ]
    },
    team_b: {
      name: "France",
      color: "#34495E", // French Blue
      emoji: "🇫🇷",
      players: [
        { name: "Victor Wembanyama", position: "Center", performance_stat: "24 pts, 11 reb, 3 blk, towering presence" },
        { name: "Rudy Gobert", position: "Center", performance_stat: "8 reb, 2 blk, defensive anchor" }
      ]
    },
    venue: "Bercy Arena, Paris",
    status: "LIVE",
    score_a: 88,
    score_b: 82,
    minute: 38, // 38th minute
    context: "USA leads 88-82 against France in the Gold Medal match with 2 minutes left. Wembanyama is keeping France alive."
  },
  {
    id: "match_007",
    sport: "Tennis",
    sport_emoji: "🎾",
    team_a: {
      name: "Novak Djokovic",
      color: "#95A5A6", // Silver/Grey
      emoji: "🇷🇸",
      players: [
        { name: "Novak Djokovic", position: "Singles player", performance_stat: "14 aces, 82% first serve won, 3/7 break points saved" }
      ]
    },
    team_b: {
      name: "Carlos Alcaraz",
      color: "#27AE60", // Green/Spanish
      emoji: "🇪🇸",
      players: [
        { name: "Carlos Alcaraz", position: "Singles player", performance_stat: "18 winners, 62% net points won, 12 forehand winners" }
      ]
    },
    venue: "Centre Court, Wimbledon",
    status: "LIVE",
    score_a: 2, // Sets
    score_b: 2, // Sets
    minute: 4, // 5th set, Game 4
    context: "It is 2-2 in sets, and 3-3 in the deciding 5th set. Alcaraz serving at 30-40, facing a crucial break point."
  },
  {
    id: "match_008",
    sport: "Formula 1",
    sport_emoji: "🏎️",
    team_a: {
      name: "Max Verstappen",
      color: "#D35400", // Orange
      emoji: "🇳🇱",
      players: [
        { name: "Max Verstappen", position: "Red Bull Driver", performance_stat: "Led 52 laps, average lap time 1:16.42, tires: Mediums (22 laps old)" }
      ]
    },
    team_b: {
      name: "Lewis Hamilton",
      color: "#1abc9c", // Turquoise/Mercedes Blue
      emoji: "🇬🇧",
      players: [
        { name: "Lewis Hamilton", position: "Mercedes Driver", performance_stat: "Fastest lap holder 1:14.98, tires: Softs (8 laps old, charging hard)" }
      ]
    },
    venue: "Circuit de Monaco",
    status: "LIVE",
    score_a: 1, // Current Position: 1st
    score_b: 2, // Current Position: 2nd
    minute: 78, // Final Lap 78/78
    context: "Monaco GP Final Lap. Hamilton is on fresh softs and right on Verstappen's rear wing! 0.3 seconds gap!"
  }
];
