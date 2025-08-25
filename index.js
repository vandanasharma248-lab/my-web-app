import express from "express";
import cors from "cors";

// Simple in-memory storage
const storage = {
  users: [
    {
      id: 1,
      name: "Alex Johnson",
      email: "alex@example.com", 
      avatar: "👤",
      level: 5,
      experiencePoints: 2500,
      personalityType: "Creative Problem Solver",
      skills: ["React", "TypeScript", "UI/UX Design", "Team Leadership"],
      achievements: [
        {
          id: "first_match",
          name: "First Match",
          description: "Completed your first job matching game",
          icon: "🎯",
          earnedAt: "2024-08-20",
          category: "career"
        }
      ],
      jobPreferences: {
        industries: ["Technology", "Design"],
        locations: ["Remote", "New York"],
        salaryRange: { min: 70000, max: 120000 },
        workStyle: "hybrid",
        experienceLevel: "Mid-level"
      }
    }
  ],
  companies: [
    {
      id: 1,
      name: "TechFlow Solutions",
      logo: "🚀",
      description: "Innovative software development company",
      industry: "Technology",
      size: "50-200",
      vrBoothUrl: "/vr/techflow",
      isVREnabled: true,
      createdAt: new Date()
    },
    {
      id: 2,
      name: "Creative Design Hub",
      logo: "🎨",
      description: "Award-winning design and marketing agency",
      industry: "Design",
      size: "20-50", 
      vrBoothUrl: "/vr/creative",
      isVREnabled: true,
      createdAt: new Date()
    },
    {
      id: 3,
      name: "DataMind Analytics",
      logo: "📊",
      description: "Data science and analytics consultancy",
      industry: "Analytics",
      size: "100-500",
      vrBoothUrl: "/vr/datamind",
      isVREnabled: false,
      createdAt: new Date()
    }
  ],
  jobs: [
    {
      id: 1,
      companyId: 1,
      title: "Frontend Developer",
      description: "Build amazing user interfaces with React and modern tools",
      requiredSkills: ["React", "TypeScript", "CSS", "JavaScript"],
      personalityMatch: "Creative",
      location: "Remote",
      salary: "$70,000 - $90,000",
      experienceLevel: "Mid-level",
      isVRAccessible: true,
      createdAt: new Date()
    },
    {
      id: 2,
      companyId: 2,
      title: "UX Designer",
      description: "Design intuitive user experiences for digital products",
      requiredSkills: ["Figma", "User Research", "Prototyping", "Design Systems"],
      personalityMatch: "Analytical",
      location: "New York, NY",
      salary: "$65,000 - $85,000",
      experienceLevel: "Senior",
      isVRAccessible: true,
      createdAt: new Date()
    },
    {
      id: 3,
      companyId: 3,
      title: "Data Scientist",
      description: "Analyze complex datasets to drive business insights",
      requiredSkills: ["Python", "Machine Learning", "SQL", "Statistics"],
      personalityMatch: "Logical",
      location: "San Francisco, CA",
      salary: "$80,000 - $120,000",
      experienceLevel: "Senior",
      isVRAccessible: false,
      createdAt: new Date()
    }
  ],
  matches: [],
  vrSessions: []
};

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.get("/api/users", (req, res) => {
  res.json(storage.users);
});

app.get("/api/users/:id", (req, res) => {
  const user = storage.users.find(u => u.id === parseInt(req.params.id));
  if (!user) return res.status(404).json({ error: "User not found" });
  res.json(user);
});

app.get("/api/companies", (req, res) => {
  res.json(storage.companies);
});

app.get("/api/jobs", (req, res) => {
  res.json(storage.jobs);
});

app.get("/api/matches", (req, res) => {
  res.json(storage.matches);
});

app.get("/api/users/:userId/matches", (req, res) => {
  const matches = storage.matches.filter(m => m.userId === parseInt(req.params.userId));
  res.json(matches);
});

app.post("/api/match-game", (req, res) => {
  try {
    const { userId, personalityAnswers, skillAnswers } = req.body;
    
    const jobs = storage.jobs;
    const user = storage.users.find(u => u.id === userId);
    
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
      const userSkills = skillAnswers.map(s => s.toLowerCase());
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
    const createdMatches = topMatches.map(match => {
      const newMatch = {
        id: storage.matches.length + 1,
        userId,
        jobId: match.job.id,
        matchScore: match.score,
        matchReason: match.matchReason,
        gameCompleted: true,
        createdAt: new Date()
      };
      storage.matches.push(newMatch);
      return newMatch;
    });

    res.json({ matches: createdMatches, gameResults: topMatches });
  } catch (error) {
    res.status(500).json({ error: "Failed to process matching game" });
  }
});

function getMatchReason(skillMatches, personalityMatch, personalityAnswers) {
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

// Start server
const PORT = process.env.PORT || 3001;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});

export default app;