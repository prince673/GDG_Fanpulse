export interface Player {
  name: string;
  position: string;
  performance_stat: string;
}

export interface Team {
  name: string;
  color: string;
  emoji: string;
  players: Player[];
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

export interface SentimentResult {
  team_allegiance: string;
  sentiment: "positive" | "negative" | "neutral";
  sentiment_score: number;
  emotion: "joy" | "rage" | "panic" | "hope" | "frustration" | "disbelief" | "celebration" | "anxiety";
  emotion_intensity: number;
  is_toxic: boolean;
  key_phrase: string;
  momentum_signal: "rising" | "falling" | "stable";
}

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

export interface CommentMessage {
  type: "new_comment";
  comment: string;
  author: string;
  timestamp: string;
  sentiment: SentimentResult;
  team: string;
}

export interface MatchEventMessage {
  type: "match_event";
  event: string;
  team: string;
  minute: number;
  description: string;
}
