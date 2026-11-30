import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  Pressable,
  View,
} from "react-native";
import { HugeiconsIcon } from "@hugeicons/react-native";
import { ArrowLeft01Icon, HeartIcon } from "@hugeicons/core-free-icons";

import {
  useSettings,
  themeColors,
  type RecordingQuality,
  type PlaybackSpeed,
  type AppTheme,
} from "../contexts/SettingsContext";

type SettingsScreenProps = {
  onBack: () => void;
};

export default function SettingsScreen({ onBack }: SettingsScreenProps) {
  const {
    recordingQuality,
    playbackSpeed,
    theme,
    setRecordingQuality,
    setPlaybackSpeed,
    setTheme,
  } = useSettings();

  const colors = themeColors[theme];

  const qualityOptions: {
    label: string;
    value: RecordingQuality;
    description: string;
  }[] = [
    {
      label: "High quality",
      value: "high",
      description: "Clearer audio with larger file sizes.",
    },
    {
      label: "Low quality",
      value: "low",
      description: "Smaller recordings with reduced audio quality.",
    },
  ];

  const speedOptions: PlaybackSpeed[] = [0.5, 1, 1.5, 2];

  const themeOptions: {
    label: string;
    value: AppTheme;
    description: string;
  }[] = [
    {
      label: "Light mode",
      value: "light",
      description: "Keep the warm, light appearance.",
    },
    {
      label: "Dark mode",
      value: "dark",
      description: "A darker appearance that's comfortable in low light.",
    },
  ];

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: colors.background }]}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Pressable onPress={onBack} style={styles.backButton}>
          <View style={styles.backButtonContent}>
            <HugeiconsIcon
              icon={ArrowLeft01Icon}
              size={18}
              color={colors.primary}
              strokeWidth={2}
            />
            <Text style={[styles.backText, { color: colors.primary }]}>
              Back
            </Text>
          </View>
        </Pressable>

        <View style={styles.heading}>
          <Text style={[styles.title, { color: colors.text }]}>Settings</Text>
          <Text style={[styles.subtitle, { color: colors.subtitle }]}>
            Make Echo Journal work the way you like.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Appearance
          </Text>
          <Text style={[styles.sectionDescription, { color: colors.subtitle }]}>
            Choose how Echo Journal looks.
          </Text>

          {themeOptions.map((option) => {
            const isSelected = theme === option.value;

            return (
              <Pressable
                key={option.value}
                style={[
                  styles.optionCard,
                  {
                    backgroundColor: colors.surface,
                    borderColor: colors.border,
                  },
                  isSelected && {
                    borderColor: colors.primaryLight,
                    backgroundColor: colors.primarySoft,
                  },
                ]}
                onPress={() => setTheme(option.value)}
              >
                <View style={styles.optionTextContainer}>
                  <Text
                    style={[
                      styles.optionTitle,
                      { color: colors.secondaryText },
                    ]}
                  >
                    {option.label}
                  </Text>
                  <Text
                    style={[
                      styles.optionDescription,
                      { color: colors.mutedText },
                    ]}
                  >
                    {option.description}
                  </Text>
                </View>

                <View
                  style={[
                    styles.radioOuter,
                    {
                      borderColor: isSelected
                        ? colors.primary
                        : colors.mutedText,
                    },
                  ]}
                >
                  {isSelected && (
                    <View
                      style={[
                        styles.radioInner,
                        { backgroundColor: colors.primary },
                      ]}
                    />
                  )}
                </View>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Recording quality
          </Text>
          <Text style={[styles.sectionDescription, { color: colors.subtitle }]}>
            Choose the audio quality for your voice notes.
          </Text>

          {qualityOptions.map((option) => {
            const isSelected = recordingQuality === option.value;

            return (
              <Pressable
                key={option.value}
                style={[
                  styles.optionCard,
                  {
                    backgroundColor: colors.surface,
                    borderColor: colors.border,
                  },
                  isSelected && {
                    borderColor: colors.primaryLight,
                    backgroundColor: colors.primarySoft,
                  },
                ]}
                onPress={() => setRecordingQuality(option.value)}
              >
                <View style={styles.optionTextContainer}>
                  <Text
                    style={[
                      styles.optionTitle,
                      { color: colors.secondaryText },
                    ]}
                  >
                    {option.label}
                  </Text>
                  <Text
                    style={[
                      styles.optionDescription,
                      { color: colors.mutedText },
                    ]}
                  >
                    {option.description}
                  </Text>
                </View>

                <View
                  style={[
                    styles.radioOuter,
                    {
                      borderColor: isSelected
                        ? colors.primary
                        : colors.mutedText,
                    },
                  ]}
                >
                  {isSelected && (
                    <View
                      style={[
                        styles.radioInner,
                        { backgroundColor: colors.primary },
                      ]}
                    />
                  )}
                </View>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Playback speed
          </Text>
          <Text style={[styles.sectionDescription, { color: colors.subtitle }]}>
            Choose how quickly your recordings play.
          </Text>

          <View style={styles.speedOptions}>
            {speedOptions.map((speed) => {
              const isSelected = playbackSpeed === speed;

              return (
                <Pressable
                  key={speed}
                  style={[
                    styles.speedButton,
                    {
                      backgroundColor: colors.surface,
                      borderColor: colors.border,
                    },
                    isSelected && {
                      backgroundColor: colors.primary,
                      borderColor: colors.primary,
                    },
                  ]}
                  onPress={() => setPlaybackSpeed(speed)}
                >
                  <Text
                    style={[
                      styles.speedText,
                      {
                        color: isSelected ? "#FFFFFF" : colors.primary,
                      },
                    ]}
                  >
                    {speed}×
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={styles.footerContainer}>
          <Text style={[styles.footer, { color: colors.footer }]}>
            Made for your moments
          </Text>
          <HugeiconsIcon
            icon={HeartIcon}
            size={12}
            color={colors.footer}
            strokeWidth={1.8}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 18,
    paddingBottom: 36,
    maxWidth: 650,
    width: "100%",
    alignSelf: "center",
  },
  backButton: {
    alignSelf: "flex-start",
    paddingVertical: 8,
    paddingRight: 12,
  },
  backButtonContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  backText: {
    fontSize: 14,
    fontWeight: "600",
  },
  heading: {
    marginTop: 24,
    marginBottom: 32,
  },
  title: {
    fontSize: 29,
    fontWeight: "700",
    letterSpacing: -0.8,
  },
  subtitle: {
    fontSize: 13,
    marginTop: 7,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
  },
  sectionDescription: {
    fontSize: 12,
    marginTop: 6,
    marginBottom: 14,
  },
  optionCard: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  optionTextContainer: {
    flex: 1,
    paddingRight: 12,
  },
  optionTitle: {
    fontSize: 13,
    fontWeight: "700",
  },
  optionDescription: {
    fontSize: 11,
    marginTop: 5,
  },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1.5,
    alignItems: "center",
    justifyContent: "center",
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  speedOptions: {
    flexDirection: "row",
    gap: 10,
  },
  speedButton: {
    flex: 1,
    paddingVertical: 13,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: "center",
  },
  speedText: {
    fontSize: 12,
    fontWeight: "600",
  },
  footerContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 4,
    marginTop: 12,
  },
  footer: {
    fontSize: 11,
    textAlign: "center",
  },
});
