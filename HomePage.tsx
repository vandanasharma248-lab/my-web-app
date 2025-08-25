import { Link } from "wouter";
import { Gamepad2, User, Glasses, Zap, Star, Trophy, Target } from "lucide-react";

export default function HomePage() {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <div className="text-center py-20 bg-gradient-to-br from-primary/10 to-chart-1/10 rounded-2xl">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-chart-1 bg-clip-text text-transparent">
            Find Your Perfect Career Through Play
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            Match with jobs that fit your unique personality and talents. 
            Build your gaming-style profile and explore virtual job fairs in VR!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/game">
              <button
                className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold flex items-center gap-2 hover:bg-primary/90 transition-colors"
                data-testid="button-start-game"
              >
                <Gamepad2 className="w-5 h-5" />
                Start Matching Game
              </button>
            </Link>
            <Link href="/vr-jobfair">
              <button
                className="px-8 py-3 border border-primary text-primary rounded-lg font-semibold flex items-center gap-2 hover:bg-primary/10 transition-colors vr-glow"
                data-testid="button-enter-vr"
              >
                <Glasses className="w-5 h-5" />
                Enter VR Job Fair
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid md:grid-cols-3 gap-8">
        <div className="achievement-card p-6 text-center">
          <div className="w-16 h-16 mx-auto mb-4 level-badge">
            <Target className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-semibold mb-3">Personality-Based Matching</h3>
          <p className="text-muted-foreground">
            Play interactive games that analyze your personality and match you with jobs that truly fit who you are.
          </p>
        </div>

        <div className="achievement-card p-6 text-center">
          <div className="w-16 h-16 mx-auto mb-4 level-badge">
            <Trophy className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-semibold mb-3">Gaming-Style Profiles</h3>
          <p className="text-muted-foreground">
            Level up your profile, earn achievements, and showcase your skills like a video game character.
          </p>
        </div>

        <div className="achievement-card p-6 text-center">
          <div className="w-16 h-16 mx-auto mb-4 level-badge">
            <Glasses className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-semibold mb-3">Virtual Reality Experience</h3>
          <p className="text-muted-foreground">
            Put on VR glasses and attend immersive job fairs where you can meet companies in 3D environments.
          </p>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-card border border-border rounded-xl p-8">
        <h2 className="text-2xl font-bold text-center mb-8">Platform Statistics</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl font-bold text-primary mb-2">15K+</div>
            <div className="text-muted-foreground">Job Matches Made</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-chart-2 mb-2">250+</div>
            <div className="text-muted-foreground">Companies</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-chart-3 mb-2">98%</div>
            <div className="text-muted-foreground">Satisfaction Rate</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-chart-4 mb-2">50+</div>
            <div className="text-muted-foreground">VR Experiences</div>
          </div>
        </div>
      </div>

      {/* Getting Started */}
      <div className="text-center py-16">
        <h2 className="text-3xl font-bold mb-6">Ready to Find Your Dream Job?</h2>
        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
          Join thousands of professionals who have discovered their perfect career match through our innovative platform.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/profile">
            <button
              className="px-6 py-3 bg-secondary text-secondary-foreground rounded-lg font-medium flex items-center gap-2 hover:bg-secondary/80 transition-colors"
              data-testid="button-create-profile"
            >
              <User className="w-5 h-5" />
              Create Your Profile
            </button>
          </Link>
          <Link href="/jobs">
            <button
              className="px-6 py-3 border border-border text-foreground rounded-lg font-medium flex items-center gap-2 hover:bg-accent transition-colors"
              data-testid="button-browse-jobs"
            >
              <Star className="w-5 h-5" />
              Browse Jobs
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}