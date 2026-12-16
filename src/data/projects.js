export const projects = [
  {
    id: 1,
    title: 'Veterinary Clinic Simulator',
    category: 'Python',
    status: 'Personal project',

    description:
      'A 2D, top-down veterinary clinic simulation game based on the daily operations of a veterinary practice.',

    skills: [
      'Python',
      'Pygame',
      'Object-oriented programming',
      'Game development'
    ],

    sections: [
      {
        title: 'Overview',
        content:
          'A veterinary clinic simulation inspired by my experience working in the field. The project brings a veterinary practice into a 2D game environment, with a clinic layout, staff, patients, and interactive elements based on everyday clinic operations.'
      },
      {
        title: 'Game Environment',
        content:
          'The game takes place in a top-down clinic with multiple rooms and designated areas for patients, clients, and staff. Each area contains furniture and interactive objects that help establish the clinic environment and provide opportunities for player interaction.'
      },
      {
        title: 'Gameplay & Systems',
        content:
          'Players can move through the clinic, navigate around obstacles, interact with objects, and engage with characters. The game also includes systems for managing clinic tasks and tracking the workday through an in-game clock.'
      },
      {
        title: 'Technical Implementation',
        content:
          'Developed in Python using Pygame. Object-oriented programming is used to organize the game’s entities, interactions, and systems into separate classes. This structure keeps different parts of the game organized and makes it easier to add functionality as development continues.'
      }
    ],

    icon: '✳',
    featured: true
  },

  {
    id: 2,
    title: 'Veterinary Clinic Simulator — Unreal Engine',
    category: 'C++',
    status: 'In development',

    description:
      'Adapting my original Veterinary Clinic Simulator to Unreal Engine, allowing for a more realistic 3D clinic environment and greater control over its design and functionality.',

    skills: [
      'C++',
      'Unreal Engine',
      'Blueprints',
      'Game development'
    ],

    sections: [
      {
        title: 'Overview',
        content:
          'The original simulator was built around a 2D, top-down clinic. The Unreal version takes the concept into 3D, with more freedom to design the clinic interior, arrange furniture and equipment, and create a more immersive environment for players to explore.'
      },
      {
        title: 'Game Architecture',
        content:
          'Built using C++ and Unreal Engine Blueprints, the project uses custom classes, actors, and game-state management to organize its gameplay systems. This architecture provides the structure needed to connect the clinic environment, its interactive elements, and the underlying simulation.'
      },
      {
        title: 'Gameplay Development',
        content:
          'The focus is on developing an interactive clinic environment that can support realistic veterinary workflows. Rather than simply recreating the original 2D mechanics, I’m working toward a more flexible simulation where the environment and its systems can accommodate increasingly detailed interactions and gameplay.'
      }
    ],

    icon: '⌘',
    featured: false
  },

  {
    id: 3,
    title: 'Animal Game',
    category: 'Python',
    status: 'Course project',

    description:
      'A two-player, animal-themed abstract strategy board game played on a 7×7 grid, featuring unique movement rules for different animal pieces.',

    skills: [
      'Python',
      'Object-oriented programming',
      'Inheritance',
      'Polymorphism',
      'Game logic'
    ],

    sections: [
      {
        title: 'Overview',
        content:
          'A turn-based strategy game where two players compete using animal pieces with distinct movement abilities. Players must use positioning and piece-specific rules to capture their opponent’s pieces and achieve the game’s win condition.'
      },
      {
        title: 'Game Mechanics',
        content:
          'Implemented piece-specific movement rules, including sliding and jumping, along with move validation, captures, turn management, and win-condition detection. The game evaluates each move according to the rules of the selected animal piece.'
      },
      {
        title: 'Technical Implementation',
        content:
          'Developed using object-oriented programming, with inheritance and polymorphism used to represent different animal piece types and their movement behaviors. This allows each piece to implement its own rules while sharing a common structure.'
      }
    ],

    icon: '♟',
    featured: false
  },

  {
    id: 4,
    title: 'Exercise Tracker',
    category: 'Web',
    status: 'Course project',

    description:
      'A full-stack exercise tracking application built with React, Node.js, Express, and MongoDB.',

    skills: [
      'React',
      'JavaScript',
      'Node.js',
      'Express',
      'MongoDB',
      'REST API'
    ],

    sections: [
      {
        title: 'Overview',
        content:
          'A single-page application that allows users to track exercise activities by creating, viewing, editing, and deleting records. Each entry stores details such as exercise name, repetitions, weight, unit of measurement, and date.'
      },
      {
        title: 'Frontend',
        content:
          'Built with React using reusable components to display exercise records and handle user interactions. React state manages form inputs and updates the interface as records are added, modified, or removed.'
      },
      {
        title: 'Backend & Database',
        content:
          'Developed a REST API with Node.js and Express to handle CRUD operations for exercise records. MongoDB stores the data, while Mongoose defines the exercise schema and manages database interactions.'
      }
    ],

    icon: '▤',
    featured: false
  },

  {
    id: 5,
    title: 'HashMap Implementation',
    category: 'Python',
    status: 'Course project',

    description:
      'Two custom HashMap implementations in Python exploring open addressing, separate chaining, and collision resolution.',

    skills: [
      'Python',
      'Hash tables',
      'Open addressing',
      'Separate chaining',
      'Data structures'
    ],

    sections: [
      {
        title: 'Overview',
        content:
          'Implemented as part of CS 261 Data Structures, this project involved building a HashMap from the ground up using a dynamic array. Two implementations explore different approaches to storing key-value pairs and handling hash collisions.'
      },
      {
        title: 'Collision Resolution',
        content:
          'Developed two approaches to collision resolution: open addressing with quadratic probing and separate chaining using linked lists. The open-addressing implementation uses tombstones to handle deleted entries, while separate chaining stores colliding entries within linked-list buckets.'
      },
      {
        title: 'HashMap Operations & Applications',
        content:
          'Implemented insertion, retrieval, updates, removal, resizing, and other fundamental HashMap operations. The separate-chaining implementation also supports a find_mode() function that uses key-value frequency counting to identify the most frequent value or values in a collection.'
      }
    ],

    icon: '⌘',
    featured: false
  }
];


export const skillGroups = [
  {
    title: 'Programming Languages',
    items: ['Python', 'C', 'C++', 'JavaScript']
  },
  {
    title: 'Web & Backend Technologies',
    items: ['HTML', 'CSS', 'RESTful APIs']
  },
  {
    title: 'Frameworks & Libraries',
    items: ['React', 'Node.js', 'Express.js', 'Mongoose', 'Pygame']
  },
  {
    title: 'Databases',
    items: ['MongoDB']
  },
  {
    title: 'Developer Tools',
    items: ['Git', 'GitHub', 'Visual Studio', 'VS Code']
  }
];