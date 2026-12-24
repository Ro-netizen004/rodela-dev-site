export const sampleProjects = [
  {
    id: 14,
    title: "Autonomous Hallway Navigation",
    description:
      "Built a differential-drive robot in MuJoCo that uses two rangefinders to steer down a 10 m hallway. I tested five proportional gains from the same off-center start to see how steering strength affected overshoot and how quickly the robot returned to the center.",
    link: "https://github.com/Ro-netizen004/mujoco-autonomous-navigation",
    site: "https://github.com/Ro-netizen004/mujoco-autonomous-navigation/blob/main/media/hallway.gif",
    siteLabel: "Demo",
    tech: ["Python", "MuJoCo", "NumPy", "Feedback Control"]
  },
  {
    id: 13,
    title: "Seam Carving for Image Resizing",
    description:
      "Implemented a content-aware image resizing algorithm that removes a thin path of low-energy pixels at each step. This lets the image shrink while preserving prominent edges and details in areas with higher visual contrast.",
    link: "https://colab.research.google.com/drive/1izHxWu5WNUpQb4QUR6tJ5tcRx8rc4pQw?usp=sharing",
    linkLabel: "Colab notebook",
    tech: ["Python", "Computer Vision", "Image Processing"]
  },
  {
    id: 12,
    title: "Search and Reinforcement Learning",
    description: "Implemented minimax with alpha-beta pruning for adversarial play in Pacman. In Gridworld, I implemented value iteration, prioritized sweeping and tabular Q-learning with epsilon-greedy exploration.",
    tech: ["Python", "Pacman", "Gridworld", "Reinforcement Learning"]
  },
  {
  id: 11,
  title: "WiCSE Full-Stack Website Platform",
  description:
    "Built and maintained the USF WiCSE website with React and Tailwind CSS. I integrated Google Calendar to display chapter events and maintained a Supabase database of more than 20 industry mentors for Coffee with WiCSE.",
  link: "https://github.com/Ro-netizen004/WICSE-website",
  site: "https://wicse-website.onrender.com/",
  tech: ["React", "Tailwind", "Supabase", "Google Calendar API", "Full-Stack"]
},
  {
    id: 15,
    title: "Billiard Ball Detection and Feature Matching",
    description: "Implemented the circular Hough transform from scratch to locate billiard balls. I also matched image features with SIFT and used RANSAC to reject inconsistent matches.",
    tech: ["Computer Vision", "SIFT", "RANSAC"]
  },
  {
    id: 16,
    title: "Evaluating Reward Models with RewardBench",
    description: "Divyansh Maurya and I compared ArmoRM, Zephyr, DeBERTa and Qwen across RewardBench categories. We examined where models differed in their judgments of safety and refusals.",
    tech: ["LLM Evaluation", "RewardBench"]
  },
  {
    id: 17,
    title: "EventHub Ticketing System",
    description: "Worked with Yasir Syed on an event ticketing system. I reviewed three project call transcripts to trace requirements for ticket purchases, event discovery and order history, then revised the C4 diagrams.",
    tech: ["Structurizr", "Software Architecture"]
  },
  {
    id: 10,
    title: "FuelSense – ML Prediction System",
    description:
      "Built a full-stack machine learning application that predicts vehicle fuel efficiency (MPG) using regression models trained on real automotive datasets. Designed a Flask API backend integrated with a React frontend for interactive inference and deployed the system for public use.",
    link: "https://github.com/Ro-netizen004/Efficiency-Predictor",
    site: "https://efficiency-predictor.onrender.com/",
    tech: ["Python", "Flask", "Scikit-learn", "React", "Full-Stack", "Machine Learning"]
  },

  {
    id: 9,
    title: "Graduate Admission Predictor",
    description:
      "Developed a full-stack ML web application that predicts graduate admission probability using a regression model trained on the Graduate Admissions dataset. Built a Flask backend API and React frontend with real-time prediction capabilities and model-driven insights.",
    link: "https://github.com/Ro-netizen004/GradAdmissionPredictor",
    site: "https://gradadmissionpredictor.onrender.com/",
    tech: ["Python", "Flask", "Scikit-learn", "React", "Full-Stack"]
  },

  {
    id: 8,
    title: "Linear Regression Analysis – Healthcare Dataset",
    description:
      "Implemented and analyzed a multiple linear regression model to predict diabetes disease progression using clinical variables such as BMI, blood pressure, and serum levels. Performed exploratory data analysis and model evaluation using Scikit-learn pipelines.",
    link: "https://github.com/Ro-netizen004/Machine-Learning-Practice/blob/main/linreg.ipynb",
    site: "https://github.com/Ro-netizen004/Machine-Learning-Practice/blob/main/linreg.ipynb",
    tech: ["Python", "Scikit-learn", "Pandas", "NumPy", "Data Analysis"]
  },

  {
    id: 1,
    title: "CreatorVerse – CRUD Web Platform",
    description:
      "Built a full-stack web application for managing and exploring content creators with CRUD functionality, search features, and persistent data storage using Supabase.",
    link: "https://github.com/Ro-netizen004/creatorverse",
    site: "https://web-103prework-creatorverse.onrender.com/",
    tech: ["React", "Supabase", "Full-Stack", "JavaScript"]
  },

  {
    id: 2,
    title: "Green Spaces API",
    description:
      "Developed a RESTful API using Node.js and Express to serve structured data about public green spaces worldwide, focusing on clean routing and scalable backend architecture.",
    link: "https://github.com/Ro-netizen004/Green-Spaces-API",
    tech: ["Node.js", "Express", "REST API", "JavaScript"]
  },

  {
    id: 3,
    title: "Weather Dashboard",
    description:
      "Built a React-based weather application integrating the OpenWeather API to display real-time weather data and forecasts with dynamic UI updates.",
    link: "https://github.com/Ro-netizen004/Weather-Web-App",
    site: "https://weatherapp.example.com",
    tech: ["React", "API Integration", "JavaScript"]
  },

  {
    id: 4,
    title: "Meme Generator",
    description:
      "Developed an interactive React application that allows users to generate memes with dynamic text overlays and real-time preview updates.",
    link: "https://github.com/Ro-netizen004/Meme-generator",
    site: "https://meme-generator-scrim.netlify.app/",
    tech: ["React", "JavaScript", "CSS"]
  },

  {
    id: 5,
    title: "Tenzies Game",
    description:
      "Built a React-based interactive dice game focusing on state management, component design, and user interaction logic.",
    link: "https://github.com/Ro-netizen004/Tenzies-with-React",
    site: "https://tenzieswithreact.netlify.app/",
    tech: ["React", "JavaScript", "Game Logic"]
  },

  {
    id: 6,
    title: "Random Password Generator",
    description:
      "Created a web tool that generates secure passwords based on user-defined criteria such as length and character types.",
    link: "https://github.com/Ro-netizen004/Random-password-generator",
    site: "https://random-password-gener.netlify.app/",
    tech: ["JavaScript", "HTML", "CSS", "Security Basics"]
  },

  {
    id: 7,
    title: "Unit Converter",
    description:
      "Developed a responsive unit conversion tool supporting multiple measurement categories with instant client-side calculations.",
    link: "https://github.com/Ro-netizen004/Unit-converter",
    site: "https://unit-converter-all-categories.netlify.app/",
    tech: ["JavaScript", "HTML", "CSS"]
  },
];