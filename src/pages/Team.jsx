import React from 'react';
import { useAppData } from '../components/DataStore';

const Team = () => {
  const { appData } = useAppData();
  const teamMembers = appData.teamMembers;

  return (
    <div className="animate-fadeIn min-h-screen pb-12">
      {/* Header - Fully Responsive */}
      <header className="pt-12 pb-10 md:pt-20 md:pb-16 px-4 text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-purple-500 to-pink-500 bg-clip-text text-transparent">
          Team Members
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-text-muted max-w-2xl mx-auto px-4">
          Meet our amazing team members with different profiles
        </p>
      </header>

      {/* Team Grid - Mobile First */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="group bg-card-bg border border-border rounded-3xl p-8 transition-all duration-300 hover:border-primary/50 hover:shadow-2xl hover:-translate-y-3 flex flex-col items-center text-center"
            >
              {/* Avatar */}
              <div className="w-24 h-24 mb-6 bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-2xl flex items-center justify-center shadow-inner transition-transform group-hover:scale-110">
                <span className="text-5xl">👤</span>
              </div>

              {/* Name */}
              <h3 className="text-2xl font-bold text-text mb-6 capitalize tracking-tight">
                {member.name}
              </h3>

              {/* Info */}
              <div className="w-full space-y-4 text-sm">
                <div className="flex items-center justify-between py-3 border-b border-border/60 last:border-none">
                  <span className="text-text-muted flex items-center gap-2">
                    <span className="text-lg">🧓</span> Age
                  </span>
                  <span className="font-semibold text-text">{member.age} years</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-border/60 last:border-none">
                  <span className="text-text-muted flex items-center gap-2">
                    <span className="text-lg">📍</span> Location
                  </span>
                  <span className="font-semibold text-text">{member.city}</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-border/60 last:border-none">
                  <span className="text-text-muted flex items-center gap-2">
                    <span className="text-lg">💼</span> Role
                  </span>
                  <span className="font-semibold text-primary">{member.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Info Box - Responsive */}
        <div className="mt-12 mx-auto max-w-md">
          <div className="p-6 bg-primary/5 border border-primary/20 rounded-2xl text-center">
            <p className="text-text-muted text-sm leading-relaxed">
              This page demonstrates 4 cards with different values using array mapping
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Team;