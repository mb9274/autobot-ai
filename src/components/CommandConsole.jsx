import { useRef, useState } from 'react';
import {
  FileText,
  FolderKanban,
  Mic,
  MicOff,
  Search,
  Send,
  Square,
} from 'lucide-react';

const SHORTCUTS = [
  {
    label: 'Research',
    activityLabel: 'Browsing the internet',
    prompt: 'Research latest enterprise AI trends and summarize key insights.',
    icon: Search,
  },
  {
    label: 'Manage Files',
    activityLabel: 'Organising files',
    prompt: 'Organise project documents by date and generate a clean index.',
    icon: FolderKanban,
  },
  {
    label: 'Create Documents',
    activityLabel: 'Creating reports',
    prompt: 'Create a polished executive summary report for our team.',
    icon: FileText,
  },
];

export default function CommandConsole({
  onAssignTask,
  onStopTask,
  onListeningChange,
  isRunning,
}) {
  const [prompt, setPrompt] = useState('');
  const [selectedActivity, setSelectedActivity] = useState(
    'Browsing the internet'
  );
  const [isListeningVoice, setIsListeningVoice] = useState(false);
  const [voiceNotice, setVoiceNotice] = useState('');
  const recognitionRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = prompt.trim();
    if (!trimmed || isRunning) return;
    onAssignTask({ title: trimmed, activityLabel: selectedActivity });
    setPrompt('');
  };

  const toggleVoiceInput = () => {
    if (isListeningVoice && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListeningVoice(false);
      onListeningChange(false);
      return;
    }

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setVoiceNotice(
        'Voice input is not supported in this browser. Please type your instruction.'
      );
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = true;
    recognition.continuous = false;

    recognition.onstart = () => {
      setVoiceNotice('Listening... speak your command to AutoBot.');
      setIsListeningVoice(true);
      onListeningChange(true);
    };

    recognition.onresult = (event) => {
      const transcript = Array.from(event.results)
        .map((res) => res[0].transcript)
        .join('');
      setPrompt(transcript);
    };

    recognition.onerror = () => {
      setVoiceNotice('Could not capture audio. Please type your request.');
      setIsListeningVoice(false);
      onListeningChange(false);
    };

    recognition.onend = () => {
      setIsListeningVoice(false);
      onListeningChange(false);
      setVoiceNotice('');
    };

    recognitionRef.current = recognition;
    recognition.start();
  };

  return (
    <section className="mx-auto w-full max-w-3xl text-center">
      <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        Hello! I&apos;m AutoBot.
      </h1>
      <p className="mt-1 text-base font-medium text-slate-600 sm:text-lg">
        What would you like me to do today?
      </p>

      <form onSubmit={handleSubmit} className="mt-5">
        <div className="glass-panel flex items-center gap-2 rounded-2xl p-2 pl-4 transition-all focus-within:ring-2 focus-within:ring-sky-400/70">
          <input
            type="text"
            value={prompt}
            onFocus={() => !isRunning && onListeningChange(true)}
            onBlur={() =>
              !isRunning && !isListeningVoice && onListeningChange(false)
            }
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Tell AutoBot what you need..."
            className="min-w-0 flex-1 bg-transparent py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none sm:text-base"
          />

          <button
            type="button"
            onClick={toggleVoiceInput}
            title={isListeningVoice ? 'Stop listening' : 'Speak to AutoBot'}
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-all ${
              isListeningVoice
                ? 'animate-pulse bg-sky-500 text-white shadow-md shadow-sky-400/40'
                : 'bg-slate-100 text-slate-600 hover:bg-sky-50 hover:text-sky-600'
            }`}
          >
            {isListeningVoice ? (
              <MicOff className="h-4 w-4" />
            ) : (
              <Mic className="h-4 w-4" />
            )}
          </button>

          {isRunning ? (
            <button
              type="button"
              onClick={onStopTask}
              className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-xl bg-rose-500 px-4 text-xs font-semibold text-white shadow-md shadow-rose-500/25 transition-colors hover:bg-rose-600"
            >
              <Square className="h-3.5 w-3.5 fill-current" />
              Stop
            </button>
          ) : (
            <button
              type="submit"
              disabled={!prompt.trim()}
              className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-xl bg-gradient-to-r from-sky-500 via-blue-600 to-violet-600 px-4 text-xs font-semibold text-white shadow-md shadow-blue-500/30 transition-all hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Send className="h-3.5 w-3.5" />
              Send
            </button>
          )}
        </div>

        {voiceNotice && (
          <p className="mt-2 text-xs font-medium text-sky-600">{voiceNotice}</p>
        )}
      </form>

      {/* Action Shortcuts */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
        {SHORTCUTS.map(({ label, activityLabel, prompt: sample, icon: Icon }) => (
          <button
            key={label}
            type="button"
            onClick={() => {
              setSelectedActivity(activityLabel);
              setPrompt(sample);
            }}
            className="glass-pill inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-slate-700 transition-all hover:-translate-y-0.5 hover:border-sky-300 hover:text-sky-700"
          >
            <Icon className="h-3.5 w-3.5 text-sky-500" />
            {label}
          </button>
        ))}
      </div>
    </section>
  );
}
