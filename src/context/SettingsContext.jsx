import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  DEFAULT_SETTINGS,
  applyReduceMotion,
  loadSettings,
  markTutorialDone,
  resetTutorialFlag,
  saveSettings,
  isTutorialDone,
} from '../game/settings';

const SettingsContext = createContext(null);

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(loadSettings);
  const [tutorialOpen, setTutorialOpen] = useState(false);
  const [tutorialReady, setTutorialReady] = useState(false);

  useEffect(() => {
    saveSettings(settings);
    applyReduceMotion(settings.reduceMotion);
  }, [settings]);

  useEffect(() => {
    applyReduceMotion(settings.reduceMotion);
  }, []);

  const updateSetting = useCallback((key, value) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  }, []);

  const startTutorial = useCallback(() => {
    setTutorialOpen(true);
  }, []);

  const finishTutorial = useCallback(() => {
    markTutorialDone();
    setTutorialOpen(false);
  }, []);

  const replayTutorial = useCallback(() => {
    resetTutorialFlag();
    setTutorialOpen(true);
  }, []);

  useEffect(() => {
    if (!isTutorialDone()) {
      setTutorialOpen(true);
    }
    setTutorialReady(true);
  }, []);

  const value = useMemo(
    () => ({
      settings,
      updateSetting,
      tutorialOpen,
      tutorialReady,
      startTutorial,
      finishTutorial,
      replayTutorial,
    }),
    [settings, updateSetting, tutorialOpen, tutorialReady, startTutorial, finishTutorial, replayTutorial],
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettings must be used within SettingsProvider');
  return ctx;
}
