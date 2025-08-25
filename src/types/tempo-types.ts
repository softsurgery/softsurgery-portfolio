export interface Core {
  identifier: string;
  position: string;
  socials: {
    github: string;
    linkedin: string;
    twitter: string;
    mail: string;
  };
  summary: {
    projectsCount: number;
    experienceCount: number;
  };
  avatars: string[];
}

export interface Experience {
  position: string;
  company: string;
  location: string;
  start: string;
  end: string | null;
  description: string[];
}

export interface Education {
  degree: string;
  institution: string;
  location: string;
  start: string;
  end?: string;
  description?: string;
  skills: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  status: "Active" | "Expired";
  date: string;
  credentialId: string;
}
