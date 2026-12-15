export const projects = [
  {
    id: 1,
    title: 'Veterinary Clinic Simulator',
    category: 'Python',
    status: 'Personal project',
    description: 'A top-down veterinary clinic simulation inspired by real-world veterinary workflows, featuring clinic layouts, staff, patients, and task-based gameplay.',
    skills: ['Python', 'Pygame', 'Object-oriented programming', 'Game development'],
    detail: 'Developed a 2D simulation of a veterinary clinic, incorporating interactive environments, characters, and gameplay systems. The project explores how real-world veterinary workflows can be translated into an interactive game experience.',
    icon: '✳',
    featured: true
  },
  {
    id: 2,
    title: 'Veterinary Clinic Simulator — Unreal Engine',
    category: 'C++',
    status: 'In development',
    description: 'An Unreal Engine adaptation of my original veterinary clinic simulator, expanding the project into a more advanced game development environment.',
    skills: ['C++', 'Unreal Engine', 'Blueprints', 'Game development'],
    detail: 'Recreating the veterinary clinic simulation in Unreal Engine using C++ classes and Blueprints. Current development includes game-state management, patient data structures, appointment management, manager actors, and an in-game clock.',
    icon: '⌘',
    featured: false
  },
  {
    id: 3,
    title: 'Animal Game',
    category: 'Python',
    status: 'Course project',
    description: 'A two-player, animal-themed abstract strategy board game played on a 7×7 grid, featuring unique movement rules for different animal pieces.',
    skills: ['Python', 'Object-oriented programming', 'Inheritance', 'Polymorphism', 'Game logic'],
    detail: 'Developed an object-oriented board game with specialized piece classes, legal movement validation, sliding and jumping mechanics, piece captures, turn management, and win-condition detection.',
    icon: '♟',
    featured: false
  },
  {
    id: 4,
    title: 'Exercise Tracker',
    category: 'Web',
    status: 'Course project',
    description: 'A full-stack exercise tracking application built with React and a REST API backed by MongoDB.',
    skills: ['React', 'JavaScript', 'Node.js', 'Express', 'MongoDB', 'REST API'],
    detail: 'Developed a full-stack single-page application that allows users to create, view, update, and delete exercise records. Implemented a React frontend with a Node.js and Express backend connected to MongoDB through Mongoose.',
    icon: '▤',
    featured: false
  },
  {
    id: 5,
    title: 'HashMap Implementation',
    category: 'Python',
    status: 'Course project',
    description: 'A custom HashMap implementation exploring hash-based data storage, collision resolution, and efficient key-value operations.',
    skills: ['Python', 'Hash tables', 'Open addressing', 'Separate chaining', 'Data structures'],
    detail: 'Implemented a HashMap as part of CS 261 Data Structures. Explored two collision-resolution strategies: open addressing and separate chaining, along with core map operations and hash table behavior.',
    icon: '⌘',
    featured: false
  }
];

export const skillGroups = [
  { title: 'Languages', items: ['Python', 'C', 'C++', 'JavaScript', 'HTML', 'CSS'] },
  { title: 'Web & backend', items: ['React', 'Node.js', 'Express', 'MongoDB', 'REST APIs'] },
  { title: 'Tools & platforms', items: ['Git & GitHub', 'VS Code', 'Visual Studio', 'PyCharm', 'Unreal Engine'] },
  { title: 'Computer science', items: ['Data structures', 'Object-oriented programming', 'Algorithms', 'Memory management', 'Big-O analysis'] }
];