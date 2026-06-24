export interface Project {
  id: string;
  title: string;
  category: 'ai' | 'ds' | 'python' | 'all';
  description: string;
  image: string;
  tags: string[];
  githubUrl: string;
  liveUrl?: string;
  features?: string[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  verificationUrl?: string;
  skillsLearned: string[];
}

export interface Achievement {
  id: string;
  title: string;
  event: string;
  organizer: string;
  date: string;
  description: string;
  awardType: 'first' | 'runner-up' | 'participation' | 'special';
}

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  subject?: string;
  message: string;
  timestamp: string;
}
