import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const WhatsAppWidget: React.FC = () => {
  const { profile } = PORTFOLIO_DATA;
  const [isOpen, setIsOpen] = useState(false);
  const [customMsg, setCustomMsg] = useState('');

  const quickPrompts = [
    { label: '🚀 Need a new website', text: 'Hi Jeet! I would like to build a new business website.' },
    { label: '⚡ Website redesign', text: 'Hi Jeet! I need a modern redesign for my current website.' },
    { label: '💬 Pricing & timeline', text: 'Hi Jeet! Can you share your pricing and availability for a project?' },
  ];

  const handleSend = (text: string) => {
    const url = profile.getWhatsAppUrl(text);
    window.open(url, '_blank', 'noopener,noreferrer');
    setIsOpen(false);
  };

  return (
    <aside aria-label="WhatsApp quick chat" className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Expanded Chat Popup */}
      {isOpen && (
        <div className="mb-4 w-[90vw] sm:w-[360px] bg-[#151518] border border-[#29292D] shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-200 text-white">
          {/* Header */}
          <div className="bg-[#0E0E10] p-4 border-b border-[#201F21] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-full overflow-hidden bg-[#201F21] ring-2 ring-[#25D366]">
                <img
                  src={profile.photo}
                  alt={profile.name}
                  className="w-full h-full object-cover object-top"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = profile.fallbackPhoto;
                  }}
                />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-[#25D366] rounded-full border-2 border-[#0E0E10]"></span>
              </div>
              <div>
                <p className="font-space font-bold text-sm uppercase text-white leading-tight">
                  {profile.name}
                </p>
                <div className="flex items-center gap-1.5 text-xs text-[#25D366]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#25D366] animate-pulse"></span>
                  <span>Online · Available now</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1 text-[#929292] hover:text-white transition-colors"
              aria-label="Close chat"
            >
              <span className="material-symbols-outlined text-xl">close</span>
            </button>
          </div>

          {/* Chat Message Bubble */}
          <div className="p-4 space-y-4 bg-[#0B0B0D]">
            <div className="bg-[#1C1B1D] p-3.5 border-l-2 border-[#25D366] text-xs sm:text-sm text-[#E5E1E4] leading-relaxed">
              <p>Hey there! 👋</p>
              <p className="mt-1 text-[#929292]">
                Have a project idea, need a custom quote, or want to discuss a new website? Message me directly on WhatsApp for the fastest reply!
              </p>
            </div>

            {/* Quick Prompts */}
            <div className="space-y-1.5">
              <p className="font-space text-[10px] uppercase tracking-wider text-[#929292]">
                Quick Options:
              </p>
              <div className="flex flex-col gap-1.5">
                {quickPrompts.map((prompt, i) => (
                  <button
                    key={i}
                    onClick={() => handleSend(prompt.text)}
                    className="text-left px-3 py-2 bg-[#151518] hover:bg-[#201F21] border border-[#29292D] hover:border-[#25D366]/60 text-xs text-white transition-colors flex items-center justify-between group"
                  >
                    <span>{prompt.label}</span>
                    <span className="text-[#25D366] group-hover:translate-x-0.5 transition-transform">↗</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Input */}
            <div className="space-y-2 pt-1 border-t border-[#201F21]">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Type your message..."
                  value={customMsg}
                  onChange={(e) => setCustomMsg(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && customMsg.trim()) {
                      handleSend(customMsg.trim());
                    }
                  }}
                  className="flex-1 bg-[#151518] px-3 py-2 text-xs text-white placeholder-[#555555] border border-[#29292D] focus:border-[#25D366] focus:outline-none"
                />
                <button
                  onClick={() => handleSend(customMsg || 'Hi Jeet! I would like to discuss a project.')}
                  className="px-3 py-2 bg-[#25D366] hover:bg-[#20bd5a] text-black font-space text-xs font-bold uppercase transition-colors shrink-0 flex items-center gap-1"
                >
                  <span>Chat</span>
                  <span>↗</span>
                </button>
              </div>
              <p className="text-[10px] text-[#929292] text-center">
                Opens directly in WhatsApp ({profile.phone})
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Circular Animated WhatsApp Action Button */}
      <div className="relative flex items-center group/btn">
        {/* Interactive Hover Tooltip Pill (Slides in from the left on hover) */}
        <div className="hidden md:flex pointer-events-none items-center mr-3 px-3.5 py-1.5 rounded-full bg-[#151518]/95 border border-[#29292D] text-white text-xs font-space font-medium tracking-wide shadow-xl backdrop-blur-md opacity-0 translate-x-3 transition-all duration-300 group-hover/btn:opacity-100 group-hover/btn:translate-x-0">
          <span className="w-1.5 h-1.5 rounded-full bg-[#25D366] mr-2 animate-pulse"></span>
          <span>Chat on WhatsApp</span>
        </div>

        {/* Circular Button with Ripple Waves */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Chat with Jeet on WhatsApp"
          className="group relative w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#25D366] text-black flex items-center justify-center cursor-pointer shadow-[0_0_25px_rgba(37,211,102,0.45)] hover:shadow-[0_0_40px_rgba(37,211,102,0.7)] transition-all duration-300 transform hover:scale-110 active:scale-95 focus:outline-none"
        >
          {/* Concentric Ambient Animated Ripple Waves */}
          <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-35 animate-ping pointer-events-none"></span>
          <span className="absolute -inset-1 rounded-full bg-[#25D366]/20 animate-pulse pointer-events-none"></span>

          {/* WhatsApp Icon with Interactive Hover Tilt & Spring */}
          <svg
            className="w-7 h-7 md:w-8 md:h-8 fill-black transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110 relative z-10"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.885-9.885 9.885m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
          </svg>

          {/* Online Indicator Badge at Top Right */}
          <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-black border-2 border-[#25D366] rounded-full flex items-center justify-center z-20">
            <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse"></span>
          </span>
        </button>
      </div>
    </aside>
  );
};
