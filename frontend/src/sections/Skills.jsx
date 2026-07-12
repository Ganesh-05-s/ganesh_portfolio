import React from 'react';
import { skillCategories } from '../data/portfolioData';
import SectionTitle from '../components/SectionTitle';
import SkillCard from '../components/SkillCard';

export default function Skills() {
  return (
    <section id="skills" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Skills"
          title="Technologies I Work With"
          subtitle="A curated set of tools and technologies I've used to build modern web and mobile applications."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillCategories.map((cat, index) => (
            <SkillCard
              key={cat.category}
              category={cat.category}
              skills={cat.skills}
              icon={cat.icon}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
