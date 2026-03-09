import React from 'react';
import { useAppData } from '../components/DataStore';

const Profile = () => {
  const { appData } = useAppData();
  const { name, age, city } = appData.profileData;

  const userInfo = [
    { label: 'Name', value: name, icon: '👤' },
    { label: 'Age', value: `${age} years old`, icon: '🎂' },
    { label: 'City', value: city, icon: '🏙️' },
    { label: 'Status', value: 'Active', icon: '✅' },
  ];

  return (
    <div className="animate-fadeIn min-h-screen pb-16">
      {/* Header Section - Responsive */}
      <header className="py-10 md:py-16 text-center px-4">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          Profile
        </h1>
        <p className="text-xl text-text-muted mb-2">Welcome back, {name}!</p>
        <p className="text-text-muted max-w-md mx-auto">
          Your personalized profile dashboard
        </p>
      </header>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Info Cards */}
        <section className="mb-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {userInfo.map((info, index) => (
              <div
                key={index}
                className="p-6 bg-card-bg border border-border rounded-2xl hover:border-primary/60 transition-all duration-300 hover:-translate-y-1 group"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-4xl transition-transform group-hover:scale-110">
                    {info.icon}
                  </div>
                  <h3 className="font-semibold uppercase text-xs tracking-[0.125em] text-text-muted">
                    {info.label}
                  </h3>
                </div>
                <p className="text-2xl md:text-3xl font-bold text-text break-words">
                  {info.value}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Code Example Card */}
        <div className="mb-16 p-6 md:p-8 bg-gradient-to-br from-primary/5 via-secondary/5 to-transparent border border-primary/20 rounded-3xl">
          <h3 className="font-bold text-lg mb-5 flex items-center gap-2 text-text">
            <span className="text-primary">💻</span> Props Passing Example
          </h3>
          <div className="bg-bg/80 border border-border rounded-2xl p-5 overflow-x-auto">
            <code className="text-text-muted text-sm whitespace-nowrap font-mono">
              &lt;Profile name="{name}" age={'{'}age{'}'} city="{city}" /&gt;
            </code>
          </div>
        </div>

        {/* Team Members Section */}
        <section className="mb-16">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-text text-center md:text-left">
            Our Amazing Team
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {appData.userProfiles.map((member) => (
              <div
                key={member.id}
                className="p-8 bg-card-bg border border-border rounded-3xl hover:border-primary/60 transition-all duration-300 hover:-translate-y-2 text-center group"
              >
                <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center shadow-inner group-hover:rotate-6 transition-transform">
                  <span className="text-4xl">👤</span>
                </div>
                <h4 className="text-xl font-bold text-text mb-1">{member.name}</h4>
                <p className="text-primary font-semibold mb-4">{member.role}</p>
                <p className="text-text-muted text-sm leading-relaxed line-clamp-3">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Quick Stats Section */}
        <section className="max-w-4xl mx-auto">
          <div className="bg-card-bg border border-border rounded-3xl p-8 md:p-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-10 text-center">Quick Stats</h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 md:gap-12">
              <div className="text-center">
                <div className="text-5xl md:text-6xl font-bold text-primary mb-3">100%</div>
                <p className="text-text-muted font-medium">Profile Complete</p>
              </div>
              <div className="text-center">
                <div className="text-5xl md:text-6xl font-bold text-secondary mb-3">50+</div>
                <p className="text-text-muted font-medium">Projects Completed</p>
              </div>
              <div className="text-center">
                <div className="text-5xl md:text-6xl font-bold text-accent mb-3">99%</div>
                <p className="text-text-muted font-medium">Success Rate</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Profile;