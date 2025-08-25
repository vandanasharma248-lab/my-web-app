import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { ChevronRight, Gamepad2, Trophy, Zap, Star } from "lucide-react";
import { apiRequest, queryClient } from "@/lib/queryClient";

interface GameQuestion {
  id: string;
  type: "personality" | "skills";
  question: string;
  options: string[];
}

const gameQuestions: GameQuestion[] = [
  {
    id: "work_style",
    type: "personality", 
    question: "How do you prefer to work?",
    options: ["Collaboratively with teams", "Independently with autonomy", "Mix of both", "Leading others"]
  },
  {
    id: "problem_solving",
    type: "personality",
    question: "When facing a challenge, you tend to:",
    options: ["Analyze data and research", "Brainstorm creative solutions", "Break it into logical steps", "Discuss with others"]
  },
  {
    id: "tech_skills",
    type: "skills",
    question: "Which technical skills do you have?",
    options: ["Programming/Coding", "Design/Graphics", "Data Analysis", "Marketing/Social Media"]
  },
  {
    id: "soft_skills", 
    type: "skills",
    question: "What are your strongest soft skills?",
    options: ["Communication", "Leadership", "Creativity", "Problem-solving"]
  },
  {
    id: "work_environment",
    type: "personality",
    question: "Your ideal work environment is:",
    options: ["Fast-paced and dynamic", "Calm and structured", "Creative and flexible", "Challenging and competitive"]
  }
];

export default function MatchGamePage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [gameComplete, setGameComplete] = useState(false);
  const [showResults, setShowResults] = useState(false);

  // Simple user for demo (in real app, would get from auth)
  const currentUserId = 1;

  const matchGameMutation = useMutation({
    mutationFn: async (gameData: { userId: number; personalityAnswers: string[]; skillAnswers: string[] }) => {
      return await apiRequest("/api/match-game", {
        method: "POST",
        body: JSON.stringify(gameData),
      });
    },
    onSuccess: () => {
      setShowResults(true);
      queryClient.invalidateQueries({ queryKey: ["/api/matches"] });
    },
  });

  const handleAnswer = (answer: string) => {
    const question = gameQuestions[currentQuestion];
    setAnswers(prev => ({ ...prev, [question.id]: answer }));

    if (currentQuestion < gameQuestions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      setGameComplete(true);
      processGameResults();
    }
  };

  const processGameResults = () => {
    const personalityAnswers = Object.entries(answers)
      .filter(([key]) => gameQuestions.find(q => q.id === key)?.type === "personality")
      .map(([_, value]) => value.toLowerCase());
    
    const skillAnswers = Object.entries(answers)
      .filter(([key]) => gameQuestions.find(q => q.id === key)?.type === "skills")
      .map(([_, value]) => value.toLowerCase());

    matchGameMutation.mutate({
      userId: currentUserId,
      personalityAnswers,
      skillAnswers,
    });
  };

  const resetGame = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setGameComplete(false);
    setShowResults(false);
  };

  if (showResults && matchGameMutation.data) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="w-20 h-20 mx-auto mb-4 level-badge">
            <Trophy className="w-10 h-10" />
          </div>
          <h1 className="text-3xl font-bold mb-4">Your Job Matches!</h1>
          <p className="text-muted-foreground">We found these jobs that match your personality and skills:</p>
        </div>

        <div className="space-y-6">
          {matchGameMutation.data.gameResults.map((result: any, index: number) => (
            <div key={result.job.id} className="achievement-card p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl font-bold text-primary">#{index + 1}</span>
                    <h3 className="text-xl font-semibold" data-testid={`text-job-title-${result.job.id}`}>
                      {result.job.title}
                    </h3>
                    <div className="level-badge w-12 h-12 text-sm">
                      {result.score}%
                    </div>
                  </div>
                  <p className="text-muted-foreground mb-3">{result.job.description}</p>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {result.job.requiredSkills?.map((skill: string) => (
                      <span key={skill} className="skill-chip" data-testid={`skill-${skill.toLowerCase()}`}>
                        {skill}
                      </span>
                    ))}
                  </div>
                  <p className="text-sm text-primary">
                    <strong>Match Reason:</strong> {result.matchReason}
                  </p>
                  <div className="flex gap-2 mt-3 text-sm text-muted-foreground">
                    <span>📍 {result.job.location}</span>
                    <span>💰 {result.job.salary}</span>
                    <span>📊 {result.job.experienceLevel}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <button
            onClick={resetGame}
            className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold mr-4 hover:bg-primary/90 transition-colors"
            data-testid="button-play-again"
          >
            Play Again
          </button>
          <button
            onClick={() => window.location.href = "/profile"}
            className="px-6 py-3 border border-primary text-primary rounded-lg font-semibold hover:bg-primary/10 transition-colors"
            data-testid="button-view-profile"
          >
            View Profile
          </button>
        </div>
      </div>
    );
  }

  if (gameComplete && matchGameMutation.isPending) {
    return (
      <div className="max-w-2xl mx-auto text-center py-20">
        <div className="animate-spin w-12 h-12 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
        <h2 className="text-2xl font-bold mb-4">Finding Your Perfect Matches...</h2>
        <p className="text-muted-foreground">Our AI is analyzing your responses to find the best job matches for you.</p>
      </div>
    );
  }

  const question = gameQuestions[currentQuestion];
  const progress = ((currentQuestion + 1) / gameQuestions.length) * 100;

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Gamepad2 className="w-8 h-8 text-primary" />
          <h1 className="text-3xl font-bold">Career Matching Game</h1>
        </div>
        <p className="text-muted-foreground">
          Answer a few questions to discover jobs that match your personality and skills
        </p>
      </div>

      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between text-sm text-muted-foreground mb-2">
          <span>Question {currentQuestion + 1} of {gameQuestions.length}</span>
          <span>{Math.round(progress)}% Complete</span>
        </div>
        <div className="w-full bg-muted rounded-full h-2">
          <div 
            className="bg-primary h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      {/* Question Card */}
      <div className="achievement-card p-8 mb-6">
        <div className="flex items-center gap-3 mb-6">
          {question.type === "personality" ? (
            <Star className="w-6 h-6 text-chart-1" />
          ) : (
            <Zap className="w-6 h-6 text-chart-3" />
          )}
          <span className="text-sm font-medium text-muted-foreground uppercase">
            {question.type === "personality" ? "Personality" : "Skills"}
          </span>
        </div>

        <h2 className="text-xl font-semibold mb-6" data-testid="text-question">
          {question.question}
        </h2>

        <div className="space-y-3">
          {question.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswer(option)}
              className="w-full p-4 text-left border border-border rounded-lg hover:border-primary hover:bg-primary/5 transition-all group"
              data-testid={`button-option-${index}`}
            >
              <div className="flex items-center justify-between">
                <span className="font-medium">{option}</span>
                <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Previous answers preview */}
      {Object.keys(answers).length > 0 && (
        <div className="text-center text-sm text-muted-foreground">
          <p>Previous answers: {Object.keys(answers).length}</p>
        </div>
      )}
    </div>
  );
}