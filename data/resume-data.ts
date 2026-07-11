// Personal Information
export const personalInfo = {
  name: 'Vaibhav Mittal',
  title: 'Full Stack Developer',
  email: 'vaibhavmittalaln@gmail.com',
  phone: '+91-9729066190',
  linkedin: 'vaibhav-mittal-iitk7627',
  github: 'vaibhavmi',
  location: 'India',
  resumeFile: '/resume/Vaibhav-Resume.pdf',
};

// About Me
export const about = {
  bio: `Full Stack Developer with 5+ years of experience at SAP Labs India, specializing in distributed systems,
  microservices architecture, and event-driven design. Passionate about building scalable, robust backend systems
  using Java Spring, Apache Kafka, and cloud technologies. IIT Kanpur Computer Science graduate with a strong
  foundation in algorithms and system design.`,
  highlights: [
    '5+ years at SAP Labs India',
    'IIT Kanpur Graduate (CSE)',
    'JEE Advanced AIR 209',
    'Expertise in distributed systems & Kafka',
  ],
};

// Work Experience
export const workExperience = [
  {
    company: 'SAP Labs India',
    position: 'Software Developer',
    duration: 'Apr 2023 - Present',
    description: [
      'Implemented the Outbox Pattern to ensure at-least-once message delivery and maintain transactional consistency',
      'Contributed to the development of case runtime, a pioneering new service leveraging Flowable CMMN notation',
      'Utilized Kafka to implement asynchronous service-to-service communication, enhancing system responsiveness',
      'Enhanced our application to handle authentication for longer running processes by using refresh tokens',
      'Led cross-functional collaboration with teams across multiple countries to implement an automated integration tests setup',
    ],
    current: true,
  },
  {
    company: 'SAP Labs India',
    position: 'Associate Software Developer',
    duration: 'Jul 2021 - Mar 2023',
    description: [
      'Enhanced the API requests for deleting/activating process variants to handle concurrent requests',
      'Implemented Business Outcomes to handle the negative/non-positive scenarios in a process variant',
      'Enhanced Monitor Workflow Applications to improve user experience and harmonize various applications',
      'Streamlined the deployment of applications using Jenkins CI/CD pipeline, improving overall efficiency',
    ],
    current: false,
  },
];

// Internships
export const internships = [
  {
    company: 'Trential',
    duration: 'Feb 2021 - June 2021',
    description: [
      'Contributed to creating a Self-sovereign identity network where users have complete control over their credentials',
      'Researched ways to create a production-grade Hyperledger-Indy Blockchain Network',
      'Explored Blockchain Automation Framework to create and manage a Hyperledger-Indy network',
    ],
  },
  {
    company: 'Newzera Tech Labs',
    duration: 'May 2020 - Jul 2020',
    description: [
      'Explored the Serverless Framework and AWS CloudFormation services',
      'Designed the database on AWS Aurora and DynamoDB',
      'Created a news web-crawler using Python libraries',
      'Designed an end-to-end pipeline using AWS services',
    ],
  },
  {
    company: 'Schlumberger Limited, PuTC',
    duration: 'May 2019 - Jul 2019',
    description: [
      'Worked on Object Detection for Fact Extraction',
      'Trained models on Google AutoML framework for object detection',
      'Optimized the results using OCR',
    ],
  },
];

// Projects
export const projects = [
  {
    title: 'Certificate Issuing and Verification using Blockchain',
    duration: 'Jan 2019 - Apr 2019',
    description: 'Course Project | Prof. Sandeep Shukla, IIT Kanpur',
    details: [
      'Implemented a service on Ethereum blockchain for saving and verifying certificates',
      'Stored only the hash value to reduce data stored on Blockchain',
      'Certificates can be verified by checking the issuer and recipient and matching the hash',
    ],
    tags: ['Blockchain', 'Ethereum', 'Smart Contracts', 'Cryptography'],
  },
  {
    title: 'Dual Foot-Mounted Pedestrian Navigation System',
    duration: 'May 2018 - Jul 2018',
    description: 'Course Project | Prof. Amey Karkare, IIT Kanpur',
    details: [
      'Implemented a dual foot-mounted system for increasing precision in Indoor localization',
      'Programmed Wifi Module by Arduino to send data to Firebase',
      'Devised and implemented dual-configuration algorithm to correct Pedestrian Dead Reckoning (PDR) data',
    ],
    tags: ['IoT', 'Arduino', 'Firebase', 'Sensor Fusion'],
  },
];

// Skills
export const skills = {
  'Programming Languages': ['Java (Spring)', 'Python', 'JavaScript', 'C'],
  'Frameworks & Tools': ['Apache Kafka', 'Jenkins', 'Cloud Foundry', 'UI5', 'Spring Boot'],
  'Databases': ['MySQL', 'DynamoDB', 'AWS Aurora'],
  'Cloud & DevOps': ['AWS', 'Jenkins CI/CD', 'Cloud Foundry', 'Docker'],
  'Specializations': ['Distributed Systems', 'Microservices', 'Event-Driven Architecture', 'Blockchain'],
};

// Education
export const education = [
  {
    degree: 'B. Tech (Computer Science)',
    institute: 'Indian Institute of Technology Kanpur',
    year: '2016-2021',
    score: '7.7/10.0',
  },
  {
    degree: 'Class XII',
    institute: 'D.A.V. Centenary Public School, Tohana',
    year: '2016',
    score: '92.80%',
  },
  {
    degree: 'Class X',
    institute: 'D.A.V. Centenary Public School, Tohana',
    year: '2014',
    score: '10/10',
  },
];

// Achievements
export const achievements = [
  {
    title: 'JEE Advanced 2016',
    description: 'Secured AIR 209 amongst 15,00,000 candidates',
    year: '2016',
  },
  {
    title: 'JEE Mains 2016',
    description: 'Secured AIR 3268 amongst 15,00,000 candidates',
    year: '2016',
  },
  {
    title: 'Academic Excellence Award',
    description: 'Outstanding academic performance at IITK for the academic year 2016-2017',
    year: '2017',
  },
  {
    title: 'KVPY 2015',
    description: 'Secured AIR 713 in KVPY scholarship program funded by Department of Science and Technology India',
    year: '2015',
  },
];

// Hobbies
export const hobbies = [
  {
    title: 'Travelling',
    description: 'Exploring new places and cultures',
    images: [
      '/images/travel1.jpg',
      '/images/travel2.jpg',
      '/images/travel3.jpg',
    ],
  },
];
