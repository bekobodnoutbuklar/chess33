import { useState, useEffect, useRef, useCallback } from 'react';
import type { TimerState, Color } from '../types';
import { INITIAL_TIME } from '../types';

export function useTimer(initialTime: number = INITIAL_TIME) {
  const [timerState, setTimerState] = useState<TimerState>({
    white: initialTime,
    black: initialTime,
    activeColor: null,
    isRunning: false,
  });
  
  const startTimeRef = useRef<number | null>(null);
  const elapsedRef = useRef<number>(0);
  const animationFrameRef = useRef<number | null>(null);
  
  const updateTimers = useCallback(() => {
    if (!timerState.isRunning || timerState.activeColor === null || startTimeRef.current === null) return;
    
    const now = Date.now();
    const elapsed = now - startTimeRef.current + elapsedRef.current;
    
    setTimerState(prev => {
      const activeTime = prev.activeColor === 'white' ? prev.white : prev.black;
      const newTime = Math.max(0, activeTime - elapsed);
      
      if (newTime <= 0) {
        return {
          ...prev,
          [prev.activeColor!]: 0,
          isRunning: false,
          activeColor: null,
        };
      }
      
      return {
        ...prev,
        [prev.activeColor!]: newTime,
      };
    });
    
    animationFrameRef.current = requestAnimationFrame(updateTimers);
  }, [timerState.isRunning, timerState.activeColor]);
  
  useEffect(() => {
    if (timerState.isRunning && timerState.activeColor !== null) {
      startTimeRef.current = Date.now();
      animationFrameRef.current = requestAnimationFrame(updateTimers);
    } else {
      if (animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = null;
      }
      if (timerState.activeColor !== null) {
        elapsedRef.current = timerState.activeColor === 'white' ? timerState.white : timerState.black;
      }
    }
    
    return () => {
      if (animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [timerState.isRunning, timerState.activeColor, timerState.white, timerState.black, updateTimers]);
  
  const startTimer = useCallback((color: Color) => {
    setTimerState(prev => ({
      ...prev,
      activeColor: color,
      isRunning: true,
    }));
    elapsedRef.current = color === 'white' ? timerState.white : timerState.black;
  }, [timerState.white, timerState.black]);
  
  const stopTimer = useCallback(() => {
    setTimerState(prev => ({
      ...prev,
      isRunning: false,
      activeColor: null,
    }));
    if (animationFrameRef.current !== null) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }
  }, []);
  
  const switchTimer = useCallback((color: Color) => {
    setTimerState(prev => ({
      ...prev,
      activeColor: color,
    }));
    elapsedRef.current = color === 'white' ? timerState.white : timerState.black;
    startTimeRef.current = Date.now();
  }, [timerState.white, timerState.black]);
  
  const resetTimer = useCallback(() => {
    setTimerState({
      white: initialTime,
      black: initialTime,
      activeColor: null,
      isRunning: false,
    });
    startTimeRef.current = null;
    elapsedRef.current = 0;
    if (animationFrameRef.current !== null) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }
  }, [initialTime]);
  
  const setTime = useCallback((color: Color, time: number) => {
    setTimerState(prev => ({
      ...prev,
      [color]: time,
    }));
    if (timerState.activeColor === color) {
      elapsedRef.current = time;
    }
  }, [timerState.activeColor]);
  
  return {
    timerState,
    startTimer,
    stopTimer,
    switchTimer,
    resetTimer,
    setTime,
  };
}