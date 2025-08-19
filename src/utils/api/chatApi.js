// src/api/chatApi.js
import axiosInstance from "./axiosInstance"; // Assuming your axios setup is in './axiosInstance.js'

/**
 * Sends a message to the chatbot backend.
 * @param {string} message - The user's message.
 * @returns {Promise<string>} - The AI's reply.
 */
export const sendMessageToAI = async (message) => {
  try {
    // Using your configured axiosInstance to make the request
    const response = await axiosInstance.post("/chat", {
      message: message,
    });
    // The actual reply from Gemini is in response.data.reply
    return response.data.reply;
  } catch (error) {
    console.error("Error communicating with the AI backend:", error);
    if (error.response && error.response.data && error.response.data.error) {
      return `Error: ${error.response.data.error}`;
    }
    return "Sorry, I'm having trouble connecting to the AI. Please try again later.";
  }
};
