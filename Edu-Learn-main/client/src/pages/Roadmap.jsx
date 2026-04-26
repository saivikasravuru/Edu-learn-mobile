import React, { useState } from 'react';
import BottomNav from '../components/BottomNav';
import './Roadmap.css';

const roadmaps = [
  {
    id: 'webdev',
    title: 'Web Development',
    icon: '🌐',
    color: '#6c63ff',
    bg: '#f0edff',
    desc: 'Full-stack web developer path',
    duration: '6-8 months',
    steps: [
      { title: 'HTML & CSS Basics', desc: 'Learn structure and styling of web pages. Master tags, selectors, flexbox, grid.', duration: '3 weeks', resources: ['MDN Web Docs', 'freeCodeCamp', 'CSS Tricks'] },
      { title: 'JavaScript Fundamentals', desc: 'Variables, functions, DOM manipulation, events, ES6+ features.', duration: '4 weeks', resources: ['javascript.info', 'Eloquent JavaScript', 'You Don\'t Know JS'] },
      { title: 'React.js', desc: 'Component-based UI, hooks, state management, routing with React Router.', duration: '5 weeks', resources: ['React Docs', 'Scrimba React Course', 'Edu-Learn React Course'] },
      { title: 'Node.js & Express', desc: 'Backend development, REST APIs, middleware, authentication with JWT.', duration: '4 weeks', resources: ['Node.js Docs', 'The Odin Project', 'Edu-Learn Node Course'] },
      { title: 'Database (MongoDB)', desc: 'NoSQL databases, CRUD operations, Mongoose ORM, data modelling.', duration: '3 weeks', resources: ['MongoDB University', 'Mongoose Docs'] },
      { title: 'Deployment & DevOps', desc: 'Git, GitHub, Vercel/Netlify deployment, CI/CD basics, Docker intro.', duration: '2 weeks', resources: ['GitHub Docs', 'Vercel', 'Docker Docs'] },
    ]
  },
  {
    id: 'python',
    title: 'Python & Data Science',
    icon: '🐍',
    color: '#22c55e',
    bg: '#f0fdf4',
    desc: 'Python programming & data analysis',
    duration: '5-7 months',
    steps: [
      { title: 'Python Basics', desc: 'Syntax, data types, loops, functions, OOP concepts in Python.', duration: '3 weeks', resources: ['Python.org', 'Automate the Boring Stuff', 'Python Crash Course'] },
      { title: 'NumPy & Pandas', desc: 'Array operations, data manipulation, dataframes, data cleaning.', duration: '3 weeks', resources: ['NumPy Docs', 'Pandas Docs', 'Kaggle Learn'] },
      { title: 'Data Visualization', desc: 'Matplotlib, Seaborn, Plotly for creating charts and dashboards.', duration: '2 weeks', resources: ['Matplotlib Docs', 'Seaborn Gallery', 'Plotly Docs'] },
      { title: 'Machine Learning', desc: 'Scikit-learn, regression, classification, clustering, model evaluation.', duration: '6 weeks', resources: ['Scikit-learn Docs', 'Hands-on ML Book', 'Coursera Andrew Ng'] },
      { title: 'Deep Learning', desc: 'Neural networks with TensorFlow/Keras, CNNs, RNNs, transfer learning.', duration: '6 weeks', resources: ['TensorFlow.org', 'fast.ai', 'Deep Learning Specialization'] },
    ]
  },
  {
    id: 'java',
    title: 'Java & Android',
    icon: '☕',
    color: '#f59e0b',
    bg: '#fffbeb',
    desc: 'Java programming & Android apps',
    duration: '6-9 months',
    steps: [
      { title: 'Java Fundamentals', desc: 'OOP, classes, inheritance, interfaces, exception handling, collections.', duration: '4 weeks', resources: ['Oracle Java Docs', 'Java Programming MOOC', 'Head First Java'] },
      { title: 'Data Structures & Algorithms', desc: 'Arrays, linked lists, trees, sorting, searching, dynamic programming.', duration: '5 weeks', resources: ['LeetCode', 'GeeksforGeeks', 'Cracking the Coding Interview'] },
      { title: 'Android Development', desc: 'Activities, Fragments, RecyclerView, Intents, Jetpack components.', duration: '6 weeks', resources: ['Android Developers', 'Google Codelabs', 'Edu-Learn Android Course'] },
      { title: 'Databases on Android', desc: 'Room database, SQLite, local storage, Shared Preferences.', duration: '3 weeks', resources: ['Room Docs', 'Android Storage Docs'] },
      { title: 'REST APIs & Networking', desc: 'Retrofit, OkHttp, JSON parsing, API integration in Android apps.', duration: '3 weeks', resources: ['Retrofit Docs', 'Android Networking Tutorials'] },
      { title: 'Play Store Publishing', desc: 'App signing, testing, Play Console, ASO, app monetization.', duration: '2 weeks', resources: ['Play Console Help', 'Android Launch Checklist'] },
    ]
  },
  {
    id: 'cpp',
    title: 'C / C++ Programming',
    icon: '⚙️',
    color: '#ef4444',
    bg: '#fef2f2',
    desc: 'Systems programming & competitive coding',
    duration: '4-6 months',
    steps: [
      { title: 'C Language Basics', desc: 'Variables, pointers, arrays, strings, functions, file I/O in C.', duration: '4 weeks', resources: ['K&R C Book', 'TutorialsPoint C', 'CS50 on edX'] },
      { title: 'Memory Management', desc: 'Dynamic allocation, malloc/free, stack vs heap, memory leaks.', duration: '2 weeks', resources: ['Valgrind Docs', 'C Memory Management Guide'] },
      { title: 'C++ Fundamentals', desc: 'Classes, objects, templates, STL, smart pointers, move semantics.', duration: '5 weeks', resources: ['cppreference.com', 'learncpp.com', 'C++ Primer Book'] },
      { title: 'STL & Algorithms', desc: 'Vectors, maps, sets, iterators, algorithms library, complexity analysis.', duration: '3 weeks', resources: ['cppreference STL', 'Competitive Programmer\'s Handbook'] },
      { title: 'Competitive Programming', desc: 'Problem solving, dynamic programming, graph theory, segment trees.', duration: '8 weeks', resources: ['Codeforces', 'AtCoder', 'USACO Guide'] },
    ]
  },
];

export default function Roadmap() {
  const [selected, setSelected] = useState(null);
  const [openStep, setOpenStep] = useState(null);

  if (selected) {
    const rm = roadmaps.find(r => r.id === selected);
    return (
      <div className="roadmap-page">
        <div className="roadmap-detail-header" style={{ background: rm.bg, borderBottom: `3px solid ${rm.color}` }}>
          <button className="back-btn" onClick={() => { setSelected(null); setOpenStep(null); }}>← Back</button>
          <div className="detail-title-row">
            <span className="detail-icon">{rm.icon}</span>
            <div>
              <h1 style={{ color: rm.color }}>{rm.title}</h1>
              <p>{rm.duration} • {rm.steps.length} stages</p>
            </div>
          </div>
        </div>
        <div className="steps-list">
          {rm.steps.map((step, i) => (
            <div key={i} className={`step-card ${openStep === i ? 'open' : ''}`}>
              <div className="step-header" onClick={() => setOpenStep(openStep === i ? null : i)}>
                <div className="step-num" style={{ background: rm.color }}>{i + 1}</div>
                <div className="step-info">
                  <h3>{step.title}</h3>
                  <span className="step-duration">⏱ {step.duration}</span>
                </div>
                <span className="step-arrow">{openStep === i ? '▲' : '▼'}</span>
              </div>
              {openStep === i && (
                <div className="step-body">
                  <p className="step-desc">{step.desc}</p>
                  <div className="step-resources">
                    <h4>📚 Resources</h4>
                    <div className="resource-tags">
                      {step.resources.map((r, j) => (
                        <span key={j} className="resource-tag" style={{ background: rm.bg, color: rm.color }}>{r}</span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
        <BottomNav />
      </div>
    );
  }

  return (
    <div className="roadmap-page">
      <div className="roadmap-header">
        <h1>Learning Roadmaps</h1>
        <p>Choose a path and start your journey</p>
      </div>
      <div className="roadmap-grid">
        {roadmaps.map(rm => (
          <div key={rm.id} className="roadmap-card" style={{ background: rm.bg, border: `2px solid ${rm.color}22` }} onClick={() => setSelected(rm.id)}>
            <div className="rm-icon" style={{ background: rm.color + '22' }}>{rm.icon}</div>
            <h2 style={{ color: rm.color }}>{rm.title}</h2>
            <p>{rm.desc}</p>
            <div className="rm-meta">
              <span>⏱ {rm.duration}</span>
              <span>📋 {rm.steps.length} stages</span>
            </div>
            <button className="rm-btn" style={{ background: rm.color }}>View Roadmap →</button>
          </div>
        ))}
      </div>
      <BottomNav />
    </div>
  );
}
