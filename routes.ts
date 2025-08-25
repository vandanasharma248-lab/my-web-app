import express from "express";
import { z } from "zod";
import { IStorage } from "./storage";
import { insertUserSchema, insertJobSchema, insertCompanySchema, insertMatchSchema, insertVRSessionSchema } from "../shared/schema";

export function createRoutes(storage: IStorage) {
  const router = express.Router();

  // Users
  router.get("/api/users", async (req, res) => {
    try {
      const users = await storage.getUsers();
      res.json(users);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch users" });
    }
  });

  router.get("/api/users/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const user = await storage.getUserById(id);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      res.json(user);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch user" });
    }
  });

  router.post("/api/users", async (req, res) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      const user = await storage.createUser(userData);
      res.status(201).json(user);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid user data", details: error.issues });
      }
      res.status(500).json({ error: "Failed to create user" });
    }
  });

  router.patch("/api/users/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const userData = insertUserSchema.partial().parse(req.body);
      const user = await storage.updateUser(id, userData);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      res.json(user);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid user data", details: error.issues });
      }
      res.status(500).json({ error: "Failed to update user" });
    }
  });

  // Jobs
  router.get("/api/jobs", async (req, res) => {
    try {
      const jobs = await storage.getJobs();
      res.json(jobs);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch jobs" });
    }
  });

  router.get("/api/jobs/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const job = await storage.getJobById(id);
      if (!job) {
        return res.status(404).json({ error: "Job not found" });
      }
      res.json(job);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch job" });
    }
  });

  router.post("/api/jobs", async (req, res) => {
    try {
      const jobData = insertJobSchema.parse(req.body);
      const job = await storage.createJob(jobData);
      res.status(201).json(job);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid job data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create job" });
    }
  });

  // Companies
  router.get("/api/companies", async (req, res) => {
    try {
      const companies = await storage.getCompanies();
      res.json(companies);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch companies" });
    }
  });

  router.get("/api/companies/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const company = await storage.getCompanyById(id);
      if (!company) {
        return res.status(404).json({ error: "Company not found" });
      }
      res.json(company);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch company" });
    }
  });

  router.post("/api/companies", async (req, res) => {
    try {
      const companyData = insertCompanySchema.parse(req.body);
      const company = await storage.createCompany(companyData);
      res.status(201).json(company);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid company data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create company" });
    }
  });

  // Matches
  router.get("/api/matches", async (req, res) => {
    try {
      const matches = await storage.getMatches();
      res.json(matches);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch matches" });
    }
  });

  router.get("/api/users/:userId/matches", async (req, res) => {
    try {
      const userId = parseInt(req.params.userId);
      const matches = await storage.getMatchesByUserId(userId);
      res.json(matches);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch user matches" });
    }
  });

  router.post("/api/matches", async (req, res) => {
    try {
      const matchData = insertMatchSchema.parse(req.body);
      const match = await storage.createMatch(matchData);
      res.status(201).json(match);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid match data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create match" });
    }
  });

  router.patch("/api/matches/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const matchData = insertMatchSchema.partial().parse(req.body);
      const match = await storage.updateMatch(id, matchData);
      if (!match) {
        return res.status(404).json({ error: "Match not found" });
      }
      res.json(match);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid match data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to update match" });
    }
  });

  // VR Sessions
  router.get("/api/vr-sessions", async (req, res) => {
    try {
      const sessions = await storage.getVRSessions();
      res.json(sessions);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch VR sessions" });
    }
  });

  router.get("/api/users/:userId/vr-sessions", async (req, res) => {
    try {
      const userId = parseInt(req.params.userId);
      const sessions = await storage.getVRSessionsByUserId(userId);
      res.json(sessions);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch user VR sessions" });
    }
  });

  router.post("/api/vr-sessions", async (req, res) => {
    try {
      const sessionData = insertVRSessionSchema.parse(req.body);
      const session = await storage.createVRSession(sessionData);
      res.status(201).json(session);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid VR session data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create VR session" });
    }
  });

  // Job matching game endpoint
  router.post("/api/match-game", async (req, res) => {
    try {
      const { userId, personalityAnswers, skillAnswers } = req.body;
      
      // Simple matching algorithm
      const jobs = await storage.getJobs();
      const user = await storage.getUserById(userId);
      
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }

      const matches = jobs.map(job => {
        let score = 0;
        
        // Personality matching
        if (job.personalityMatch && personalityAnswers.includes(job.personalityMatch.toLowerCase())) {
          score += 30;
        }
        
        // Skills matching
        const userSkills = skillAnswers.map((s: string) => s.toLowerCase());
        const jobSkills = (job.requiredSkills || []).map(s => s.toLowerCase());
        const skillMatches = userSkills.filter(skill => 
          jobSkills.some(jobSkill => jobSkill.includes(skill))
        ).length;
        score += skillMatches * 20;
        
        // Random factor for variety
        score += Math.random() * 20;
        
        return {
          job,
          score: Math.min(100, Math.round(score)),
          matchReason: getMatchReason(skillMatches, job.personalityMatch, personalityAnswers)
        };
      }).sort((a, b) => b.score - a.score);

      // Create match records for top matches
      const topMatches = matches.slice(0, 3);
      const createdMatches = await Promise.all(
        topMatches.map(match => 
          storage.createMatch({
            userId,
            jobId: match.job.id,
            matchScore: match.score,
            matchReason: match.matchReason,
            gameCompleted: true,
          })
        )
      );

      res.json({ matches: createdMatches, gameResults: topMatches });
    } catch (error) {
      res.status(500).json({ error: "Failed to process matching game" });
    }
  });

  function getMatchReason(skillMatches: number, personalityMatch: string | null, personalityAnswers: string[]): string {
    const reasons = [];
    
    if (skillMatches > 0) {
      reasons.push(`${skillMatches} matching skill${skillMatches > 1 ? 's' : ''}`);
    }
    
    if (personalityMatch && personalityAnswers.includes(personalityMatch.toLowerCase())) {
      reasons.push(`personality fit (${personalityMatch})`);
    }
    
    if (reasons.length === 0) {
      return "General interest match";
    }
    
    return reasons.join(", ");
  }

  return router;
}