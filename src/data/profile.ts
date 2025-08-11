export type Link = { label: string; url: string };

export type Experience = {
  title: string;
  company: string;
  location: string;
  start: string;
  end: string;
  bullets: string[];
};

export type Project = {
  name: string;
  description: string;
  bullets: string[];
  technologies?: string[];
  link?: string;
};

export type Education = {
  degree: string;
  institution: string;
  location: string;
  years: string;
};

export type Profile = {
  name: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  links: Link[];
  summary: string[];
  skills: Record<string, string[]>;
  experiences: Experience[];
  projects: Project[];
  education: Education[];
};

export const profile: Profile = {
  name: 'Dorington Ruberd Nijanthan',
  title: 'Software Engineer',
  email: 'nijanthanruberd@gmail.com',
  phone: '+94 779 606 541',
  location: 'Chundikuli, Jaffna, Sri Lanka',
  links: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/dorington-ruberd-nijanthan-1307a31b0/' },
    { label: 'GitHub', url: 'https://github.com/Ruberd' },
  ],
  summary: [
    'Results-driven Software Engineer with 2.5 years of experience in backend development (Java Spring Boot, Go) and data analytics.',
    'Passionate about building scalable microservices, optimizing data pipelines, and leading Agile teams.',
    'Strong expertise in RESTful APIs, Kafka, Kubernetes monitoring, and CI/CD.',
  ],
  skills: {
    'Programming Languages': ['Java', 'JavaScript', 'Go', 'SQL', 'Python'],
    'Data Analysis': ['Power BI', 'Apache NiFi', 'Apache Superset', 'Apache Zeppelin'],
    'Frameworks & Libraries': ['Spring Boot', 'React.js', 'Gin', 'GORM'],
    'DevOps': ['Render', 'CI/CD', 'Docker'],
    'Databases': ['MySQL', 'PostgreSQL', 'MongoDB'],
    'Other': ['Microservices Architecture', 'RESTful APIs', 'JWT Authentication', 'Thymeleaf', 'GraphQL'],
  },
  experiences: [
    {
      title: 'Associate Software Engineer',
      company: 'Codelantic (Pvt) Ltd',
      location: 'Jaffna & Colombo, Sri Lanka',
      start: '01/2024',
      end: 'Present',
      bullets: [
        'Served as Team Lead, delivering projects on time without bug leakage; led client meetings, managed Jira stories, and employee performance reviews.',
        'Hands-on with Java, Spring Boot, MySQL, MongoDB, JPA, Hibernate, Kafka, OpenFeign, Maven, Jasper, Git, Swagger, Docker, Render.',
        'Designed and developed RESTful APIs and mobile APIs in microservices architecture; implemented social login (Facebook, Google), real-time notifications (WebSockets), and database planning with architectural diagrams.',
        'Architected a reporting microservice module for dynamic invoices, budgets, and summaries; managed database migrations with Flyway.',
        'Implemented Prometheus and Actuator for monitoring Kubernetes pods, health checks, and system metrics in production.',
        'Mentored 3 junior engineers on code reviews, unit/integration testing with JUnit and Mockito, and SonarQube standards.',
        'Collaborated across Agile teams to deliver secure, scalable features with seamless microservice integration via OpenFeign.',
      ],
    },
    {
      title: 'Trainee Software Engineer',
      company: 'Codelantic (Pvt) Ltd',
      location: 'Jaffna & Colombo, Sri Lanka',
      start: '06/2023',
      end: '12/2023',
      bullets: [
        'Gained hands-on experience in Java, Spring Boot, MySQL, JPA, OpenFeign, Maven, JasperReports, and Git.',
        'Developed RESTful APIs and implemented new backend functionalities.',
        'Participated in bug fixing, testing, and code refactoring tasks.',
      ],
    },
  ],
  projects: [
    {
      name: 'Remax Real Estate',
      description:
        'A real estate platform streamlining property listings, agent management, and customer engagement via web and mobile portals.',
      bullets: [
        'Led development of Java 17 microservices; implemented social login, RBAC, 2FA, Flyway DB versioning, and Thymeleaf email templates.',
        'Contributed to UAT releases, REST API development, and collaborated with front-end, QA, and DevOps on deployments and planning.',
      ],
    },
    {
      name: 'InfinityDay Planner (IDP)',
      description:
        'Web and mobile task management with scheduling, invoicing, reporting, and role-based access control.',
      bullets: [
        'Built Java 17 microservices using Spring Boot, JPA, Spring Cloud Gateway, WebSockets, and MySQL.',
        'Managed UAT releases, Flyway migrations, and dynamic email templates with Thymeleaf.',
      ],
    },
    {
      name: 'KoverDrive',
      description:
        'Web-based cricket lane booking platform with admin portal; improved booking efficiency and reduced conflicts.',
      bullets: [
        'Implemented secure payment processing with Stripe and deployed on AWS via CI/CD.',
        'Responsive UI with React.js; backend on Java Spring Boot, MySQL (AWS-hosted).',
      ],
      technologies: ['React.js', 'Java Spring Boot', 'MySQL', 'Stripe', 'Render', 'REST APIs'],
      link: 'https://koverdrivesports.ca/',
    },
    {
      name: 'Booking Management for Adventure Activities',
      description:
        'Adventure booking system for agents to reserve activities across countries and cities; dynamic CMS for real-time management.',
      bullets: [
        'Built robust RESTful APIs using Golang (Gin, GORM) and a responsive React.js UI.',
      ],
      technologies: ['React.js', 'Go (Golang)', 'GORM', 'Gin', 'PostgreSQL'],
    },
    {
      name: 'Restaurant Management System',
      description:
        'Restaurant booking and operations platform: stock, customers, employees, and reservations with real-time kitchen notifications.',
      bullets: [
        'Kafka-powered real-time order notifications to kitchen; scalable Java 17 microservices with Spring Boot, JPA, MySQL, Kafka.',
      ],
    },
  ],
  education: [
    {
      degree: 'BSc (Hons) in Information Technology, specialization in Data Science',
      institution: 'Sri Lanka Institute of Information Technology',
      location: 'Malabe, Sri Lanka',
      years: '2018 – 2022',
    },
  ],
}; 