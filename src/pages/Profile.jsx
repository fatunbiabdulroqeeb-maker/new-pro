import React from 'react';
import { useAppData } from '../components/DataStore';

const Profile = () => {
  const { appData } = useAppData();
  const { name, age, city } = appData.profileData;

  const userInfo = [
    { label: 'Name', value: name, icon: '👤' },
    { label: 'Age', value: `${age} years old`, icon: '🎂' },
    { label: 'City', value: city, icon: '🏙️' },
    { label: 'Status', value: 'Active', icon: '✅' }
  ];

  return (
    <div className="animate-fadeIn">
      {/* Header Section */}
      <header className="py-12 text-center mb-12">
        <h1 className="text-5xl font-bold mb-4 text-gradient">page profile</h1>
        <p className="text-xl text-text-muted mb-2">Welcome, {name}!</p>
        <p className="text-text-muted">Your personalized profile dashboard</p>
      </header>

      {/* Profile Cards */}
      <section className="max-w-4xl mx-auto mb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {userInfo.map((info, index) => (
            <div key={index} className="p-6 bg-card-bg border border-border rounded-xl hover-lift hover:border-primary">
              <div className="flex items-center gap-4 mb-3">
                <span className="text-4xl">{info.icon}</span>
                <h3 className="font-semibold text-text-muted uppercase text-xs tracking-wide">{info.label}</h3>
              </div>
              <p className="text-2xl font-bold">{info.value}</p>
            </div>
          ))}
        </div>

        {/* Code Example */}
        <div className="p-6 bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 rounded-xl mb-12">
          <h3 className="font-bold mb-4 text-lg">Props Passing Example</h3>
          <div className="bg-bg rounded-lg p-4">
            <code className="text-text-muted text-sm">
              &lt;Profile name="{name}" age={age} city="{city}" /&gt;
            </code>
          </div>
        </div>

        {/* Team Members */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {appData.userProfiles.map(member => (
              <div key={member.id} className="p-6 bg-card-bg border border-border rounded-xl hover-lift hover:border-primary text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl">👤</span>
                </div>
                <h4 className="text-lg font-bold mb-1">{member.name}</h4>
                <p className="text-primary font-semibold text-sm mb-2">{member.role}</p>
                <p className="text-text-muted text-sm">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-4xl mx-auto p-8 bg-card-bg border border-border rounded-xl">
        <h2 className="text-2xl font-bold mb-6">Quick Stats</h2>
        <div className="grid grid-cols-3 gap-6">
          <div className="text-center">
            <p className="text-3xl font-bold text-primary">100%</p>
            <p className="text-text-muted text-sm mt-2">Profile Complete</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-secondary">50+</p>
            <p className="text-text-muted text-sm mt-2">Projects Done</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-accent">99%</p>
            <p className="text-text-muted text-sm mt-2">Success Rate</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Profile;
