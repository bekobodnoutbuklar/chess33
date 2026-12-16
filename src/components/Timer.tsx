import type { Color } from '../types';
import { formatTime, WARNING_TIME, CRITICAL_TIME } from '../types';

interface TimerProps {
  time: number;
  color: Color;
  isActive: boolean;
  isCritical: boolean;
  isWarning: boolean;
  className?: string;
}

export function Timer({ time, color: _color, isActive, isCritical, isWarning, className = '' }: TimerProps) {
  const formattedTime = formatTime(time);
  
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className={`
        timer-display relative
        ${isCritical ? 'timer-critical' : ''}
        ${isWarning && !isCritical ? 'timer-warning' : ''}
        ${isActive && !isCritical && !isWarning ? 'text-ui-accent' : ''}
      `}>
        {formattedTime}
        {isActive && !isCritical && !isWarning && (
          <span className="absolute -top-2 right-[-12px] w-2 h-2 rounded-full bg-ui-accent animate-pulse" aria-hidden="true" />
        )}
      </div>
    </div>
  );
}

interface PlayerTimerProps {
  whiteTime: number;
  blackTime: number;
  activeColor: Color | null;
  isRunning: boolean;
  flipped: boolean;
}

export function PlayerTimer({ whiteTime, blackTime, activeColor, isRunning, flipped }: PlayerTimerProps) {
  const whiteWarning = whiteTime <= WARNING_TIME && whiteTime > CRITICAL_TIME;
  const whiteCritical = whiteTime <= CRITICAL_TIME && whiteTime > 0;
  const blackWarning = blackTime <= WARNING_TIME && blackTime > CRITICAL_TIME;
  const blackCritical = blackTime <= CRITICAL_TIME && blackTime > 0;
  
  const whiteActive = isRunning && activeColor === 'white';
  const blackActive = isRunning && activeColor === 'black';
  
  const topPlayer = flipped ? 'white' : 'black';
  const bottomPlayer = flipped ? 'black' : 'white';
  
  const topTime = topPlayer === 'white' ? whiteTime : blackTime;
  const bottomTime = bottomPlayer === 'white' ? whiteTime : blackTime;
  const topActive = topPlayer === 'white' ? whiteActive : blackActive;
  const bottomActive = bottomPlayer === 'white' ? whiteActive : blackActive;
  const topWarning = topPlayer === 'white' ? whiteWarning : blackWarning;
  const bottomWarning = bottomPlayer === 'white' ? whiteWarning : blackWarning;
  const topCritical = topPlayer === 'white' ? whiteCritical : blackCritical;
  const bottomCritical = bottomPlayer === 'white' ? whiteCritical : blackCritical;
  
  return (
    <div className="flex flex-col items-center gap-4 w-full">
      <div className="w-full flex justify-center">
        <Timer
          time={topTime}
          color={topPlayer}
          isActive={topActive}
          isWarning={topWarning}
          isCritical={topCritical}
        />
      </div>
      <div className="w-full flex justify-center">
        <Timer
          time={bottomTime}
          color={bottomPlayer}
          isActive={bottomActive}
          isWarning={bottomWarning}
          isCritical={bottomCritical}
        />
      </div>
    </div>
  );
}

interface SideTimerProps {
  whiteTime: number;
  blackTime: number;
  activeColor: Color | null;
  isRunning: boolean;
  flipped: boolean;
  whiteName?: string;
  blackName?: string;
}

export function SideTimer({ 
  whiteTime, 
  blackTime, 
  activeColor, 
  isRunning, 
  flipped: _flipped,
  whiteName = 'Oq',
  blackName = 'Qora'
}: SideTimerProps) {
  const whiteWarning = whiteTime <= WARNING_TIME && whiteTime > CRITICAL_TIME;
  const whiteCritical = whiteTime <= CRITICAL_TIME && whiteTime > 0;
  const blackWarning = blackTime <= WARNING_TIME && blackTime > CRITICAL_TIME;
  const blackCritical = blackTime <= CRITICAL_TIME && blackTime > 0;
  
  const whiteActive = isRunning && activeColor === 'white';
  const blackActive = isRunning && activeColor === 'black';
  
  return (
    <div className="flex flex-col gap-4 w-full">
      <PlayerPanel
        name={blackName}
        time={blackTime}
        isActive={blackActive}
        isWarning={blackWarning}
        isCritical={blackCritical}
        color="black"
      />
      <PlayerPanel
        name={whiteName}
        time={whiteTime}
        isActive={whiteActive}
        isWarning={whiteWarning}
        isCritical={whiteCritical}
        color="white"
      />
    </div>
  );
}

interface PlayerPanelProps {
  name: string;
  time: number;
  isActive: boolean;
  isWarning: boolean;
  isCritical: boolean;
  color: Color;
}

function PlayerPanel({ name, time, isActive, isWarning, isCritical, color }: PlayerPanelProps) {
  return (
    <div className="player-panel w-full">
      <div className="flex items-center justify-between w-full">
        <span className="player-name">{name}</span>
        {isActive && <div className="player-turn-indicator" aria-label="Sizning navbatingiz" />}
      </div>
      <Timer
        time={time}
        color={color}
        isActive={isActive}
        isWarning={isWarning}
        isCritical={isCritical}
      />
    </div>
  );
}