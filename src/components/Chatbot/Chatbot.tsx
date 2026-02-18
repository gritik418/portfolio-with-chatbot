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
      text: "Hello! 👋 I'm Ritik Gupta's Portfolio Assistant. Ask me anything about his projects, skills, experience, or tech stack, and I'll provide detailed answers!",
      sender: "bot",
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const chatWindowRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const bgImageRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // Background Image Floating Animation
  useEffect(() => {
    if (bgImageRef.current) {
      gsap.to(bgImageRef.current, {
        x: "+=20",
        y: "+=20",
        rotation: 2,
        duration: 20,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }
  }, []);

  // Staggered Message Animations
  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      const newMessages = messagesContainerRef.current?.querySelectorAll(
        ".message:not(.animated)",
      );
      if (newMessages && newMessages.length > 0) {
        gsap.fromTo(
          newMessages,
          {
            opacity: 0,
            y: 20,
            scale: 0.8,
            filter: "blur(10px)",
            transformOrigin: "right bottom",
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            filter: "blur(0px)",
            duration: 0.5,
            stagger: 0.15,
            ease: "back.out(1.7)",
            onComplete: () => {
              newMessages.forEach((el) => el.classList.add("animated"));
            },
          },
        );
      }
    }
  }, [messages, isOpen]);

  // Premium Window Entry/Exit Animation
  useEffect(() => {
    if (isOpen) {
      gsap.fromTo(
        chatWindowRef.current,
        {
          visibility: "visible",
          opacity: 0,
          y: 50,
          scale: 0.5,
          rotationX: -20,
          transformOrigin: "bottom right",
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          rotationX: 0,
          duration: 0.8,
          ease: "elastic.out(1, 0.75)",
        },
      );
    } else {
      gsap.to(chatWindowRef.current, {
        opacity: 0,
        y: 30,
        scale: 0.8,
        rotationX: 10,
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

  // Magnetic Button Effect
  useEffect(() => {
    const button = buttonRef.current;
    if (!button) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = button.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      const distance = Math.sqrt(x * x + y * y);
      if (distance < 100) {
        gsap.to(button, {
          x: x * 0.4,
          y: y * 0.4,
          duration: 0.3,
          ease: "power2.out",
        });
      } else {
        gsap.to(button, {
          x: 0,
          y: 0,
          duration: 0.5,
          ease: "elastic.out(1, 0.3)",
        });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // 3D Tilt Effect for Window
  useEffect(() => {
    const windowEl = chatWindowRef.current;
    if (!windowEl || !isOpen) return;

    const handleTilt = (e: MouseEvent) => {
      const rect = windowEl.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      gsap.to(windowEl, {
        rotationY: x * 5,
        rotationX: -y * 5,
        duration: 0.5,
        ease: "power2.out",
      });
    };

    window.addEventListener("mousemove", handleTilt);
    return () => window.removeEventListener("mousemove", handleTilt);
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

    setTimeout(() => {
      setIsTyping(false);
      const botResponse: Message = {
        id: Date.now() + 1,
        text: "That's a great question! Ritik is highly proficient in React, Node.js, and modern cloud architectures. He loves creating seamless user experiences just like this one! 🚀",
        sender: "bot",
      };
      setMessages((prev) => [...prev, botResponse]);
    }, 1800);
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
        {/* New technical background layer */}
        <div className="chatbot-bg-overlay">
          <div className="chatbot-bg-image" ref={bgImageRef} />
          <div className="chatbot-grid" />
          <div className="chatbot-data-line" />
          <div className="chatbot-data-line" />
        </div>

        <div className="chatbot-content">
          <div className="chatbot-header">
            <h3>Portfolio AI</h3>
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
      </div>
      <button
        ref={buttonRef}
        className="chatbot-btn"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle Chatbot"
      >
        {isOpen ? <IoClose size={32} /> : <IoChatbubbleEllipses size={32} />}
      </button>
    </div>
  );
};

export default Chatbot;
