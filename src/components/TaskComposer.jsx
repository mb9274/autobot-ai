import { useRef, useState } from 'react';
import { Mic, MicOff, Send, Sparkles, Square } from 'lucide-react';
import { ROBOT_ACTIVITIES } from '../data/mockWorkspace';

export default function TaskComposer({
  onAssignTask,
  onStopTask,
  onListeningChange,
  isRunning,
}) {
  const [prompt, setPrompt] = useState('');
  const [selectedActivity, setSelectedActivity] = useState(
    ROBOT_ACTIVITIES[0].label
  );
  const [isListeningVoice, setIsListeningVoice] = useState(false);
  const [voiceNote, setVoiceNote] = useState('');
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
      setVoiceNote(
        'Voice recognition is not supported in this browser. Please type your instruction.'
      );
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = true;
    recognition.continuous = false;

    recognition.onstart = () => {
      setVoiceNote('Listening... speak your instruction to AutoBot.');
      setIsListeningVoice(true);
      onListeningChange(true);
    };

    recognition.onresult = (event) => {
      const transcript = Array.from(event.results)
        .map((result) => result[0].transcript)
        .join('');
      setPrompt(transcript);
    };

    recognition.onerror = () => {
      setVoiceNote('Could not capture audio. You can type your instruction instead.');
      setIsListeningVoice(false);
      onListeningChange(false);
    };

    recognition.onend = () => {
      setIsListeningVoice(false);
      onListeningChange(false);
      setVoiceNote('');
    };

    recognitionRef.current = recognition;
    recognition.start();
  };

  return (
    <section className="rounded-2xl border border-slate-800/90 bg-[#090f24]/90 p-5 shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold text-white">
            Command Input Area
          </h3>
          <p className="text-xs text-slate-400">
            Type an instruction or speak directly to AutoBot AI.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {ROBOT_ACTIVITIES.map((act) => (
            <button
              key={act.id}
              type="button"
              onClick={() => {
                setSelectedActivity(act.label);
                setPrompt(act.prompt);
              }}
              className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                selectedActivity === act.label
                  ? 'border-cyan-400/50 bg-cyan-500/15 text-cyan-200'
                  : 'border-slate-800 bg-slate-900/70 text-slate-400 hover:border-purple-500/40 hover:text-slate-200'
              }`}
            >
              <Sparkles className="h-3 w-3 text-purple-400" />
              {act.label}
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-4 space-y-3">
        <textarea
          rows={2}
          value={prompt}
          onFocus={() => !isRunning && onListeningChange(true)}
          onBlur={() => !isRunning && !isListeningVoice && onListeningChange(false)}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Tell AutoBot what to do (e.g., 'Browse competitor pricing and create a summary report')..."
          className="w-full resize-none rounded-xl border border-slate-800 bg-[#050814] px-4 py-3 text-sm text-slate-100 placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
        />

        {voiceNote && (
          <p className="text-xs text-cyan-300">{voiceNote}</p>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <select
              value={selectedActivity}
              onChange={(e) => setSelectedActivity(e.target.value)}
              aria-label="Robot activity mode"
              className="rounded-lg border border-slate-800 bg-[#050814] px-3 py-2 text-xs font-medium text-slate-200 focus:border-cyan-400 focus:outline-none"
            >
              {ROBOT_ACTIVITIES.map((act) => (
                <option key={act.id} value={act.label}>
                  {act.label}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={toggleVoiceInput}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                isListeningVoice
                  ? 'border-cyan-400 bg-cyan-500/20 text-cyan-200 animate-pulse'
                  : 'border-slate-800 bg-slate-900 text-slate-300 hover:border-cyan-500/40 hover:text-white'
              }`}
            >
              {isListeningVoice ? (
                <>
                  <MicOff className="h-3.5 w-3.5 text-cyan-300" />
                  Stop Voice
                </>
              ) : (
                <>
                  <Mic className="h-3.5 w-3.5 text-purple-400" />
                  Speak to AutoBot
                </>
              )}
            </button>
          </div>

          <div className="flex items-center gap-2">
            {isRunning && (
              <button
                type="button"
                onClick={onStopTask}
                className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/40 bg-rose-500/15 px-3.5 py-2 text-xs font-semibold text-rose-200 transition-colors hover:bg-rose-500/25"
              >
                <Square className="h-3.5 w-3.5 fill-current" />
                Stop Task
              </button>
            )}

            <button
              type="submit"
              disabled={!prompt.trim() || isRunning}
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-blue-950/50 transition-opacity hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Send className="h-3.5 w-3.5" />
              Send Instruction
            </button>
          </div>
        </div>
      </form>
    </section>
  );
}
