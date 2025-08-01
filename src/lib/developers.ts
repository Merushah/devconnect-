import { Developer } from '@/types/developer';

// Mock data for developers
export const mockDevelopers: Developer[] = [
  {
    id: '1',
    name: 'Alice Johnson',
    email: 'alice.johnson@email.com',
    skills: ['React', 'TypeScript', 'Node.js', 'MongoDB'],
    bio: 'Full-stack developer with 5 years of experience building modern web applications.',
    github: 'https://github.com/alicejohnson',
    linkedin: 'https://linkedin.com/in/alicejohnson',
    portfolio: 'https://alicejohnson.dev',
    experience: '5 years',
    location: 'San Francisco, CA',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face'
  },
  {
    id: '2',
    name: 'Bob Smith',
    email: 'bob.smith@email.com',
    skills: ['Python', 'Django', 'PostgreSQL', 'Docker'],
    bio: 'Backend developer passionate about scalable systems and clean code.',
    github: 'https://github.com/bobsmith',
    linkedin: 'https://linkedin.com/in/bobsmith',
    experience: '3 years',
    location: 'New York, NY',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
  },
  {
    id: '3',
    name: 'Carol Davis',
    email: 'carol.davis@email.com',
    skills: ['Vue.js', 'JavaScript', 'CSS', 'Figma'],
    bio: 'Frontend developer and UI/UX enthusiast creating beautiful user experiences.',
    github: 'https://github.com/caroldavis',
    linkedin: 'https://linkedin.com/in/caroldavis',
    portfolio: 'https://caroldavis.design',
    experience: '4 years',
    location: 'Austin, TX',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face'
  }
];

// Simple in-memory storage (in a real app, this would be a database)
let developers: Developer[] = [...mockDevelopers];

export const getDevelopers = (): Developer[] => {
  return developers;
};

export const getDeveloperById = (id: string): Developer | undefined => {
  return developers.find(dev => dev.id === id);
};

export const addDeveloper = (developer: Omit<Developer, 'id'>): Developer => {
  const newDeveloper: Developer = {
    ...developer,
    id: Date.now().toString(), // Simple ID generation
  };
  developers.push(newDeveloper);
  return newDeveloper;
};

export const updateDeveloper = (id: string, updatedData: Omit<Developer, 'id'>): Developer | null => {
  const index = developers.findIndex(dev => dev.id === id);
  if (index === -1) {
    return null;
  }
  
  developers[index] = { ...updatedData, id };
  return developers[index];
};

export const deleteDeveloper = (id: string): boolean => {
  const initialLength = developers.length;
  developers = developers.filter(dev => dev.id !== id);
  return developers.length < initialLength;
};
