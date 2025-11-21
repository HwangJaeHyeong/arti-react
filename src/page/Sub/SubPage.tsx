import { Heart, Info, Menu, Send, TreeDeciduous, Wind } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import './index.css';

// --- 1. 콘텐츠 데이터베이스 (Story vs Depth) ---
const contentDB = {
  intro: {
    story:
      '안녕하세요. 빈센트 반 고흐의 걸작, <별이 빛나는 밤> 앞에 오신 것을 환영합니다. 눈에 보이는 화려함 뒤에 숨겨진 **이야기(Story)**를 당신의 속도에 맞춰 들려드릴게요.',
    depth:
      '반갑습니다. 1889년작 <별이 빛나는 밤> 도슨트를 시작합니다. 이 작품의 조형적 특징과 미술사적 **깊이(Depth)**를 전문가 수준에서 분석해 드리겠습니다.',
  },
  swirl: {
    story:
      '밤하늘의 거대한 소용돌이는 고흐의 **뜨겁고 불안했던 마음**을 닮았습니다. 요양원 창살 너머로 부는 바람을 보며, 그는 자신의 감정을 붓끝에 담아 흘려보냈죠. 마치 별들이 춤추는 것 같지 않나요?',
    depth:
      "이 소용돌이는 **'임파스토(Impasto)'** 기법의 정수입니다. 두껍게 칠한 물감의 질감이 그대로 드러나죠. 물리학자들이 분석한 결과, 이 패턴은 유체역학의 '난류(Turbulence)' 공식과 수학적으로 일치한다고 합니다. 고도의 계산과 직관이 결합된 결과물입니다.",
  },
  tree: {
    story:
      "왼쪽에 솟아오른 검은 나무는 **'사이프러스'**입니다. 당시엔 죽음을 상징하는 나무였지만, 고흐에게는 땅과 하늘을 이어주는 유일한 친구이자 위로였습니다.",
    depth:
      "전경의 사이프러스 나무는 화면의 깊이감을 형성하는 **'비주얼 앵커(Visual Anchor)'** 역할을 합니다. 후경의 밝은 밤하늘과 강렬한 명도 대비(Contrast)를 이루며, 구도의 불안정함을 잡아주는 수직적 요소로 작용합니다.",
  },
  feel: {
    story:
      "가장 힘든 시기였지만, 그는 밤하늘을 보며 희망을 놓지 않았습니다. '별을 보는 것은 언제나 나를 꿈꾸게 한다'라고 말했거든요. 당신에게도 저 별이 위로가 되었으면 좋겠네요.",
    depth:
      "이 작품은 생레미 요양원 시절, 고흐가 겪던 정신적 고뇌와 예술적 승화 의지가 충돌하는 지점입니다. 그는 자연을 있는 그대로 모사하는 인상주의를 넘어, 주관적 감정을 색채로 표현하는 **'표현주의'**의 선구적 면모를 보여줍니다.",
  },
};

// --- 2. 커스텀 로고 컴포넌트 (카멜레온 나선 A) ---
const ArtiLogo = () => (
  <svg viewBox='0 0 100 100' className='w-8 h-8 drop-shadow-lg'>
    <defs>
      <linearGradient
        id='logoGradient'
        x1='0'
        y1='100'
        x2='100'
        y2='0'
        gradientUnits='userSpaceOnUse'
      >
        <stop stopColor='#6C5CE7' />
        <stop offset='1' stopColor='#D4AF37' />
      </linearGradient>
    </defs>
    <path
      d='M75 25 C 60 10, 40 10, 25 25 C 10 40, 10 60, 25 75 C 40 90, 60 90, 75 75 C 85 65, 85 50, 75 40 C 65 30, 50 30, 40 40'
      fill='none'
      stroke='url(#logoGradient)'
      strokeWidth='8'
      strokeLinecap='round'
    />
    <circle cx='50' cy='50' r='8' fill='url(#logoGradient)' />
  </svg>
);

export const SubPage = () => {
  // State
  const [mode, setMode] = useState('story'); // 'story' | 'depth'
  const [messages, setMessages] = useState([
    { id: 1, type: 'bot', text: contentDB.intro.story },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const chatEndRef = useRef(null);

  // Auto-scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // 모드 변경 시 안내 메시지 (선택 사항)
  const handleModeChange = (newMode) => {
    if (mode === newMode) return;
    setMode(newMode);
    const infoText =
      newMode === 'story'
        ? '모드가 **Story(서사)**로 변경되었습니다. 감성적인 이야기를 들려드릴게요.'
        : '모드가 **Depth(심층)**로 변경되었습니다. 전문적인 분석을 제공합니다.';

    setMessages((prev) => [
      ...prev,
      { id: Date.now(), type: 'system', text: infoText },
    ]);
  };

  // 칩 클릭 핸들러
  const handleChipClick = (topic) => {
    const text = contentDB[topic][mode];
    addBotMessage(text);
  };

  // 메시지 전송 핸들러
  const handleSend = () => {
    if (!inputValue.trim()) return;

    // 유저 메시지 추가
    const userText = inputValue;
    setMessages((prev) => [
      ...prev,
      { id: Date.now(), type: 'user', text: userText },
    ]);
    setInputValue('');

    // 봇 응답 시뮬레이션
    setIsTyping(true);
    setTimeout(() => {
      let replyText = '';
      // 간단한 키워드 매칭 로직
      if (userText.includes('소용돌이') || userText.includes('어지러')) {
        replyText = contentDB.swirl[mode];
      } else if (userText.includes('나무') || userText.includes('검은')) {
        replyText = contentDB.tree[mode];
      } else if (userText.includes('감정') || userText.includes('마음')) {
        replyText = contentDB.feel[mode];
      } else {
        replyText =
          mode === 'story'
            ? '흥미로운 생각이네요. 그 부분에 대해 더 이야기해 볼까요? 아니면 위쪽의 추천 질문을 눌러보세요.'
            : '좋은 지적입니다. 해당 부분은 미술사적으로도 다양한 해석이 존재합니다. 혹시 기법이나 역사적 배경이 더 궁금하신가요?';
      }

      addBotMessage(replyText);
      setIsTyping(false);
    }, 1000);
  };

  const addBotMessage = (text) => {
    setMessages((prev) => [...prev, { id: Date.now(), type: 'bot', text }]);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSend();
  };

  return (
    <div className='flex justify-center min-h-screen bg-[#0F0E13] font-sans text-[#F5E6D3] overflow-hidden'>
      <div className='w-full max-w-md flex flex-col h-full relative shadow-2xl shadow-purple-900/20 bg-[#0F0E13]'>
        {/* --- 1. Header --- */}
        <header className='flex items-center justify-between px-5 py-4 border-b border-[#D4AF37]/20 bg-[#0F0E13]/90 backdrop-blur-md z-10 sticky top-0'>
          <div className='flex items-center gap-3'>
            <ArtiLogo />
            <span className='text-xl font-serif font-bold tracking-wider bg-gradient-to-r from-[#6C5CE7] to-[#D4AF37] bg-clip-text text-transparent'>
              Arti
            </span>
          </div>
          <button className='text-[#9E948B] hover:text-[#D4AF37] transition-colors'>
            <Menu size={24} />
          </button>
        </header>

        {/* --- 2. Artwork Section --- */}
        <div className='relative w-full h-[32vh] shrink-0 overflow-hidden group'>
          <img
            src='https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg/1200px-Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg'
            alt='Starry Night'
            className='w-full h-full object-cover mask-linear-gradient group-hover:scale-105 transition-transform duration-[10s] ease-in-out'
          />
          <div className='absolute inset-0 bg-gradient-to-t from-[#0F0E13] via-transparent to-transparent opacity-90' />

          <div className='absolute bottom-4 left-5 right-5'>
            <h2 className='text-2xl font-serif text-white drop-shadow-md'>
              The Starry Night
            </h2>
            <p className='text-xs text-[#D4AF37] font-bold tracking-widest uppercase mt-1 drop-shadow-sm'>
              Vincent van Gogh
            </p>
          </div>
        </div>

        {/* --- 3. Control Panel (Toggle & Chips) --- */}
        <div className='px-5 py-4 flex flex-col gap-4 border-b border-[#D4AF37]/10 bg-[#0F0E13]/50 backdrop-blur-sm'>
          {/* Mode Toggle */}
          <div className='flex bg-[#1A191F] p-1 rounded-full w-fit border border-[#D4AF37]/20 self-start'>
            <button
              onClick={() => handleModeChange('story')}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-300 ${
                mode === 'story'
                  ? 'bg-gradient-to-r from-[#6C5CE7] to-[#8e44ad] text-white shadow-lg shadow-purple-500/30'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Story
            </button>
            <button
              onClick={() => handleModeChange('depth')}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-300 ${
                mode === 'depth'
                  ? 'bg-gradient-to-r from-[#D4AF37] to-[#f1c40f] text-white shadow-lg shadow-yellow-500/30'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Depth
            </button>
          </div>

          {/* Chips */}
          <div className='flex gap-3 overflow-x-auto no-scrollbar pb-1'>
            <button
              onClick={() => handleChipClick('swirl')}
              className='flex items-center gap-2 px-4 py-2 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/5 hover:bg-[#D4AF37]/20 active:scale-95 transition-all shrink-0 text-sm text-[#E0E0E0]'
            >
              <Wind size={14} className='text-[#D4AF37]' />왜 소용돌이 치나요?
            </button>
            <button
              onClick={() => handleChipClick('tree')}
              className='flex items-center gap-2 px-4 py-2 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/5 hover:bg-[#D4AF37]/20 active:scale-95 transition-all shrink-0 text-sm text-[#E0E0E0]'
            >
              <TreeDeciduous size={14} className='text-[#D4AF37]' />
              검은 나무의 정체
            </button>
            <button
              onClick={() => handleChipClick('feel')}
              className='flex items-center gap-2 px-4 py-2 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/5 hover:bg-[#D4AF37]/20 active:scale-95 transition-all shrink-0 text-sm text-[#E0E0E0]'
            >
              <Heart size={14} className='text-[#D4AF37]' />
              작가의 심리 상태
            </button>
          </div>
        </div>

        {/* --- 4. Chat Area --- */}
        <div className='flex-1 overflow-y-auto p-5 space-y-5 custom-scrollbar'>
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col max-w-[90%] animate-fade-in-up ${
                msg.type === 'user'
                  ? 'self-end items-end'
                  : 'self-start items-start'
              }`}
            >
              {msg.type === 'bot' && (
                <span className='text-[10px] font-bold text-[#6C5CE7] mb-1 ml-1 tracking-wider'>
                  ARTI
                </span>
              )}
              {msg.type === 'system' && (
                <div className='w-full flex justify-center my-2'>
                  <span className='text-[11px] text-[#9E948B] bg-[#1A191F] px-3 py-1 rounded-full border border-[#D4AF37]/10 flex items-center gap-1'>
                    <Info size={10} />
                    <span dangerouslySetInnerHTML={{ __html: msg.text }} />
                  </span>
                </div>
              )}
              {msg.type !== 'system' && (
                <div
                  className={`p-4 text-[15px] leading-relaxed shadow-lg
                    ${
                      msg.type === 'bot'
                        ? 'bg-gradient-to-b from-[#232229] to-[#1A191F] rounded-r-2xl rounded-bl-2xl border border-white/5 border-l-2 border-l-[#D4AF37] text-gray-200'
                        : 'bg-gradient-to-br from-[#6C5CE7] to-[#5849BE] text-white rounded-l-2xl rounded-br-2xl border border-white/10'
                    }
                  `}
                >
                  <div dangerouslySetInnerHTML={{ __html: msg.text }} />
                </div>
              )}
            </div>
          ))}

          {/* Typing Indicator */}
          {isTyping && (
            <div className='self-start bg-[#232229] px-4 py-3 rounded-r-2xl rounded-bl-2xl border border-white/5 flex gap-1 items-center'>
              <div
                className='w-1.5 h-1.5 bg-[#9E948B] rounded-full animate-bounce'
                style={{ animationDelay: '0s' }}
              />
              <div
                className='w-1.5 h-1.5 bg-[#9E948B] rounded-full animate-bounce'
                style={{ animationDelay: '0.2s' }}
              />
              <div
                className='w-1.5 h-1.5 bg-[#9E948B] rounded-full animate-bounce'
                style={{ animationDelay: '0.4s' }}
              />
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* --- 5. Input Area --- */}
        <div className='p-4 bg-[#0F0E13] border-t border-[#D4AF37]/10 flex gap-3 items-center pb-safe'>
          <input
            type='text'
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder='작품에 대해 궁금한 점을 물어보세요...'
            className='flex-1 bg-[#1A1920] border border-white/10 rounded-full px-5 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#6C5CE7] transition-colors'
          />
          <button
            onClick={handleSend}
            disabled={!inputValue.trim()}
            className={`w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300
              ${
                inputValue.trim()
                  ? 'bg-gradient-to-r from-[#6C5CE7] to-[#D4AF37] text-white shadow-lg shadow-purple-500/20 scale-100'
                  : 'bg-[#2A2930] text-gray-500 scale-95'
              }
            `}
          >
            <Send size={18} />
          </button>
        </div>
      </div>

      {/* CSS for animations & utilities */}
      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #333;
          border-radius: 10px;
        }
        .pb-safe {
          padding-bottom: env(safe-area-inset-bottom);
        }
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.4s ease-out forwards;
        }
      `}</style>
    </div>
  );
};
