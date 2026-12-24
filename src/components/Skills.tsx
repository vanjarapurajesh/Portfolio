import { useState } from 'react';
import { Code, Server, Cloud, Database, BarChart3, GitBranch } from 'lucide-react';

const groups = [
  { title: 'Programming', icon: Code, items: ['Python', 'SQL', 'Java', 'JavaScript'], area: 'Development' },
  { title: 'Backend & APIs', icon: Server, items: ['Flask', 'REST APIs'], area: 'Development' },
  { title: 'Data & machine learning', icon: BarChart3, items: ['NumPy', 'pandas', 'scikit-learn'], area: 'Data' },
  { title: 'Databases', icon: Database, items: ['MySQL', 'Amazon DynamoDB'], area: 'Data' },
  { title: 'Cloud · AWS', icon: Cloud, items: ['EC2', 'S3', 'Lambda', 'CloudWatch'], area: 'Cloud & tools' },
  { title: 'Developer tools', icon: GitBranch, items: ['Git', 'GitHub', 'Linux'], area: 'Cloud & tools' }
];

export default function Skills() {
  const [filter, setFilter] = useState('All');
  return (
    <section id="skills" aria-labelledby="skills-title" className="py-20 relative bg-[#0F172A]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h2 id="skills-title" className="text-center font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
          Technical <span className="text-cyan-400">Skills</span>
        </h2>
        <div className="w-12 h-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 mx-auto mt-4 rounded-full" />
        <div className="skill-tabs" role="group" aria-label="Filter skills">
          {['All', 'Development', 'Data', 'Cloud & tools'].map(label =>
            <button key={label} type="button" aria-pressed={filter === label} onClick={() => setFilter(label)}>{label}</button>
          )}
        </div>
        <div key={filter} className="skill-grid" aria-live="polite">
          {groups.filter(g => filter === 'All' || filter === g.area).map(({title, icon: Icon, items}) =>
            <article key={title} className="glass skill-tile">
              <h3 className="font-display"><Icon aria-hidden="true" />{title}</h3>
              <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
