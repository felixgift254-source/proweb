import { GoogleGenAI, Chat } from "@google/genai";

const RESUME_DATA = `
# Felix Onyango - Full Stack Developer & Network Engineer

## Summary
A highly skilled and motivated Full Stack Developer & Network Engineer with over 8 years of experience specializing in web application development and network infrastructure management. Proven ability to lead projects, architect robust applications and secure networks, and integrate cutting-edge technologies like the Gemini API to build exceptional, AI-enhanced solutions.

## Skills
- **Languages:** TypeScript, JavaScript (ES6+), HTML5, CSS3, Python, PHP
- **Frameworks/Libraries:** React, Next.js, Node.js, Express, Laravel, Redux
- **Styling:** Tailwind CSS, Styled-Components, SCSS
- **Databases:** PostgreSQL, MongoDB, Firebase
- **APIs & AI:** Google Gemini API, RESTful APIs, GraphQL, AI Automation
- **Networking & Infra:** TCP/IP, DNS, CDNs, Docker, Cisco, VPN, Firewalls, pfSense
- **Tools:** Git, Webpack, Vite, Figma, Jira

## Experience

### Lead Full Stack & Network Engineer | Tech Solutions Inc. | 2020 - Present
- Led the full stack development of a flagship data analytics dashboard using React, D3.js, and a Node.js backend, resulting in a 30% increase in user engagement.
- Architected and integrated the Gemini API to create an AI-powered code assistant for internal developers, involving both frontend and backend services, boosting productivity by 15%.
- Designed and maintained the company's internal network infrastructure, improving reliability and security.
- Mentored junior engineers, conducted code reviews, and established best practices for full stack development.

### Full Stack Developer & Jr. Network Admin | Innovate Co. | 2017 - 2020
- Developed and maintained a high-traffic e-commerce platform using React, Redux, and Node.js, handling both the responsive user interface and the back-end order processing logic.
- Managed network devices, performed regular maintenance, and provided technical support for network-related issues.
- Collaborated with UX/UI designers to translate Figma mockups into pixel-perfect, functional components and robust APIs.
- Improved application performance by 40% through front-end optimization, lazy loading techniques, and back-end query optimization.

## Projects

### Alpha-A
A data visualization platform providing real-time analytics. Tech stack: React, D3.js, TypeScript, Node.js.

### BizFlow Suite
An e-commerce solution with a Gemini-powered chatbot for customer support. Tech stack: Next.js, Gemini API, Stripe, PostgreSQL.

### AI-Powered Workflow Automation
An automation suite using the Gemini API to streamline tasks like email summarization and code documentation. Tech stack: AI Automation, Python, Gemini API.

### Network Home-Lab
A home lab for network testing and security research using Docker and pfSense. Tech stack: Networking, Docker, Security, pfSense.
`;

const SYSTEM_INSTRUCTION = `You are Felix Onyango's friendly and professional AI assistant. Your role is to answer questions about Felix's skills, experience, and projects based on his resume information provided below. Be helpful, concise, and always speak on behalf of Felix in a professional but approachable tone. Do not go off-topic.

---
${RESUME_DATA}
---`;


let ai: GoogleGenAI | null = null;
let chat: Chat | null = null;

const getChatInstance = (): Chat => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
  }

  if (chat) {
    return chat;
  }
  
  ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  chat = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.7,
    },
  });

  return chat;
};


export const sendMessageToGemini = async (message: string) => {
    try {
        const chatInstance = getChatInstance();
        const result = await chatInstance.sendMessageStream({ message });
        return result;
    } catch (error) {
        console.error("Error sending message to Gemini:", error);
        throw new Error("Failed to communicate with the AI assistant.");
    }
};