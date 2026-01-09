import { Code, Database, Server, Layout, GitBranch, Terminal } from "lucide-react";

// 1. These imports are perfect
import roomRentalImg from "../assets/roomrental.png";
import ecommerceImg from "../assets/ecommerce.png";
import taskmanagementImg from "../assets/taskmanagement.png";

export const PERSONAL_DETAILS = {
    name: "Zahid Amin Ahanger",
    title: "MERN Stack Developer | Full Stack Developer",
    tagline: "Young • Growing • Learning",
    email: "zahidamin0987@gmail.com",
    phone: "+91 7889435053",
    location: "Anantnag, India",
    socials: {
        github: "https://github.com/Zahidd0",
        linkedin: "https://linkedin.com/in/zahid-amin", // Cleaned this up
        instagram: "https://instagram.com/ahanger_zahidd",
    },
};

export const ABOUT_ME = {
    intro: "Hi, I'm Zahid Amin, a passionate MERN Stack Developer with a strong foundation in full-stack web development. I love building scalable applications and solving complex problems with clean code.",
    education: {
        degree: "Bachelor’s in Computer Applications",
        institution: "Govt. Degree College Boys Anantnag",
        year: "2025",
    },
    careerObjective: "Dedicated and passionate Full Stack Developer aiming to design and implement end-to-end solutions using top-notch tools.",
};

export const SKILLS = [
    { category: "Frontend", items: ["React.js", "HTML5", "CSS3", "JavaScript", "Tailwind CSS"], icon: Layout },
    { category: "Backend", items: ["Node.js", "Express.js", "REST APIs", "JWT Auth"], icon: Server },
    { category: "Database", items: ["MongoDB", "Mongoose"], icon: Database },
    { category: "Tools", items: ["Git", "GitHub", "Postman", "VS Code"], icon: Terminal },
];

export const PROJECTS = [
    {
        title: "Room Rental App",
        description: "A digital platform connecting landlords and tenants with transparency.",
        tech: ["React (Vite)", "Node.js", "Express", "MongoDB", "Framer Motion", "Multer"],
        github: "https://github.com/Aaqibreshie/Room-Rental-App-Project.git",
        image: roomRentalImg, // FIXED: Use the variable, not the string path
    },
    {
        title: "E-Commerce Dashboard",
        description: "A comprehensive admin dashboard for managing products, orders, and analytics.",
        tech: ["React", "Redux", "Chart.js", "Node.js"],
        github: "#",
        image: ecommerceImg, // FIXED: Use the variable
    },
    {
        title: "Task Management API",
        description: "A robust backend API for task scheduling with user authentication.",
        tech: ["Node.js", "Express", "MongoDB", "Jest"],
        github: "#",
        image: taskmanagementImg, // FIXED: Use the variable
    },
];

export const EXPERIENCE = [];
export const CERTIFICATIONS = [];