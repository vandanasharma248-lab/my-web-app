import { User, InsertUser, Job, InsertJob, Company, InsertCompany, Match, InsertMatch, VRSession, InsertVRSession } from "../shared/schema";

export interface IStorage {
  // Users
  getUsers(): Promise<User[]>;
  getUserById(id: number): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: number, user: Partial<InsertUser>): Promise<User | undefined>;
  
  // Jobs
  getJobs(): Promise<Job[]>;
  getJobById(id: number): Promise<Job | undefined>;
  createJob(job: InsertJob): Promise<Job>;
  
  // Companies
  getCompanies(): Promise<Company[]>;
  getCompanyById(id: number): Promise<Company | undefined>;
  createCompany(company: InsertCompany): Promise<Company>;
  
  // Matches
  getMatches(): Promise<Match[]>;
  getMatchesByUserId(userId: number): Promise<Match[]>;
  createMatch(match: InsertMatch): Promise<Match>;
  updateMatch(id: number, match: Partial<InsertMatch>): Promise<Match | undefined>;
  
  // VR Sessions
  getVRSessions(): Promise<VRSession[]>;
  getVRSessionsByUserId(userId: number): Promise<VRSession[]>;
  createVRSession(session: InsertVRSession): Promise<VRSession>;
}

// In-memory storage implementation
export class MemStorage implements IStorage {
  private users: User[] = [];
  private jobs: Job[] = [];
  private companies: Company[] = [];
  private matches: Match[] = [];
  private vrSessions: VRSession[] = [];
  private nextId = 1;

  constructor() {
    this.seedData();
  }

  private seedData() {
    // Seed companies
    this.companies = [
      {
        id: 1,
        name: "TechFlow Solutions",
        logo: "🚀",
        description: "Innovative software development company",
        industry: "Technology",
        size: "50-200",
        vrBoothUrl: "/vr/techflow",
        isVREnabled: true,
        createdAt: new Date(),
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
        createdAt: new Date(),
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
        createdAt: new Date(),
      },
    ];

    // Seed jobs
    this.jobs = [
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
        createdAt: new Date(),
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
        createdAt: new Date(),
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
        createdAt: new Date(),
      },
    ];

    this.nextId = Math.max(
      Math.max(...this.companies.map(c => c.id), 0),
      Math.max(...this.jobs.map(j => j.id), 0)
    ) + 1;
  }

  // Users
  async getUsers(): Promise<User[]> {
    return this.users;
  }

  async getUserById(id: number): Promise<User | undefined> {
    return this.users.find(u => u.id === id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return this.users.find(u => u.email === email);
  }

  async createUser(user: InsertUser): Promise<User> {
    const newUser: User = {
      ...user,
      id: this.nextId++,
      level: 1,
      experiencePoints: 0,
      isInVR: false,
      createdAt: new Date(),
    };
    this.users.push(newUser);
    return newUser;
  }

  async updateUser(id: number, user: Partial<InsertUser>): Promise<User | undefined> {
    const index = this.users.findIndex(u => u.id === id);
    if (index === -1) return undefined;
    
    this.users[index] = { ...this.users[index], ...user };
    return this.users[index];
  }

  // Jobs
  async getJobs(): Promise<Job[]> {
    return this.jobs;
  }

  async getJobById(id: number): Promise<Job | undefined> {
    return this.jobs.find(j => j.id === id);
  }

  async createJob(job: InsertJob): Promise<Job> {
    const newJob: Job = {
      ...job,
      id: this.nextId++,
      createdAt: new Date(),
    };
    this.jobs.push(newJob);
    return newJob;
  }

  // Companies
  async getCompanies(): Promise<Company[]> {
    return this.companies;
  }

  async getCompanyById(id: number): Promise<Company | undefined> {
    return this.companies.find(c => c.id === id);
  }

  async createCompany(company: InsertCompany): Promise<Company> {
    const newCompany: Company = {
      ...company,
      id: this.nextId++,
      createdAt: new Date(),
    };
    this.companies.push(newCompany);
    return newCompany;
  }

  // Matches
  async getMatches(): Promise<Match[]> {
    return this.matches;
  }

  async getMatchesByUserId(userId: number): Promise<Match[]> {
    return this.matches.filter(m => m.userId === userId);
  }

  async createMatch(match: InsertMatch): Promise<Match> {
    const newMatch: Match = {
      ...match,
      id: this.nextId++,
      createdAt: new Date(),
    };
    this.matches.push(newMatch);
    return newMatch;
  }

  async updateMatch(id: number, match: Partial<InsertMatch>): Promise<Match | undefined> {
    const index = this.matches.findIndex(m => m.id === id);
    if (index === -1) return undefined;
    
    this.matches[index] = { ...this.matches[index], ...match };
    return this.matches[index];
  }

  // VR Sessions
  async getVRSessions(): Promise<VRSession[]> {
    return this.vrSessions;
  }

  async getVRSessionsByUserId(userId: number): Promise<VRSession[]> {
    return this.vrSessions.filter(s => s.userId === userId);
  }

  async createVRSession(session: InsertVRSession): Promise<VRSession> {
    const newSession: VRSession = {
      ...session,
      id: this.nextId++,
      createdAt: new Date(),
    };
    this.vrSessions.push(newSession);
    return newSession;
  }
}