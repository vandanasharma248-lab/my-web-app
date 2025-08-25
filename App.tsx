import { Router, Route, Switch, Link, useLocation } from "wouter";
import { Gamepad2, User, Glasses, Building2, Trophy, Zap } from "lucide-react";
import HomePage from "./pages/HomePage";
import MatchGamePage from "./pages/MatchGamePage";
import ProfilePage from "./pages/ProfilePage";
import VRJobFairPage from "./pages/VRJobFairPage";
import JobsPage from "./pages/JobsPage";

function Navigation() {
  const [location] = useLocation();

  const navItems = [
    { path: "/", label: "Home", icon: Zap },
    { path: "/game", label: "Match Game", icon: Gamepad2 },
    { path: "/profile", label: "Profile", icon: User },
    { path: "/vr-jobfair", label: "VR Job Fair", icon: Glasses },
    { path: "/jobs", label: "Jobs", icon: Building2 },
  ];

  return (
    <nav className="bg-card border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <Link href="/" className="flex items-center px-4 text-xl font-bold text-primary">
              <Trophy className="w-6 h-6 mr-2" />
              JobMatch VR
            </Link>
          </div>
          <div className="flex space-x-8">
            {navItems.map(({ path, label, icon: Icon }) => (
              <Link
                key={path}
                href={path}
                className={`inline-flex items-center px-1 pt-1 text-sm font-medium transition-colors hover:text-primary ${
                  location === path
                    ? "text-primary border-b-2 border-primary"
                    : "text-muted-foreground"
                }`}
                data-testid={`nav-${label.toLowerCase().replace(" ", "-")}`}
              >
                <Icon className="w-4 h-4 mr-2" />
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background">
        <Navigation />
        <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <Switch>
            <Route path="/" component={HomePage} />
            <Route path="/game" component={MatchGamePage} />
            <Route path="/profile" component={ProfilePage} />
            <Route path="/vr-jobfair" component={VRJobFairPage} />
            <Route path="/jobs" component={JobsPage} />
            <Route>
              <div className="text-center py-20">
                <h1 className="text-4xl font-bold text-primary mb-4">404 - Page Not Found</h1>
                <p className="text-muted-foreground mb-8">The page you're looking for doesn't exist.</p>
                <Link href="/" className="text-primary hover:underline">
                  Return to Home
                </Link>
              </div>
            </Route>
          </Switch>
        </main>
      </div>
    </Router>
  );
}