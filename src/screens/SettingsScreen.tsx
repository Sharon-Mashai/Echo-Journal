import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  Pressable,
  View,
} from "react-native";

import {
  useSettings,
  type RecordingQuality,
  type PlaybackSpeed,
} from "../contexts/SettingsContext";

type SettingsScreenProps = {
  onBack: () => void;
};

export default function SettingsScreen({ onBack }: SettingsScreenProps) {
  const {
    recordingQuality,
    playbackSpeed,
    setRecordingQuality,
    setPlaybackSpeed,
  } = useSettings();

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

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Pressable onPress={onBack} style={styles.backButton}>
          <Text style={styles.backText}>‹ Back</Text>
        </Pressable>

        <View style={styles.heading}>
          <Text style={styles.title}>Settings</Text>
          <Text style={styles.subtitle}>
            Make Echo Journal work the way you like.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recording quality</Text>
          <Text style={styles.sectionDescription}>
            Choose the audio quality for your voice notes.
          </Text>

          {qualityOptions.map((option) => {
            const isSelected = recordingQuality === option.value;

            return (
              <Pressable
                key={option.value}
                style={[styles.optionCard, isSelected && styles.selectedOption]}
                onPress={() => setRecordingQuality(option.value)}
              >
                <View style={styles.optionTextContainer}>
                  <Text style={styles.optionTitle}>{option.label}</Text>
                  <Text style={styles.optionDescription}>
                    {option.description}
                  </Text>
                </View>

                <View
                  style={[
                    styles.radioOuter,
                    isSelected && styles.radioSelected,
                  ]}
                >
                  {isSelected && <View style={styles.radioInner} />}
                </View>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Playback speed</Text>
          <Text style={styles.sectionDescription}>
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
                    isSelected && styles.selectedSpeedButton,
                  ]}
                  onPress={() => setPlaybackSpeed(speed)}
                >
                  <Text
                    style={[
                      styles.speedText,
                      isSelected && styles.selectedSpeedText,
                    ]}
                  >
                    {speed}×
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <Text style={styles.footer}>Made for your moments ♡</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FAF8F5",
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
  backText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#76618C",
  },
  heading: {
    marginTop: 24,
    marginBottom: 32,
  },
  title: {
    fontSize: 29,
    fontWeight: "700",
    color: "#40364D",
    letterSpacing: -0.8,
  },
  subtitle: {
    fontSize: 13,
    color: "#938B98",
    marginTop: 7,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#40364D",
  },
  sectionDescription: {
    fontSize: 12,
    color: "#938B98",
    marginTop: 6,
    marginBottom: 14,
  },
  optionCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#F0ECEF",
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  selectedOption: {
    borderColor: "#907BA6",
    backgroundColor: "#F5F1F7",
  },
  optionTextContainer: {
    flex: 1,
    paddingRight: 12,
  },
  optionTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#50465A",
  },
  optionDescription: {
    fontSize: 11,
    color: "#99919B",
    marginTop: 5,
  },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: "#C9BFCE",
    alignItems: "center",
    justifyContent: "center",
  },
  radioSelected: {
    borderColor: "#76618C",
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#76618C",
  },
  speedOptions: {
    flexDirection: "row",
    gap: 10,
  },
  speedButton: {
    flex: 1,
    paddingVertical: 13,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#F0ECEF",
    alignItems: "center",
  },
  selectedSpeedButton: {
    backgroundColor: "#76618C",
    borderColor: "#76618C",
  },
  speedText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#76618C",
  },
  selectedSpeedText: {
    color: "#FFFFFF",
  },
  footer: {
    fontSize: 11,
    color: "#B0A7B1",
    textAlign: "center",
    marginTop: 12,
  },
});
