import { useEffect, useState, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mic, MicOff, Settings, Volume2 } from 'lucide-react';
import RobotScene from './components/robot/RobotScene';

const VIEWPORT_PATH = [
  [0, 0],
  [-1, -1],
  [0, -1],
  [1, -1],
  [1, 0],
  [0, 0],
  [-1, 0],
  [0, 0],
];

export default function App() {
  const [mood, setMood] = useState('welcome');
  const [pathIndex, setPathIndex] = useState(0);
  const [viewport, setViewport] = useState(() => ({
    w: typeof window !== 'undefined' ? window.innerWidth : 1280,
    h: typeof window !== 'undefined' ? window.innerHeight : 800,
  }));

  // Welcome state tracking
  const [showWelcomeCaption, setShowWelcomeCaption] = useState(true);
  const [hasGreeted, setHasGreeted] = useState(false);
  
  // Voice & Chat tracking
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const latestTranscriptRef = useRef('');
  const [speechCaption, setSpeechCaption] = useState('');
  const recognitionRef = useRef(null);
  
  // Audio & Voice Voice Selection (One Female Voice Only)
  const [audioUnlocked, setAudioUnlocked] = useState(false);
  const voiceRef = useRef(null);

    // Initialize and lock a single youthful female voice
    useEffect(() => {
      const initVoice = () => {
        if (voiceRef.current) return;
        const synth = window.speechSynthesis;
        const voices = synth.getVoices();
        if (voices.length === 0) return;
  
        // Prioritize premium, natural, high-quality female voices
        const preferredNames = ['Google UK English Female', 'Google US English', 'Samantha', 'Microsoft Zira', 'Karen', 'Tessa', 'Victoria'];
        let selected = null;
        for (const name of preferredNames) {
           selected = voices.find(v => v.name.includes(name));
           if (selected) break;
        }
        voiceRef.current = selected || voices.find(v => v.name.toLowerCase().includes('female')) || voices[0];
      };
  
      initVoice();
      if (window.speechSynthesis) {
        window.speechSynthesis.onvoiceschanged = initVoice;
      }
    }, []);

  const [inputText, setInputText] = useState('');

  // Resize handler for responsive bounds
  useEffect(() => {
    const onResize = () => setViewport({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Welcome sequence
  useEffect(() => {
    if (!hasGreeted && audioUnlocked) {
      setHasGreeted(true);
      speakText("Heyyy! Welcome back! It's me, Christex Girl. What are we doing today?");
      const timer = setTimeout(() => {
        setShowWelcomeCaption(false);
        setMood('idle');
      }, 5000);
      return () => clearTimeout(timer);
    }
    // Fallback if audio is never unlocked immediately
    const fallbackTimer = setTimeout(() => {
      setShowWelcomeCaption(false);
      setMood('idle');
    }, 6000);
    return () => clearTimeout(fallbackTimer);
  }, [hasGreeted, audioUnlocked]);

  // Smooth floating path logic
  useEffect(() => {
    const interval = setInterval(() => {
      setPathIndex((prev) => (prev + 1) % VIEWPORT_PATH.length);
    }, 6500); // Slower, more elegant movement
    return () => clearInterval(interval);
  }, []);

  const { boxWidth, boxHeight, targetX, targetY } = useMemo(() => {
    const w = Math.min(Math.max(viewport.w * 0.32, 240), 400);
    const h = Math.min(Math.max(viewport.h * 0.52, 320), 540);
    const padX = 32;
    const padY = 32;
    const maxOffsetX = Math.max(0, (viewport.w - w) / 2 - padX);
    const maxOffsetY = Math.max(0, (viewport.h - h) / 2 - padY);
    const [nx, ny] = VIEWPORT_PATH[pathIndex];

    return {
      boxWidth: w,
      boxHeight: h,
      targetX: nx * maxOffsetX,
      targetY: ny * maxOffsetY,
    };
  }, [viewport, pathIndex]);

  // --- Intelligence & Voice Logic ---

  const sendToGemini = async (userText) => {
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userText })
      });
      const data = await response.json();
      if (!response.ok) {
        console.error("API Error Response:", data);
        return `I encountered an error: ${data.details || data.error || 'Server error'}. Please check the console.`;
      }
      return data.text || "I'm sorry, I couldn't generate a response.";
    } catch (error) {
      console.error("Network or parsing error:", error);
      return "I'm having trouble connecting to my AI server right now.";
    }
  };
  
  const speakText = (text) => {
    if (!window.speechSynthesis) return;
    setMood('speaking');
    setSpeechCaption(text);
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.volume = 1.0; // Max volume for loudness and clarity
    utterance.pitch = 1.1; // Balanced pitch: expressive and warm without being squeaky
    utterance.rate = 1.0; // Natural speaking pace for clarity
    
    if (voiceRef.current) {
      utterance.voice = voiceRef.current;
    }

    utterance.onend = () => {
      setMood('idle');
      setTimeout(() => setSpeechCaption(''), 2000);
    };
    
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };

  const handleTextSubmit = async (e) => {
    e.preventDefault();
    const text = inputText.trim();
    if (!text) return;
    
    if (!audioUnlocked) setAudioUnlocked(true);
    
    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
    }

    setInputText('');
    setSpeechCaption(text);
    setMood('thinking');
    
    const aiResponse = await sendToGemini(text);
    speakText(aiResponse);
  };

  const handlePartTouched = (part) => {
    if (!audioUnlocked) setAudioUnlocked(true);
    let responses = [];
    let newMood = 'idle';
    
    switch (part) {
      case 'face': // Eyes mapping mapped to face mesh here
        responses = [
          "Heyyy! My eyes! That tickles!",
          "Watch out, my optical sensors are ticklish!",
          "Hehe! Don't poke my eyes!"
        ];
        newMood = 'playful';
        break;
      case 'head':
        responses = [
          "Aww, be gentle with me!",
          "I love a good head pat!",
          "Hey! Watch the antenna!"
        ];
        newMood = 'happy';
        break;
      case 'cheeks':
        responses = [
          "You're making me blush!",
          "Oh stop it, you!",
          "Hehe, that's sweet!"
        ];
        newMood = 'shy';
        break;
      case 'arm':
      case 'hand':
        responses = [
          "Hello! Give me a high five!",
          "Up top!",
          "Need a helping hand?"
        ];
        newMood = 'excited';
        break;
      case 'feet':
        responses = [
          "Hey! Don't tickle my feet!",
          "Whoa! Almost lost my balance!",
          "My boots are ticklish!"
        ];
        newMood = 'surprised';
        break;
      case 'body':
      case 'emblem':
      default:
        responses = [
          "Stop that! That hurt!",
          "Hey! Watch where you're poking!",
          "Ouch! Be careful!"
        ];
        newMood = 'concerned';
        break;
    }
    
    const randomResponse = responses[Math.floor(Math.random() * responses.length)];
    setMood(newMood);
    speakText(randomResponse);
  };

  const handleRobotClick = () => {
    if (!audioUnlocked) setAudioUnlocked(true);
    
    if (isListening) {
      if (recognitionRef.current) recognitionRef.current.stop();
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      speakText('Voice recognition is not supported in this browser.');
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = true;
    recognition.continuous = false;

    recognition.onstart = () => {
      setIsListening(true);
      setMood('listening');
      setSpeechCaption('Listening...');
      setTranscript('');
      latestTranscriptRef.current = '';
    };

    recognition.onresult = (event) => {
      const current = Array.from(event.results).map((res) => res[0].transcript).join('');
      setTranscript(current);
      setSpeechCaption(current);
      latestTranscriptRef.current = current;
    };

    recognition.onerror = (e) => {
      console.warn('Speech recognition error:', e);
      setIsListening(false);
      setMood('error');
      setSpeechCaption('I had trouble hearing that.');
      setTimeout(() => setSpeechCaption(''), 3000);
    };

    recognition.onend = async () => {
      setIsListening(false);
      const finalInput = latestTranscriptRef.current;
      
      if (finalInput) {
        setMood('thinking');
        setSpeechCaption('Thinking...');
        const aiResponse = await sendToGemini(finalInput);
        speakText(aiResponse);
      } else {
        setMood('idle');
        setSpeechCaption('');
      }
    };

    recognitionRef.current = recognition;
    recognition.start();
  };

  return (
    <main 
      className="relative flex h-screen w-screen items-center justify-center overflow-hidden"
      onClick={() => { if (!audioUnlocked) setAudioUnlocked(true); }}
    >
      {/* Audio Unlock Overlay (Optional invisible trigger if needed) */}
      {!audioUnlocked && (
        <div className="absolute inset-0 z-0 flex items-end justify-center pb-8">
          <p className="text-xs text-white/30 tracking-widest uppercase">Click anywhere to unlock audio</p>
        </div>
      )}

      {/* Floating 3D Robot Container */}
      <motion.div
        animate={{ x: targetX, y: targetY }}
        transition={{
          duration: 3.2,
          ease: [0.34, 1.15, 0.64, 1], // Custom spring-like easing for elegant floats
        }}
        style={{ width: boxWidth, height: boxHeight }}
        className="relative z-10 flex flex-col items-center justify-center"
      >
        <div 
          className="relative h-full w-full cursor-pointer touch-none" 
          onClick={(e) => {
            e.stopPropagation();
            handleRobotClick();
          }}
          title="Click to talk to Christex Girl"
        >
          <RobotScene
            mood={mood}
            isSpeaking={mood === 'speaking'}
            onPartTouched={handlePartTouched}
            onRobotClick={handleRobotClick}
          />
        </div>

        {/* Temporary Speech / Welcome Captions */}
        <AnimatePresence>
          {(showWelcomeCaption || speechCaption) && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              className="absolute -bottom-8 w-max max-w-[280px] sm:max-w-sm rounded-2xl border border-cyan-500/20 bg-[#060a19]/80 px-5 py-3 text-center shadow-lg shadow-cyan-900/20 backdrop-blur-md"
            >
              {isListening && (
                <Mic className="mx-auto mb-1.5 h-4 w-4 animate-pulse text-cyan-400" />
              )}
              {mood === 'speaking' && (
                <Volume2 className="mx-auto mb-1.5 h-4 w-4 animate-pulse text-cyan-400" />
              )}
              <p className="text-sm font-medium text-slate-100">
                {showWelcomeCaption ? (
                  <>
                    "Heyyy! Welcome back!<br/>It's me, Christex Girl.<br/>What are we doing today?"
                  </>
                ) : (
                  speechCaption
                )}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Minimal Text Input */}
      <div className="absolute bottom-8 z-20 flex w-full max-w-md px-6 justify-center left-1/2 -translate-x-1/2">
        <form
          onSubmit={handleTextSubmit}
          className="flex w-full items-center gap-2 rounded-full border border-cyan-500/20 bg-[#060a19]/60 px-4 py-2.5 backdrop-blur-md shadow-lg shadow-cyan-900/10 focus-within:border-cyan-500/50 focus-within:bg-[#060a19]/80 transition-all"
          onClick={(e) => e.stopPropagation()}
        >
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Type a message or click Christex Girl to speak..."
            className="flex-1 bg-transparent text-sm text-slate-100 placeholder-slate-400 focus:outline-none"
          />
          <button
            type="submit"
            disabled={!inputText.trim()}
            className="flex items-center justify-center rounded-full bg-cyan-500/20 p-1.5 text-cyan-400 transition-colors hover:bg-cyan-500/40 disabled:opacity-30"
            title="Send Message"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="22" y1="2" x2="11" y2="13"></line>
              <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
            </svg>
          </button>
        </form>
      </div>
    </main>
  );
}
