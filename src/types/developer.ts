// Define the Developer interface
export interface Developer {
  id: string;
  name: string;
  email: string;
  skills: string[];
  bio: string;
  github?: string;
  linkedin?: string;
  portfolio?: string;
  experience: string;
  location: string;
  avatar?: string;
}
