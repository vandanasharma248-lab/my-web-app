import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search, Filter, MapPin, DollarSign, Clock, Building2, Glasses, Star } from "lucide-react";

export default function JobsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({
    location: "",
    experienceLevel: "",
    vrAccessible: false,
  });

  const { data: jobs, isLoading } = useQuery({
    queryKey: ["/api/jobs"],
    initialData: []
  });

  const { data: companies } = useQuery({
    queryKey: ["/api/companies"],
    initialData: []
  });

  // Filter jobs based on search and filters
  const filteredJobs = jobs.filter((job: any) => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation = !filters.location || job.location.toLowerCase().includes(filters.location.toLowerCase());
    const matchesExperience = !filters.experienceLevel || job.experienceLevel === filters.experienceLevel;
    const matchesVR = !filters.vrAccessible || job.isVRAccessible;
    
    return matchesSearch && matchesLocation && matchesExperience && matchesVR;
  });

  const getCompanyInfo = (companyId: number) => {
    return companies.find((c: any) => c.id === companyId);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Page Header */}
      <div className="text-center py-8">
        <h1 className="text-3xl font-bold mb-4">Discover Your Next Opportunity</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Browse jobs from innovative companies. Filter by your preferences and find roles that match your skills and personality.
        </p>
      </div>

      {/* Search and Filters */}
      <div className="achievement-card p-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <input
                type="text"
                placeholder="Search jobs by title or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                data-testid="input-search-jobs"
              />
            </div>
          </div>
          
          <div className="flex gap-3">
            <select
              value={filters.location}
              onChange={(e) => setFilters(prev => ({ ...prev, location: e.target.value }))}
              className="px-3 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              data-testid="select-location"
            >
              <option value="">All Locations</option>
              <option value="remote">Remote</option>
              <option value="new york">New York</option>
              <option value="san francisco">San Francisco</option>
              <option value="london">London</option>
            </select>
            
            <select
              value={filters.experienceLevel}
              onChange={(e) => setFilters(prev => ({ ...prev, experienceLevel: e.target.value }))}
              className="px-3 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              data-testid="select-experience"
            >
              <option value="">All Levels</option>
              <option value="Entry-level">Entry Level</option>
              <option value="Mid-level">Mid Level</option>
              <option value="Senior">Senior</option>
            </select>
            
            <label className="flex items-center gap-2 px-3 py-2 border border-border rounded-lg bg-background">
              <input
                type="checkbox"
                checked={filters.vrAccessible}
                onChange={(e) => setFilters(prev => ({ ...prev, vrAccessible: e.target.checked }))}
                className="rounded border-border"
                data-testid="checkbox-vr-accessible"
              />
              <Glasses className="w-4 h-4" />
              <span className="text-sm">VR Accessible</span>
            </label>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-muted-foreground">
          {isLoading ? "Loading..." : `${filteredJobs.length} job${filteredJobs.length !== 1 ? 's' : ''} found`}
        </p>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Filter className="w-4 h-4" />
          <span>Sorted by relevance</span>
        </div>
      </div>

      {/* Job Listings */}
      <div className="space-y-4">
        {isLoading ? (
          <div className="text-center py-12">
            <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading jobs...</p>
          </div>
        ) : filteredJobs.length === 0 ? (
          <div className="text-center py-12">
            <Building2 className="w-12 h-12 mx-auto mb-4 text-muted-foreground opacity-50" />
            <h3 className="text-lg font-semibold mb-2">No jobs found</h3>
            <p className="text-muted-foreground">Try adjusting your search filters to see more results.</p>
          </div>
        ) : (
          filteredJobs.map((job: any) => {
            const company = getCompanyInfo(job.companyId);
            return (
              <div key={job.id} className="achievement-card p-6 hover:border-primary/50 transition-colors" data-testid={`job-card-${job.id}`}>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-4">
                    <div className="text-3xl">{company?.logo || "🏢"}</div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-semibold" data-testid={`text-job-title-${job.id}`}>
                          {job.title}
                        </h3>
                        {job.isVRAccessible && (
                          <div className="flex items-center gap-1 px-2 py-1 bg-primary/20 text-primary text-xs rounded-full">
                            <Glasses className="w-3 h-3" />
                            VR Ready
                          </div>
                        )}
                      </div>
                      <p className="text-muted-foreground font-medium">{company?.name}</p>
                      <p className="text-muted-foreground mt-2">{job.description}</p>
                    </div>
                  </div>
                  <button
                    className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
                    data-testid={`button-apply-${job.id}`}
                  >
                    Apply Now
                  </button>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {job.requiredSkills?.map((skill: string) => (
                    <span key={skill} className="skill-chip text-xs" data-testid={`skill-${skill.toLowerCase()}`}>
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-6 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    <span>{job.location}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <DollarSign className="w-4 h-4" />
                    <span>{job.salary}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{job.experienceLevel}</span>
                  </div>
                  {job.personalityMatch && (
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4" />
                      <span>Best for {job.personalityMatch}</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Load More */}
      {filteredJobs.length > 0 && (
        <div className="text-center py-8">
          <button className="px-6 py-3 border border-border rounded-lg hover:bg-accent transition-colors">
            Load More Jobs
          </button>
        </div>
      )}
    </div>
  );
}