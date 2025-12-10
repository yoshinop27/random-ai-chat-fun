'use client';

import Image from 'next/image';

interface ChatMessageProps {
  role: 'user' | 'assistant';
  content: string;
}

export default function ChatMessage({ role, content }: ChatMessageProps) {
  const isUser = role === 'user';

  return (
    <div
      className={`flex w-full items-start gap-2 ${isUser ? 'justify-end' : 'justify-start'} mb-4`}
    >
      {!isUser && (
        <div className="relative w-10 h-10 rounded-full overflow-hidden shrink-0 border-2 border-blue-200 dark:border-blue-800">
          <Image
            src="https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=100&h=100&fit=crop&crop=center"
            alt="Cute puppy"
            fill
            className="object-cover"
          />
        </div>
      )}
      <div
        className={`max-w-[80%] rounded-2xl px-4 py-3 ${
          isUser
            ? 'bg-blue-500 text-white rounded-br-sm'
            : 'bg-gray-100 text-gray-900 dark:bg-gray-800 dark:text-gray-100 rounded-bl-sm'
        }`}
      >
        <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">
          {content}
        </p>
      </div>
      {isUser && (
        <div className="relative w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center shrink-0">
          <span className="text-white text-lg font-semibold">You</span>
        </div>
      )}
    </div>
  );
}

