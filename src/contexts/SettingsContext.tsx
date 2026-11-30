import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export type RecordingQuality = "high" | "low";
export type PlaybackSpeed = 0.5 | 1 | 1.5 | 2;

type SettingsContextType = {
  recordingQuality: RecordingQuality;
  playbackSpeed: PlaybackSpeed;
  isSettingsLoading: boolean;
  setRecordingQuality: (quality: RecordingQuality) => Promise<void>;
  setPlaybackSpeed: (speed: PlaybackSpeed) => Promise<void>;
};

const RECORDING_QUALITY_KEY = "@echo_journal/recording_quality";
const PLAYBACK_SPEED_KEY = "@echo_journal/playback_speed";

const SettingsContext = createContext<SettingsContextType | undefined>(
  undefined,
);

type SettingsProviderProps = {
  children: ReactNode;
};

export function SettingsProvider({ children }: SettingsProviderProps) {
  const [recordingQuality, setRecordingQualityState] =
    useState<RecordingQuality>("high");

  const [playbackSpeed, setPlaybackSpeedState] = useState<PlaybackSpeed>(1);

  const [isSettingsLoading, setIsSettingsLoading] = useState(true);

  useEffect(() => {
    const loadSettings = async () => {
      try {
        const [savedQuality, savedSpeed] = await Promise.all([
          AsyncStorage.getItem(RECORDING_QUALITY_KEY),
          AsyncStorage.getItem(PLAYBACK_SPEED_KEY),
        ]);

        if (savedQuality === "high" || savedQuality === "low") {
          setRecordingQualityState(savedQuality);
        }

        if (
          savedSpeed === "0.5" ||
          savedSpeed === "1" ||
          savedSpeed === "1.5" ||
          savedSpeed === "2"
        ) {
          setPlaybackSpeedState(Number(savedSpeed) as PlaybackSpeed);
        }
      } catch (error) {
        console.error("Could not load settings:", error);
      } finally {
        setIsSettingsLoading(false);
      }
    };

    loadSettings();
  }, []);

  const setRecordingQuality = async (quality: RecordingQuality) => {
    setRecordingQualityState(quality);

    try {
      await AsyncStorage.setItem(RECORDING_QUALITY_KEY, quality);
    } catch (error) {
      console.error("Could not save recording quality:", error);
    }
  };

  const setPlaybackSpeed = async (speed: PlaybackSpeed) => {
    setPlaybackSpeedState(speed);

    try {
      await AsyncStorage.setItem(PLAYBACK_SPEED_KEY, String(speed));
    } catch (error) {
      console.error("Could not save playback speed:", error);
    }
  };

  return (
    <SettingsContext.Provider
      value={{
        recordingQuality,
        playbackSpeed,
        isSettingsLoading,
        setRecordingQuality,
        setPlaybackSpeed,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);

  if (!context) {
    throw new Error("useSettings must be used inside a SettingsProvider.");
  }

  return context;
}
