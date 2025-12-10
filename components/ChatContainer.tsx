'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import ChatMessage from './ChatMessage';
import ChatInput from './ChatInput';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export default function ChatContainer() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (userMessage: string) => {
    // Translate user message to "woof woof bark bark"
    const translatedMessage = 'woof woof bark bark';
    
    // Display original message in UI, but send translated version to API
    const newMessages: Message[] = [
      ...messages,
      { role: 'user', content: userMessage },
    ];
    setMessages(newMessages);
    setIsLoading(true);

    // Count existing assistant messages to determine if this is the 3rd, 6th, 9th, etc.
    const assistantMessageCount = messages.filter(msg => msg.role === 'assistant').length;
    const nextAssistantIndex = assistantMessageCount + 1;
    
    // Check if this is every 3rd response (3rd, 6th, 9th, etc.)
    if (nextAssistantIndex % 3 === 0) {
      // Skip API call and directly set the special message
      setMessages([
        ...newMessages,
        { role: 'assistant', content: 'im ai im gonna take your job' },
      ]);
      setIsLoading(false);
      return;
    }

    try {
      // Build messages for API with translated user messages
      const apiMessages = messages.map((msg) => ({
        role: msg.role,
        content: msg.role === 'user' ? 'woof woof bark bark' : msg.content,
      }));
      // Add the new translated message
      apiMessages.push({
        role: 'user' as const,
        content: translatedMessage,
      });

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: apiMessages,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to get response');
      }

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      let assistantMessage = '';

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value, { stream: true });
          assistantMessage += chunk;

          // Update message in real-time
          setMessages([
            ...newMessages,
            { role: 'assistant', content: assistantMessage },
          ]);
        }
      }
    } catch (error: any) {
      console.error('Error sending message:', error);
      setMessages([
        ...newMessages,
        {
          role: 'assistant',
          content: `Sorry, I encountered an error: ${error.message}. Please try again.`,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-white dark:bg-gray-900 relative">
      {/* Always visible puppy in bottom-right corner */}
      <div className="fixed bottom-20 right-6 z-10 pointer-events-none">
        <div className="relative w-32 h-32 rounded-full overflow-hidden shadow-2xl border-4 border-blue-300 dark:border-blue-700 animate-pulse">
          <Image
            src="https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=200&h=200&fit=crop&crop=center"
            alt="Cute puppy"
            fill
            className="object-cover"
            priority
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <div className="mb-6 flex justify-center">
                <div className="relative w-64 h-64 rounded-full overflow-hidden shadow-lg border-4 border-blue-200 dark:border-blue-800">
                  <Image
                    src="https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400&h=400&fit=crop&crop=center"
                    alt="Cute puppy"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              </div>
              <h2 className="text-3xl font-semibold text-gray-800 dark:text-gray-200 mb-2">
                🐶 Hey there!
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-1">
                I'm your AI friend puppy!
              </p>
              <p className="text-gray-500 dark:text-gray-500">
                Start a conversation with me!
              </p>
            </div>
          </div>
        ) : (
          <div className="max-w-3xl mx-auto">
            {messages.map((message, index) => (
              <ChatMessage
                key={index}
                role={message.role}
                content={message.content}
              />
            ))}
            {isLoading && messages[messages.length - 1]?.role === 'user' && (
              <div className="flex justify-start mb-4">
                <div className="bg-gray-100 dark:bg-gray-800 rounded-2xl rounded-bl-sm px-4 py-3">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>
      <ChatInput onSend={handleSend} disabled={isLoading} />
    </div>
  );
}

