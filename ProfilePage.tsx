import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { User, Star, Trophy, Zap, Edit, Plus, Award } from "lucide-react";
import { apiRequest, queryClient } from "@/lib/queryClient";

// Mock current user for demo
const mockUser = {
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
      category: "career" as const
    },
    {
      id: "skill_master",
      name: "Skill Master", 
      description: "Added 5+ skills to your profile",
      icon: "⚡",
      earnedAt: "2024-08-22",
      category: "skill" as const
    },
    {
      id: "vr_explorer",
      name: "VR Explorer",
      description: "Visited your first VR job fair",
      icon: "🥽",
      earnedAt: "2024-08-23",
      category: "vr" as const
    }
  ],
  jobPreferences: {
    industries: ["Technology", "Design"],
    locations: ["Remote", "New York"],
    salaryRange: { min: 70000, max: 120000 },
    workStyle: "hybrid" as const,
    experienceLevel: "Mid-level"
  }
};

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    name: mockUser.name,
    personalityType: mockUser.personalityType,
    skills: mockUser.skills.join(", ")
  });

  // In a real app, this would fetch the current user's data
  const { data: user } = useQuery({
    queryKey: [`/api/users/${mockUser.id}`],
    initialData: mockUser,
  });

  const { data: userMatches } = useQuery({
    queryKey: [`/api/users/${mockUser.id}/matches`],
    initialData: []
  });

  const updateUserMutation = useMutation({
    mutationFn: async (userData: any) => {
      return await apiRequest(`/api/users/${mockUser.id}`, {
        method: "PATCH",
        body: JSON.stringify(userData),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [`/api/users/${mockUser.id}`] });
      setIsEditing(false);
    },
  });

  const handleSaveProfile = () => {
    updateUserMutation.mutate({
      name: editForm.name,
      personalityType: editForm.personalityType,
      skills: editForm.skills.split(",").map(s => s.trim()).filter(Boolean),
    });
  };

  const experienceToNextLevel = 500;
  const currentLevelProgress = (user.experiencePoints % experienceToNextLevel) / experienceToNextLevel * 100;

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Profile Header */}
      <div className="achievement-card p-8">
        <div className="flex items-start gap-6">
          <div className="text-6xl">{user.avatar}</div>
          <div className="flex-1">
            <div className="flex items-center gap-4 mb-4">
              {isEditing ? (
                <input
                  type="text"
                  value={editForm.name}
                  onChange={(e) => setEditForm(prev => ({ ...prev, name: e.target.value }))}
                  className="text-3xl font-bold bg-background border border-border rounded px-3 py-1"
                  data-testid="input-name"
                />
              ) : (
                <h1 className="text-3xl font-bold" data-testid="text-username">{user.name}</h1>
              )}
              <button
                onClick={() => isEditing ? handleSaveProfile() : setIsEditing(true)}
                className="p-2 text-muted-foreground hover:text-primary transition-colors"
                data-testid={isEditing ? "button-save" : "button-edit"}
              >
                <Edit className="w-5 h-5" />
              </button>
            </div>
            
            <div className="flex items-center gap-6 mb-4">
              <div className="flex items-center gap-2">
                <div className="level-badge w-12 h-12">
                  {user.level}
                </div>
                <div>
                  <div className="font-semibold">Level {user.level}</div>
                  <div className="text-sm text-muted-foreground">{user.experiencePoints} XP</div>
                </div>
              </div>
              
              <div className="flex-1">
                <div className="flex justify-between text-sm mb-1">
                  <span>Progress to Level {user.level + 1}</span>
                  <span>{Math.round(currentLevelProgress)}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div 
                    className="bg-primary h-2 rounded-full transition-all duration-300"
                    style={{ width: `${currentLevelProgress}%` }}
                  ></div>
                </div>
              </div>
            </div>

            <div className="mb-4">
              {isEditing ? (
                <input
                  type="text"
                  value={editForm.personalityType}
                  onChange={(e) => setEditForm(prev => ({ ...prev, personalityType: e.target.value }))}
                  className="text-lg bg-background border border-border rounded px-3 py-1 w-full"
                  placeholder="Personality type"
                  data-testid="input-personality"
                />
              ) : (
                <p className="text-lg text-primary" data-testid="text-personality">{user.personalityType}</p>
              )}
            </div>

            <p className="text-muted-foreground">{user.email}</p>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Skills Section */}
        <div className="achievement-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Zap className="w-5 h-5 text-chart-3" />
              Skills
            </h2>
            <button
              className="p-1 text-muted-foreground hover:text-primary transition-colors"
              data-testid="button-add-skill"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
          
          {isEditing ? (
            <textarea
              value={editForm.skills}
              onChange={(e) => setEditForm(prev => ({ ...prev, skills: e.target.value }))}
              placeholder="Enter skills separated by commas"
              className="w-full p-3 bg-background border border-border rounded-lg resize-none"
              rows={3}
              data-testid="input-skills"
            />
          ) : (
            <div className="flex flex-wrap gap-2">
              {user.skills.map((skill) => (
                <span key={skill} className="skill-chip" data-testid={`skill-${skill.toLowerCase()}`}>
                  {skill}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Achievements Section */}
        <div className="achievement-card p-6">
          <h2 className="text-xl font-semibold flex items-center gap-2 mb-4">
            <Trophy className="w-5 h-5 text-chart-4" />
            Achievements ({user.achievements.length})
          </h2>
          
          <div className="space-y-3">
            {user.achievements.map((achievement) => (
              <div key={achievement.id} className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg" data-testid={`achievement-${achievement.id}`}>
                <span className="text-2xl">{achievement.icon}</span>
                <div className="flex-1">
                  <div className="font-medium">{achievement.name}</div>
                  <div className="text-sm text-muted-foreground">{achievement.description}</div>
                </div>
                <div className="text-xs text-muted-foreground">
                  {new Date(achievement.earnedAt).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Job Matches */}
        <div className="achievement-card p-6">
          <h2 className="text-xl font-semibold flex items-center gap-2 mb-4">
            <Star className="w-5 h-5 text-chart-1" />
            Recent Job Matches
          </h2>
          
          {userMatches && userMatches.length > 0 ? (
            <div className="space-y-3">
              {userMatches.slice(0, 3).map((match: any) => (
                <div key={match.id} className="p-3 border border-border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <div className="font-medium" data-testid={`match-job-${match.id}`}>Job Match #{match.id}</div>
                    <div className="level-badge w-8 h-8 text-xs">{match.matchScore}%</div>
                  </div>
                  <div className="text-sm text-muted-foreground">{match.matchReason}</div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <Award className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>No job matches yet</p>
              <p className="text-sm">Play the matching game to find your perfect job!</p>
            </div>
          )}
        </div>

        {/* Job Preferences */}
        <div className="achievement-card p-6">
          <h2 className="text-xl font-semibold flex items-center gap-2 mb-4">
            <User className="w-5 h-5 text-chart-2" />
            Job Preferences
          </h2>
          
          <div className="space-y-4">
            <div>
              <div className="text-sm font-medium text-muted-foreground mb-1">Industries</div>
              <div className="flex flex-wrap gap-2">
                {user.jobPreferences?.industries?.map((industry) => (
                  <span key={industry} className="skill-chip text-xs">{industry}</span>
                ))}
              </div>
            </div>
            
            <div>
              <div className="text-sm font-medium text-muted-foreground mb-1">Preferred Locations</div>
              <div className="flex flex-wrap gap-2">
                {user.jobPreferences?.locations?.map((location) => (
                  <span key={location} className="skill-chip text-xs">{location}</span>
                ))}
              </div>
            </div>
            
            <div>
              <div className="text-sm font-medium text-muted-foreground mb-1">Salary Range</div>
              <div className="text-sm">
                ${user.jobPreferences?.salaryRange?.min?.toLocaleString()} - ${user.jobPreferences?.salaryRange?.max?.toLocaleString()}
              </div>
            </div>

            <div>
              <div className="text-sm font-medium text-muted-foreground mb-1">Work Style</div>
              <div className="capitalize text-sm">{user.jobPreferences?.workStyle}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}