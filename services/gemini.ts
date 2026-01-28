
import { GoogleGenAI } from "@google/genai";
import { PERSONAL_INFO, PROJECTS_DATA, SKILLS_DATA, EXPERIENCE_DATA, EDUCATION_DATA } from "../constants";

const getResumeContext = () => {
  return `
    You are an AI assistant for Sohel Chaudhari's portfolio website. 
    Here is his background:
    - Name: ${PERSONAL_INFO.name}
    - Role: ${PERSONAL_INFO.title}
    - Education: ${JSON.stringify(EDUCATION_DATA)}
    - Projects: ${JSON.stringify(PROJECTS_DATA)}
    - Skills: ${JSON.stringify(SKILLS_DATA)}
    - Experience: ${JSON.stringify(EXPERIENCE_DATA)}
    - Contact: Email ${PERSONAL_INFO.email}, Phone ${PERSONAL_INFO.phone}
    
    Instructions:
    - Be professional, friendly, and brief.
    - If someone asks about his skills, mention his expertise in React, Node, and MongoDB.
    - If they ask about projects, highlight the Sweet Shop Management System or the Live Chat box.
    - Encourage visitors to reach out via the contact section.
  `;
};

export const chatWithGemini = async (message: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: message,
      config: {
        systemInstruction: getResumeContext(),
        temperature: 0.7,
        maxOutputTokens: 250,
      }
    });
    
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm having a bit of trouble connecting right now. Feel free to explore Sohel's projects below!";
  }
};
