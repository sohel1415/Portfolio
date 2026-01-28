
import { Education, Project, Experience, SkillSet } from './types';

export const PERSONAL_INFO = {
  name: "Sohel Chaudhari",
  title: "Information Technology Student (B.E)",
  college: "L.D. College Of Engineering",
  email: "chaudharisohel1415@gmail.com",
  phone: "+91 9726533437",
  github: "sohel1415",
  linkedin: "sohel chaudhari",
  location: "Ahmedabad, Gujarat",
  interests: ["Web Development"],
  hobbies: ["Coding", "Traveling"]
};

export const EDUCATION_DATA: Education[] = [
  {
    examination: "Graduation (B.E IT)",
    university: "GTU(IT)",
    institute: "LDCE Ahmedabad",
    year: "2022-26",
    cpi: "7.31"
  },
  {
    examination: "HSC",
    university: "GSEB",
    institute: "EMRS ukai",
    year: "2020-22",
    cpi: "68.67%"
  },
  {
    examination: "SSC",
    university: "GSEB",
    institute: "St.Xavier’s, vyara",
    year: "2020",
    cpi: "76.33%"
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    title: "Amazon Website Clone",
    period: "Nov’23 - Mar’24",
    description: "Built a responsive Amazon clone website to replicate the look and feel of an e-commerce platform.",
    highlights: [
      "Implemented homepage layout, product sections, navigation bar, search interface, and footer using HTML and CSS.",
      "Added interactivity using JavaScript for dynamic UI behavior.",
      "Focused on responsive design, clean code structure, and user-friendly interface."
    ]
  },
  {
    title: "Live Chat-box",
    period: "July’24 - Dec’24",
    description: "Developed a secure real-time chat application with end-to-end encryption.",
    highlights: [
      "Ensures messages are private between sender and receiver using AES (Advanced Encryption Standard).",
      "Uses Socket.IO for real-time bi-directional communication.",
      "Optimized for high performance and minimal latency."
    ]
  },
  {
    title: "Sweet Shop Management System",
    period: "Jan’25 - May’25",
    description: "Full-stack Sweet Shop Management System with React.js frontend and Node.js-Express backend.",
    highlights: [
      "Implemented product browsing with advanced search, filter, and sorting features.",
      "Dynamic cart management and secure checkout flow.",
      "Integrated RESTful APIs with MongoDB for real-time inventory tracking and CRUD operations."
    ]
  }
];

export const SKILLS_DATA: SkillSet[] = [
  {
    category: "Programming & Scripting",
    skills: ["C", "HTML", "CSS", "JavaScript"]
  },
  {
    category: "Tools & Libraries",
    skills: ["ReactJS", "NodeJS", "Express JS", "MongoDB"]
  }
];

export const EXPERIENCE_DATA: Experience[] = [
  {
    role: "Intern",
    company: "Infolabz IT Services pvt ltd",
    period: "July’25 - July’25",
    details: [
      "Completed an internship focused on dynamic web page development using React.js.",
      "Gained hands-on experience in building responsive, real-time applications by integrating live APIs.",
      "Utilized modern ES6 features such as fetch, async/await, and arrow functions."
    ]
  }
];
