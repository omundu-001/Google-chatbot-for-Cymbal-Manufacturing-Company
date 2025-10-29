
import React, { useState, useCallback } from 'react';

interface MessageInputProps {
  onSendMessage: (text: string) => void;
  loading: boolean;
}

const MessageInput: React.FC<MessageInputProps> = ({ onSendMessage, loading }) => {
  const [inputText, setInputText] = useState<string>('');

  const handleSubmit = useCallback(() => {
    if (inputText.trim() && !loading) {
      onSendMessage(inputText.trim());
      setInputText('');
    }
  }, [inputText, loading, onSendMessage]);

  const handleKeyPress = useCallback((e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    // Allows sending message on Enter, but Shift+Enter for new line
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault(); // Prevent new line in textarea
      handleSubmit();
    }
  }, [handleSubmit]);

  return (
    <div className="p-4 bg-gray-100 border-t border-gray-300 flex items-center shadow-lg sticky bottom-0 z-10 w-full">
      <textarea
        className="flex-1 p-3 border border-gray-300 rounded-lg resize-none focus:ring-blue-500 focus:border-blue-500 max-h-24 overflow-y-auto text-base"
        placeholder={loading ? "Waiting for response..." : "Ask about storage containers..."}
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        onKeyPress={handleKeyPress}
        rows={1}
        disabled={loading}
      />
      <button
        onClick={handleSubmit}
        disabled={!inputText.trim() || loading}
        className="ml-3 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 transition-colors duration-200 text-base"
      >
        {loading ? (
          <div className="flex items-center">
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Sending...
          </div>
        ) : (
          'Send'
        )}
      </button>
    </div>
  );
};

export default MessageInput;
    