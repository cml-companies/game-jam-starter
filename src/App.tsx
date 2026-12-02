import { Gamepad2 } from 'lucide-react';
import { PhonePlayButton } from './components/PhonePlayButton';
import { sfx } from './utils/sfx';

export function App() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-slate-950 px-6 text-center pt-safe pb-safe">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-500/15 ring-1 ring-sky-400/30">
        <Gamepad2 className="h-8 w-8 text-sky-400" />
      </div>
      <h1 className="mt-5 text-2xl font-bold tracking-tight text-white">
        Weekend Game Jam
      </h1>
      <p className="mt-2 max-w-xs text-sm text-slate-400">
        Engine is warm and ready. Pitch your game idea in chat to spin up your moodboard.
      </p>
      <button
        type="button"
        onClick={() => sfx.confirm()}
        className="mt-6 rounded-xl bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/20 active:scale-95 transition"
      >
        Test Sound
      </button>

      <PhonePlayButton />
    </div>
  );
}

export default App;
