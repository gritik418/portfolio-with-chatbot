import React, { useState, useRef, useEffect } from "react";
import { IoChatbubbleEllipses, IoClose, IoSend } from "react-icons/io5";
import gsap from "gsap";
import "./Chatbot.css";

interface Message {
  id: number;
  text: string;
  sender: "bot" | "user";
}

const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hi there! I'm your portfolio assistant. How can I help you today?",
      sender: "bot",
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatWindowRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      // Animate new messages when they are added
      const newMessages = messagesContainerRef.current?.querySelectorAll(
        ".message:not(.animated)",
      );
      if (newMessages && newMessages.length > 0) {
        gsap.fromTo(
          newMessages,
          { opacity: 0, y: 10, scale: 0.9, transformOrigin: "left bottom" },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.4,
            stagger: 0.1,
            ease: "back.out(1.7)",
            onComplete: () => {
              newMessages.forEach((el) => el.classList.add("animated"));
            },
          },
        );
      }
    }
  }, [messages, isOpen]);

  useEffect(() => {
    if (isOpen) {
      gsap.to(chatWindowRef.current, {
        visibility: "visible",
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.6,
        ease: "elastic.out(1, 0.8)",
      });
    } else {
      gsap.to(chatWindowRef.current, {
        opacity: 0,
        y: 30,
        scale: 0.8,
        duration: 0.4,
        ease: "power3.inOut",
        onComplete: () => {
          if (chatWindowRef.current) {
            chatWindowRef.current.style.visibility = "hidden";
          }
        },
      });
    }
  }, [isOpen]);

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const newUserMessage: Message = {
      id: Date.now(),
      text: inputValue,
      sender: "user",
    };

    setMessages((prev) => [...prev, newUserMessage]);
    setInputValue("");
    setIsTyping(true);

    // Mock bot response with a delay to simulate typing
    setTimeout(() => {
      setIsTyping(false);
      const botResponse: Message = {
        id: Date.now() + 1,
        text: "That sounds interesting! I'm built with React and GSAP for these smooth animations. Feel free to explore the rest of the portfolio!",
        sender: "bot",
      };
      setMessages((prev) => [...prev, botResponse]);
    }, 2000);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="chatbot-container">
      <div className="chatbot-window" ref={chatWindowRef}>
        <div className="chatbot-header">
          <h3>Chat Assistant</h3>
          <button className="close-btn" onClick={() => setIsOpen(false)}>
            <IoClose />
          </button>
        </div>
        <div className="chatbot-messages" ref={messagesContainerRef}>
          {messages.map((msg) => (
            <div key={msg.id} className={`message ${msg.sender}`}>
              {msg.text}
            </div>
          ))}
          {isTyping && (
            <div className="typing-indicator">
              <div className="typing-dot" />
              <div className="typing-dot" />
              <div className="typing-dot" />
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
        <div className="chatbot-input-container">
          <input
            type="text"
            className="chatbot-input"
            placeholder="Type a message..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button
            className="send-btn"
            onClick={handleSend}
            disabled={!inputValue.trim() || isTyping}
          >
            <IoSend />
          </button>
        </div>
      </div>
      <button
        className="chatbot-btn"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle Chatbot"
      >
        {isOpen ? <IoClose size={28} /> : <IoChatbubbleEllipses size={28} />}
      </button>
    </div>
  );
};

export default Chatbot;
