import { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import { Navbar } from './components/layout/Navbar';
import { RandomChoice } from './components/modes/RandomChoice';
import { RandomWheel } from './components/modes/RandomWheel';
import { RandomNumber } from './components/modes/RandomNumber';
import { YesNo } from './components/modes/YesNo';
import { TeamGenerator } from './components/modes/TeamGenerator';
import { LuckyPicker } from './components/modes/LuckyPicker';
import { History } from './components/modes/History';
import type { Mode } from './types';

type ModeComponent = {
  choice: typeof RandomChoice;
  wheel: typeof RandomWheel;
  number: typeof RandomNumber;
  yesno: typeof YesNo;
  team: typeof TeamGenerator;
  lucky: typeof LuckyPicker;
  history: typeof History;
};

const MODE_COMPONENTS: ModeComponent = {
  choice: RandomChoice,
  wheel: RandomWheel,
  number: RandomNumber,
  yesno: YesNo,
  team: TeamGenerator,
  lucky: LuckyPicker,
  history: History,
};

function App() {
  const [mode, setMode] = useState<Mode>('choice');
  const ModeComponent = MODE_COMPONENTS[mode];

  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="h-full w-full flex flex-col bg-background text-foreground">
          <Navbar mode={mode} setMode={setMode} onHistory={() => setMode('history')} />
          <main className="flex-1 overflow-y-auto bg-background">
            <div className="px-4 md:px-6 py-6 md:py-8 max-w-5xl mx-auto">
              {mode === 'history' ? (
              <History onRepick={() => setMode('choice')} />
            ) : (
              <ModeComponent />
            )}
            </div>
          </main>
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
