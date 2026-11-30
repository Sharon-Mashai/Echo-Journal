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
export type AppTheme = "light" | "dark";

export const themeColors = {
  light: {
    background: "#FAF8F5",
    surface: "#FFFFFF",
    surfaceAlt: "#EAE3F0",
    activeSurface: "#E4D9EC",
    border: "#F0ECEF",
    text: "#40364D",
    secondaryText: "#50465A",
    mutedText: "#99919B",
    subtitle: "#938B98",
    primary: "#76618C",
    primaryLight: "#907BA6",
    primarySoft: "#F5F1F7",
    iconBackground: "#E9E2F0",
    countBackground: "#F0EBF3",
    inputBorder: "#DCD2E5",
    progressTrack: "#F0ECEF",
    waveform: "#B09BC4",
    activeWaveform: "#80669B",
    recordingEyebrow: "#89769B",
    recordingTitle: "#44394F",
    recordingDescription: "#887D91",
    timer: "#51415F",
    footer: "#B0A7B1",
  },
  dark: {
    background: "#17141C",
    surface: "#24202B",
    surfaceAlt: "#30283A",
    activeSurface: "#3A3046",
    border: "#393141",
    text: "#F2EDF5",
    secondaryText: "#E2D9EA",
    mutedText: "#A99EAF",
    subtitle: "#B4A9BA",
    primary: "#B49ACF",
    primaryLight: "#C4ACDA",
    primarySoft: "#352B40",
    iconBackground: "#352B40",
    countBackground: "#352B40",
    inputBorder: "#51445E",
    progressTrack: "#403747",
    waveform: "#806B96",
    activeWaveform: "#B49ACF",
    recordingEyebrow: "#C4ACDA",
    recordingTitle: "#F2EDF5",
    recordingDescription: "#C0B5C9",
    timer: "#F2EDF5",
    footer: "#8F8498",
  },
};

type SettingsContextType = {
  recordingQuality: RecordingQuality;
  playbackSpeed: PlaybackSpeed;
  theme: AppTheme;
  isSettingsLoading: boolean;
  setRecordingQuality: (quality: RecordingQuality) => Promise<void>;
  setPlaybackSpeed: (speed: PlaybackSpeed) => Promise<void>;
  setTheme: (theme: AppTheme) => Promise<void>;
};

const RECORDING_QUALITY_KEY = "@echo_journal/recording_quality";
const PLAYBACK_SPEED_KEY = "@echo_journal/playback_speed";
const THEME_KEY = "@echo_journal/theme";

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

  const [theme, setThemeState] = useState<AppTheme>("light");

  const [isSettingsLoading, setIsSettingsLoading] = useState(true);

  useEffect(() => {
    const loadSettings = async () => {
      try {
        const [savedQuality, savedSpeed, savedTheme] = await Promise.all([
          AsyncStorage.getItem(RECORDING_QUALITY_KEY),
          AsyncStorage.getItem(PLAYBACK_SPEED_KEY),
          AsyncStorage.getItem(THEME_KEY),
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

        if (savedTheme === "light" || savedTheme === "dark") {
          setThemeState(savedTheme);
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

  const setTheme = async (selectedTheme: AppTheme) => {
    setThemeState(selectedTheme);

    try {
      await AsyncStorage.setItem(THEME_KEY, selectedTheme);
    } catch (error) {
      console.error("Could not save theme:", error);
    }
  };

  return (
    <SettingsContext.Provider
      value={{
        recordingQuality,
        playbackSpeed,
        theme,
        isSettingsLoading,
        setRecordingQuality,
        setPlaybackSpeed,
        setTheme,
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
