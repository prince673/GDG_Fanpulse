import express from "express";
import http from "http";
import { WebSocketServer, WebSocket } from "ws";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { SPORTS_DATA } from "./sports_data";
import { analyzeComment, generateAICommentary, SentimentResult, fetchAISportsIntel } from "./sentiment";
import {
  registerMatchSimulationSession,
  unregisterMatchSimulationSession,
  getActiveEngine,
  MockMatchEngine
} from "./match_engine";

dotenv.config();

const PORT = 3000;

async function startServer() {
  const app = express();
  app.use(express.json());

  const server = http.createServer(app);
  const wss = new WebSocketServer({ noServer: true });

  // Map to track active WebSocket clients grouped by matchId
  const matchClients = new Map<string, Set<WebSocket>>();

  // Helper to safely multicast payloads to all active viewers of a match
  function broadcastToMatch(matchId: string, payload: any) {
    const clients = matchClients.get(matchId);
    if (clients) {
      const message = JSON.stringify(payload);
      for (const client of clients) {
        if (client.readyState === WebSocket.OPEN) {
          try {
            client.send(message);
          } catch (err) {
            console.error(`Error sending message to WebSocket client in match ${matchId}:`, err);
          }
        }
      }
    }
  }

  // Handle WebSocket Connection upgrades explicitly
  server.on("upgrade", (request, socket, head) => {
    const pathname = request.url
      ? new URL(request.url, `http://${request.headers.host || "localhost"}`).pathname
      : "";
    
    const matchPattern = pathname.match(/^\/ws\/([a-zA-Z0-9_-]+)$/);
    if (matchPattern) {
      const matchId = matchPattern[1];
      wss.handleUpgrade(request, socket, head, (ws) => {
        wss.emit("connection", ws, request, matchId);
      });
    } else {
      socket.destroy();
    }
  });

  // REST API Endpoints (Must be registered FIRST)

  // AI Live Sports Intel Desk (Grounding & Fallback)
  app.post("/api/ai-sports-intel", async (req, res) => {
    const { prompt } = req.body;
    try {
      const data = await fetchAISportsIntel(prompt);
      res.json(data);
    } catch (err: any) {
      console.error("AI Sports Intel route error:", err);
      res.status(500).json({ error: err.message || "Failed to fetch live sports intel" });
    }
  });

  app.get("/api/ai-sports-intel", async (req, res) => {
    try {
      const data = await fetchAISportsIntel();
      res.json(data);
    } catch (err: any) {
      console.error("AI Sports Intel route error:", err);
      res.status(500).json({ error: err.message || "Failed to fetch live sports intel" });
    }
  });

  // 1. Get all matches for selection UI
  app.get("/api/matches", (req, res) => {
    res.json(SPORTS_DATA);
  });

  // 2. Get details for a single match
  app.get("/api/match/:id", (req, res) => {
    const match = SPORTS_DATA.find(m => m.id === req.params.id);
    if (!match) {
      return res.status(404).json({ error: "Match not found" });
    }
    res.json(match);
  });

  // 3. Get static details and live engine stats snapshot
  app.get("/api/match/:id/stats", (req, res) => {
    const matchId = req.params.id;
    const match = SPORTS_DATA.find(m => m.id === matchId);
    if (!match) {
      return res.status(404).json({ error: "Match not found" });
    }

    const engine = getActiveEngine(matchId);
    if (engine) {
      const statsSnapshot = engine.getLiveStatsSnapshot();
      res.json({ matchStatus: engine.match, stats: statsSnapshot });
    } else {
      // Return static baseline calculations if simulation isn't active
      res.json({
        matchStatus: match,
        stats: {
          team_a_stats: { fan_pressure: 44, panic_level: 18, hype_level: 40, dominant_emotion: "hope", sentiment_trend: [0.1, 0.2, 0.25], comment_count: 12 },
          team_b_stats: { fan_pressure: 42, panic_level: 15, hype_level: 38, dominant_emotion: "hope", sentiment_trend: [0.12, 0.18, 0.22], comment_count: 10 },
          momentum_team: "Neutral",
          match_pulse: 45
        }
      });
    }
  });

  // 4. Instantly analyze a user manually keyed comment (incorporating match state metadata)
  app.post("/api/analyze-comment", async (req, res) => {
    const { comment, match_id } = req.body;
    if (!comment || !match_id) {
      return res.status(400).json({ error: "Missing required fields: comment, match_id" });
    }

    const matchObj = SPORTS_DATA.find(m => m.id === match_id);
    if (!matchObj) {
      return res.status(404).json({ error: "Context match not found" });
    }

    try {
      const analysis: SentimentResult = await analyzeComment(comment, matchObj);
      
      // If there's an active live match engine, intercept and feed this comment into the history
      const engine = getActiveEngine(match_id);
      if (engine) {
        await engine.addManualAnalysedComment(comment, analysis);
      }
      
      res.json(analysis);
    } catch (err: any) {
      console.error("Error in analyze-comment endpoint:", err);
      res.status(500).json({ error: err.message || "Execution exception" });
    }
  });

  // 5. Generate high-quality live sports narration commentary based on player statistics & active vibes
  app.post("/api/match/:id/commentary", async (req, res) => {
    const matchId = req.params.id;
    const match = SPORTS_DATA.find(m => m.id === matchId);
    if (!match) {
      return res.status(404).json({ error: "Match not found" });
    }

    const engine = getActiveEngine(matchId);
    let activeStats;
    if (engine) {
      activeStats = engine.getLiveStatsSnapshot();
    } else {
      activeStats = {
        team_a_stats: { fan_pressure: 45, dominant_emotion: "hope", panic_level: 15, hype_level: 50 },
        team_b_stats: { fan_pressure: 40, dominant_emotion: "hope", panic_level: 10, hype_level: 45 },
        momentum_team: "Neutral",
        match_pulse: 48
      };
    }

    try {
      const commentaryText = await generateAICommentary(engine?.match || match, activeStats);
      res.json({ commentary: commentaryText });
    } catch (err: any) {
      console.error("Commentary generation failed:", err);
      res.status(500).json({ error: err.message || "Failed to generate sports commentary" });
    }
  });

  // Handle WebSocket Subscriptions
  wss.on("connection", (ws: WebSocket, request: any, matchId: string) => {
    console.log(`WebSocket client subscribed to live stream for match: ${matchId}`);
    
    // Register client to subscription lists
    let clients = matchClients.get(matchId);
    if (!clients) {
      clients = new Set<WebSocket>();
      matchClients.set(matchId, clients);
    }
    clients.add(ws);

    // Initial load triggering or subscription mapping
    // Ensure simulated engine is spinning
    const engine = registerMatchSimulationSession(
      matchId,
      (commentData) => broadcastToMatch(matchId, commentData),
      (statsData) => broadcastToMatch(matchId, statsData),
      (eventData) => broadcastToMatch(matchId, eventData)
    );

    // Send initial bootstrap frame immediately to avoid blank loads
    ws.send(JSON.stringify({
      type: "init",
      match: engine.match,
      stats: engine.getLiveStatsSnapshot()
    }));

    // Client connection cleanups
    ws.on("close", () => {
      console.log(`WebSocket client disconnected from match: ${matchId}`);
      const activeClients = matchClients.get(matchId);
      if (activeClients) {
        activeClients.delete(ws);
        if (activeClients.size === 0) {
          // Dispose idle simulator to optimize memory & API calling quotas
          unregisterMatchSimulationSession(matchId);
          matchClients.delete(matchId);
        }
      }
    });

    ws.on("error", (err) => {
      console.error(`WebSocket subscription error for match ${matchId}:`, err);
    });
  });

  // Vite Development Dev Server or Static Assets Delivery
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  server.listen(PORT, "0.0.0.0", () => {
    console.log(`=======================================================`);
    console.log(`🚀 FanPulse Full-Stack Server booted successfully.`);
    console.log(`🏟️  Listening at: http://localhost:${PORT}`);
    console.log(`📡 WebSocket Channel path wired at: /ws/:matchId`);
    console.log(`=======================================================`);
  });
}

startServer().catch(err => {
  console.error("Critical server bootstrap failure:", err);
});
