import React, { createContext, useState, useContext } from 'react';

const DataContext = createContext();

export const DataProvider = ({ children }) => {
  const [appData, setAppData] = useState({
    services: [
      { id: 1, name: 'Web Development', description: 'Custom web applications built with React', price: '$2000' },
      { id: 2, name: 'UI/UX Design', description: 'Beautiful and responsive designs', price: '$1500' },
      { id: 3, name: 'Consulting', description: 'Technical guidance and strategy', price: '$1000' },
      { id: 4, name: 'Mobile App Dev', description: 'Cross-platform mobile applications', price: '$3000' },
    ],
    blogPosts: [
      { id: 1, title: 'Getting Started with React', author: 'AbdulRoqeeb Fatunbi', date: '2026-03-01', excerpt: 'Learn the basics of React and build your first component.' },
      { id: 2, title: 'Modern CSS Techniques', author: 'Bibson Oluwaseyi', date: '2026-02-28', excerpt: 'Explore the latest CSS features for responsive design.' },
      { id: 3, title: 'Web Performance Tips', author: 'AbdulGafar olajunwan', date: '2026-02-25', excerpt: 'Optimize your website for better performance.' },
      { id: 4, title: 'JavaScript Best Practices', author: 'Sarah Lee', date: '2026-02-20', excerpt: 'Write cleaner and more maintainable JavaScript code.' },
    ],
    userProfiles: [
      { id: 1, name: 'AbdulRoqeeb Fatunbi', role: 'Lead Developer', bio: 'Full-stack developer with 5+ years experience' },
      { id: 2, name: 'Bibson Oluwaseyi', role: 'UI/UX Designer', bio: 'Creative designer passionate about user experience' },
      { id: 3, name: 'AbdulGafar olajunwan', role: 'Project Manager', bio: 'Experienced in agile project management' },
    ],
    teamMembers: [
      { name: 'bibson', age: 21, city: 'San Francisco', role: 'Developer' },
      { name: 'michael', age: 25, city: 'New York', role: 'Designer' },
      { name: 'uzzi', age: 20, city: 'Chicago', role: 'Manager' },
      { name: 'gafar', age: 18, city: 'Austin', role: 'Analyst' }
    ],
    profileData: {
      name: 'AbdulRoqeeb Fatunbi',
      age: 17,
      city: 'Kwara, Nigeria',
    },
    contactInfo: {
      email: 'fatunbiabdulroqeeb@gmail.com',
      phone: '+234 707 742 6954',
      location: 'Nigeria, Kwara'
    }
  });

  const updateServices = (services) => setAppData(prev => ({ ...prev, services }));
  const updateBlogPosts = (blogPosts) => setAppData(prev => ({ ...prev, blogPosts }));
  const updateUserProfiles = (userProfiles) => setAppData(prev => ({ ...prev, userProfiles }));
  const updateTeamMembers = (teamMembers) => setAppData(prev => ({ ...prev, teamMembers }));
  const updateProfileData = (profileData) => setAppData(prev => ({ ...prev, profileData }));
  const updateContactInfo = (contactInfo) => setAppData(prev => ({ ...prev, contactInfo }));

  return (
    <DataContext.Provider value={{ appData, updateServices, updateBlogPosts, updateUserProfiles, updateTeamMembers, updateProfileData, updateContactInfo }}>
      {children}
    </DataContext.Provider>
  );
};

export const useAppData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useAppData must be used within DataProvider');
  }
  return context;
};
