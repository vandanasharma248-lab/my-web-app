import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Glasses, Play, Users, Building2, Clock, Headphones } from "lucide-react";
import { apiRequest, queryClient } from "@/lib/queryClient";

export default function VRJobFairPage() {
  const [isInVR, setIsInVR] = useState(false);
  const [selectedBooth, setSelectedBooth] = useState<number | null>(null);

  // Mock current user for demo
  const currentUserId = 1;

  const { data: companies } = useQuery({
    queryKey: ["/api/companies"],
    initialData: []
  });

  const { data: vrSessions } = useQuery({
    queryKey: [`/api/users/${currentUserId}/vr-sessions`],
    initialData: []
  });

  const startVRSessionMutation = useMutation({
    mutationFn: async (sessionData: any) => {
      return await apiRequest("/api/vr-sessions", {
        method: "POST",
        body: JSON.stringify(sessionData),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [`/api/users/${currentUserId}/vr-sessions`] });
    },
  });

  const enterVR = () => {
    setIsInVR(true);
    startVRSessionMutation.mutate({
      userId: currentUserId,
      sessionType: "job_fair",
      companiesVisited: [],
      interactionData: { startTime: new Date().toISOString() }
    });
  };

  const exitVR = () => {
    setIsInVR(false);
    setSelectedBooth(null);
  };

  const visitBooth = (companyId: number) => {
    setSelectedBooth(companyId);
    // In a real VR app, this would load the company's 3D environment
  };

  const vrEnabledCompanies = companies.filter((company: any) => company.isVREnabled);

  if (isInVR) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900/20 to-purple-900/20">
        <div className="vr-interface p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <Glasses className="w-8 h-8 text-primary animate-glow" />
              <h1 className="text-2xl font-bold">VR Job Fair - Virtual Space</h1>
            </div>
            <button
              onClick={exitVR}
              className="px-4 py-2 bg-destructive text-destructive-foreground rounded-lg hover:bg-destructive/90 transition-colors"
              data-testid="button-exit-vr"
            >
              Exit VR
            </button>
          </div>

          {selectedBooth ? (
            <VRBoothExperience 
              company={companies.find((c: any) => c.id === selectedBooth)} 
              onBack={() => setSelectedBooth(null)}
            />
          ) : (
            <div>
              <div className="text-center mb-8">
                <h2 className="text-xl font-semibold mb-2">Welcome to the Virtual Job Fair</h2>
                <p className="text-muted-foreground">
                  Put on your VR headset and walk around to visit company booths in 3D
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {vrEnabledCompanies.map((company: any) => (
                  <div key={company.id} className="vr-booth p-6" data-testid={`vr-booth-${company.id}`}>
                    <div className="text-center">
                      <div className="text-4xl mb-3">{company.logo}</div>
                      <h3 className="text-lg font-semibold mb-2">{company.name}</h3>
                      <p className="text-sm text-muted-foreground mb-4">{company.description}</p>
                      
                      <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground mb-4">
                        <Users className="w-4 h-4" />
                        <span>{company.size} employees</span>
                      </div>

                      <button
                        onClick={() => visitBooth(company.id)}
                        className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-all transform hover:scale-105"
                        data-testid={`button-visit-${company.id}`}
                      >
                        <div className="flex items-center justify-center gap-2">
                          <Play className="w-4 h-4" />
                          Enter Booth
                        </div>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* VR Job Fair Header */}
      <div className="text-center py-16 bg-gradient-to-br from-primary/10 to-chart-1/10 rounded-2xl">
        <div className="max-w-4xl mx-auto px-4">
          <div className="w-20 h-20 mx-auto mb-6 vr-glow rounded-full flex items-center justify-center bg-primary/20">
            <Glasses className="w-10 h-10 text-primary" />
          </div>
          <h1 className="text-4xl font-bold mb-4">Virtual Reality Job Fair</h1>
          <p className="text-xl text-muted-foreground mb-8">
            Put on your VR headset and explore immersive company booths. 
            Meet recruiters, view office spaces, and experience company culture in 3D.
          </p>
          
          {vrEnabledCompanies.length > 0 ? (
            <button
              onClick={enterVR}
              className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold text-lg flex items-center gap-3 mx-auto hover:bg-primary/90 transition-all transform hover:scale-105 vr-glow"
              data-testid="button-enter-vr-mode"
            >
              <Glasses className="w-6 h-6" />
              Enter VR Mode
            </button>
          ) : (
            <div className="text-muted-foreground">
              <p className="mb-4">No VR-enabled companies available at the moment.</p>
              <p className="text-sm">Check back later for new VR experiences!</p>
            </div>
          )}
        </div>
      </div>

      {/* VR Requirements */}
      <div className="achievement-card p-6">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <Headphones className="w-5 h-5" />
          VR Requirements
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="w-12 h-12 mx-auto mb-3 bg-primary/20 rounded-full flex items-center justify-center">
              <Glasses className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-medium mb-2">VR Headset</h3>
            <p className="text-sm text-muted-foreground">
              Compatible with Oculus, HTC Vive, or any WebXR-enabled device
            </p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 mx-auto mb-3 bg-chart-2/20 rounded-full flex items-center justify-center">
              <Users className="w-6 h-6 text-chart-2" />
            </div>
            <h3 className="font-medium mb-2">Stable Internet</h3>
            <p className="text-sm text-muted-foreground">
              High-speed connection recommended for best VR experience
            </p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 mx-auto mb-3 bg-chart-3/20 rounded-full flex items-center justify-center">
              <Clock className="w-6 h-6 text-chart-3" />
            </div>
            <h3 className="font-medium mb-2">Time Commitment</h3>
            <p className="text-sm text-muted-foreground">
              Each company booth takes 5-15 minutes to explore fully
            </p>
          </div>
        </div>
      </div>

      {/* Available VR Booths */}
      <div className="achievement-card p-6">
        <h2 className="text-xl font-semibold mb-6">Available VR Company Booths</h2>
        
        {vrEnabledCompanies.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {vrEnabledCompanies.map((company: any) => (
              <div key={company.id} className="border border-border rounded-lg p-4 hover:border-primary transition-colors">
                <div className="flex items-start gap-3 mb-3">
                  <div className="text-2xl">{company.logo}</div>
                  <div className="flex-1">
                    <h3 className="font-semibold" data-testid={`text-company-${company.id}`}>{company.name}</h3>
                    <p className="text-sm text-muted-foreground">{company.industry}</p>
                  </div>
                  <div className="px-2 py-1 bg-primary/20 text-primary text-xs rounded-full">
                    VR Ready
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-3">{company.description}</p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Building2 className="w-3 h-3" />
                  <span>{company.size} employees</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-muted-foreground">
            <Glasses className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>No VR-enabled companies available</p>
            <p className="text-sm">Companies are setting up their virtual booths. Check back soon!</p>
          </div>
        )}
      </div>

      {/* VR Session History */}
      {vrSessions.length > 0 && (
        <div className="achievement-card p-6">
          <h2 className="text-xl font-semibold mb-4">Your VR Session History</h2>
          <div className="space-y-3">
            {vrSessions.slice(0, 5).map((session: any) => (
              <div key={session.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <div>
                  <div className="font-medium capitalize">{session.sessionType.replace("_", " ")}</div>
                  <div className="text-sm text-muted-foreground">
                    {session.duration ? `${session.duration} minutes` : "In progress"}
                  </div>
                </div>
                <div className="text-sm text-muted-foreground">
                  {new Date(session.createdAt).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// VR Booth Experience Component
function VRBoothExperience({ company, onBack }: { company: any; onBack: () => void }) {
  const [currentView, setCurrentView] = useState<"lobby" | "office" | "meeting">("lobby");

  if (!company) return null;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold flex items-center gap-3">
          <span className="text-3xl">{company.logo}</span>
          {company.name} - Virtual Booth
        </h2>
        <button
          onClick={onBack}
          className="px-4 py-2 border border-border rounded-lg hover:bg-accent transition-colors"
          data-testid="button-back-to-fair"
        >
          Back to Job Fair
        </button>
      </div>

      <div className="grid md:grid-cols-4 gap-4 mb-6">
        <button
          onClick={() => setCurrentView("lobby")}
          className={`p-3 rounded-lg border transition-all ${
            currentView === "lobby" 
              ? "border-primary bg-primary/10" 
              : "border-border hover:border-primary/50"
          }`}
          data-testid="button-lobby-view"
        >
          <div className="text-2xl mb-1">🏢</div>
          <div className="text-sm font-medium">Company Lobby</div>
        </button>
        <button
          onClick={() => setCurrentView("office")}
          className={`p-3 rounded-lg border transition-all ${
            currentView === "office" 
              ? "border-primary bg-primary/10" 
              : "border-border hover:border-primary/50"
          }`}
          data-testid="button-office-view"
        >
          <div className="text-2xl mb-1">💼</div>
          <div className="text-sm font-medium">Office Tour</div>
        </button>
        <button
          onClick={() => setCurrentView("meeting")}
          className={`p-3 rounded-lg border transition-all ${
            currentView === "meeting" 
              ? "border-primary bg-primary/10" 
              : "border-border hover:border-primary/50"
          }`}
          data-testid="button-meeting-view"
        >
          <div className="text-2xl mb-1">👥</div>
          <div className="text-sm font-medium">Meet Team</div>
        </button>
        <button className="p-3 rounded-lg border border-border hover:border-primary/50 transition-all">
          <div className="text-2xl mb-1">📋</div>
          <div className="text-sm font-medium">Apply Now</div>
        </button>
      </div>

      <div className="vr-interface p-8 min-h-96">
        {currentView === "lobby" && (
          <div className="text-center space-y-4">
            <h3 className="text-xl font-semibold">Welcome to {company.name}</h3>
            <div className="text-6xl mb-4">🏢</div>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {company.description} Step into our virtual lobby and explore what makes our company special.
            </p>
            <div className="grid grid-cols-2 gap-4 max-w-md mx-auto mt-6">
              <div className="p-3 bg-muted/50 rounded-lg">
                <div className="font-medium">Industry</div>
                <div className="text-sm text-muted-foreground">{company.industry}</div>
              </div>
              <div className="p-3 bg-muted/50 rounded-lg">
                <div className="font-medium">Team Size</div>
                <div className="text-sm text-muted-foreground">{company.size}</div>
              </div>
            </div>
          </div>
        )}

        {currentView === "office" && (
          <div className="text-center space-y-4">
            <h3 className="text-xl font-semibold">Office Tour</h3>
            <div className="text-6xl mb-4">🏢</div>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Take a virtual walk through our modern offices. See our collaborative workspaces, 
              relaxation areas, and state-of-the-art technology.
            </p>
            <div className="bg-muted/30 p-6 rounded-lg max-w-2xl mx-auto">
              <div className="text-sm text-muted-foreground">
                🖥️ Open workspaces • 🍕 Kitchen & cafe • 🎮 Game room • 🧘 Wellness areas
              </div>
            </div>
          </div>
        )}

        {currentView === "meeting" && (
          <div className="text-center space-y-4">
            <h3 className="text-xl font-semibold">Meet Our Team</h3>
            <div className="text-6xl mb-4">👥</div>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Connect with our team members and hiring managers. Ask questions about company culture, 
              career growth, and current openings.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto mt-6">
              <div className="p-4 bg-muted/50 rounded-lg">
                <div className="text-2xl mb-2">👩‍💼</div>
                <div className="font-medium">Sarah Johnson</div>
                <div className="text-sm text-muted-foreground">HR Manager</div>
              </div>
              <div className="p-4 bg-muted/50 rounded-lg">
                <div className="text-2xl mb-2">👨‍💻</div>
                <div className="font-medium">Mike Chen</div>
                <div className="text-sm text-muted-foreground">Tech Lead</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}