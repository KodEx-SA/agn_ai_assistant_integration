import { CompanyInfo } from "@/types";

export const companyData: CompanyInfo = {
  name: "AI Global Networks",
  tagline: "Revolutionizing AI Solutions",
  description:
    "Transform your business with our cutting-edge AI solutions. Create intelligent experiences that drive growth and innovation.",

  departments: [
    {
      id: "ai-development",
      name: "AI Development",
      description:
        "Custom AI solutions and machine learning models tailored to your business needs",
      services: [
        "Machine Learning Model Development",
        "Natural Language Processing",
        "Computer Vision Solutions",
        "Predictive Analytics",
        "AI Integration Services",
      ],
      contact: "ai-dev@aiglobalnetworks.com",
    },
    {
      id: "e-learning",
      name: "E-Learning & Training",
      description:
        "Comprehensive AI training programs and certification courses",
      services: [
        "AI Fundamentals Course",
        "Advanced Machine Learning",
        "Data Science Bootcamp",
        "Corporate AI Training",
        "Certification Programs",
      ],
      contact: "elearning@aiglobalnetworks.com",
    },
    {
      id: "consulting",
      name: "AI Consulting",
      description:
        "Strategic AI consulting to help businesses leverage artificial intelligence",
      services: [
        "AI Strategy Development",
        "Technology Assessment",
        "ROI Analysis",
        "Implementation Planning",
        "Digital Transformation",
      ],
      contact: "consulting@aiglobalnetworks.com",
    },
    {
      id: "research",
      name: "Research & Innovation",
      description:
        "Cutting-edge AI research and experimental technology development",
      services: [
        "AI Research Projects",
        "Innovation Labs",
        "Proof of Concept Development",
        "Patent Development",
        "Academic Partnerships",
      ],
      contact: "research@aiglobalnetworks.com",
    },
  ],

  programs: [
    {
      id: "ai-fundamentals",
      name: "AI Fundamentals",
      description:
        "Introduction to artificial intelligence and machine learning concepts",
      duration: "8 weeks",
      level: "Beginner",
      department: "e-learning",
    },
    {
      id: "ml-advanced",
      name: "Advanced Machine Learning",
      description: "Deep dive into advanced ML algorithms and neural networks",
      duration: "12 weeks",
      level: "Advanced",
      department: "e-learning",
    },
    {
      id: "data-science-bootcamp",
      name: "Data Science Bootcamp",
      description:
        "Intensive program covering data analysis, visualization, and ML",
      duration: "16 weeks",
      level: "Intermediate",
      department: "e-learning",
    },
    {
      id: "ai-business-strategy",
      name: "AI for Business Strategy",
      description: "Learn how to implement AI solutions in business contexts",
      duration: "6 weeks",
      level: "Executive",
      department: "consulting",
    },
  ],

  services: [
    "Custom AI Development",
    "Machine Learning Solutions",
    "Natural Language Processing",
    "Computer Vision",
    "AI Training & Education",
    "Strategic Consulting",
    "AI Integration",
    "Data Analytics",
  ],

  contact: {
    email: "info@aiglobalnetworks.com",
    phone: "+1 (555) 123-4567",
    address: "123 Innovation Drive, Tech Valley, CA 94025",
  },
};

// Knowledge base for chatbot responses
export const knowledgeBase = {
  greetings: [
    "Hello! I'm the AI Global Networks assistant. How can I help you today?",
    "Hi there! Welcome to AI Global Networks. What would you like to know?",
    "Greetings! I'm here to assist you with information about our AI solutions and services.",
  ],

  about: `AI Global Networks is a leading provider of AI solutions and services. We specialize in transforming businesses through cutting-edge artificial intelligence technology. Our mission is to make AI accessible and practical for organizations of all sizes.`,

  ceoBooking:
    "I can help you schedule a one-on-one consultation with our CEO. Please provide your preferred date and time, along with your name and email address.",

  applicationProcess:
    "To apply for our e-learning programs, I'll need some information from you. Which program are you interested in?",

  defaultResponse:
    "I'm here to help! You can ask me about our services, departments, programs, or book a consultation with our CEO. What would you like to know?",
};
