
import React, { useState, useEffect, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid'; // For generating unique message IDs
import { geminiChatService } from './services/geminiService';
import { Message } from './types';
import ChatWindow from './components/ChatWindow';
import MessageInput from './components/MessageInput';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  // Add an initial greeting from the bot when the component mounts
  useEffect(() => {
    setMessages([
      {
        id: uuidv4(),
        sender: 'gemini',
        text: "Hello! I am your Virtual Assistant for Cymbal Manufacturing. How can I assist you with inquiries specifically about our storage containers?",
        timestamp: new Date(),
      },
    ]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Run only once on mount

  // Callback to handle sending messages to the Gemini service
  const handleSendMessage = useCallback(async (text: string) => {
    const newUserMessage: Message = {
      id: uuidv4(),
      sender: 'user',
      text,
      timestamp: new Date(),
    };
    setMessages((prevMessages) => [...prevMessages, newUserMessage]);
    setLoading(true);

    try {
      const geminiResponse = await geminiChatService.sendMessage(text);
      const newGeminiMessage: Message = {
        id: uuidv4(),
        sender: 'gemini',
        text: geminiResponse,
        timestamp: new Date(),
      };
      setMessages((prevMessages) => [...prevMessages, newGeminiMessage]);
    } catch (error) {
      console.error('Error in chat:', error);
      const errorMessage: Message = {
        id: uuidv4(),
        sender: 'gemini',
        text: 'Apologies, I encountered an error. Please try again or call (333) 333-3333 for immediate assistance.',
        timestamp: new Date(),
      };
      setMessages((prevMessages) => [...prevMessages, errorMessage]);
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <div className="flex flex-col h-screen bg-gray-50 font-sans antialiased text-gray-800">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-700 to-blue-900 text-white p-4 shadow-lg sticky top-0 z-10 w-full">
        <h1 className="text-2xl font-bold text-center sm:text-3xl">Cymbal Manufacturing Virtual Assistant</h1>
        <p className="text-center text-sm mt-1 opacity-90 sm:text-base">Your expert on storage containers.</p>
      </header>

      {/* Chat Window */}
      <ChatWindow messages={messages} />

      {/* Message Input */}
      <MessageInput onSendMessage={handleSendMessage} loading={loading} />
    </div>
  );
};

export default App;
    