import { Pressable, StyleSheet, Text, View } from "react-native";

import { formatDuration } from "../utils/formatDuration";
import { useSettings, themeColors } from "../contexts/SettingsContext";

type RecordingCardProps = {
  isRecording: boolean;
  isProcessing: boolean;
  durationMillis: number;
  onRecordingButtonPress: () => void;
};

export default function RecordingCard({
  isRecording,
  isProcessing,
  durationMillis,
  onRecordingButtonPress,
}: RecordingCardProps) {
  const { theme } = useSettings();
  const colors = themeColors[theme];

  return (
    <View
      style={[
        styles.recordingCard,
        {
          backgroundColor: isRecording
            ? colors.activeSurface
            : colors.surfaceAlt,
        },
      ]}
    >
      <View style={styles.recordingCardTop}>
        <View style={styles.recordingTextContainer}>
          <Text
            style={[styles.cardEyebrow, { color: colors.recordingEyebrow }]}
          >
            {isRecording ? "RECORDING IN PROGRESS" : "READY WHEN YOU ARE"}
          </Text>

          <Text
            style={[styles.recordingTitle, { color: colors.recordingTitle }]}
          >
            {isRecording
              ? "Your moment is being captured"
              : "Start a new recording"}
          </Text>

          <Text
            style={[
              styles.recordingDescription,
              { color: colors.recordingDescription },
            ]}
          >
            {isRecording
              ? "Speak freely. Take your time."
              : "Find your moment. Press record."}
          </Text>
        </View>

        <View style={styles.waveform}>
          {[18, 30, 22, 42, 26, 36, 17].map((height, index) => (
            <View
              key={index}
              style={[
                styles.waveBar,
                { height, backgroundColor: colors.waveform },
                isRecording && { backgroundColor: colors.activeWaveform },
              ]}
            />
          ))}
        </View>
      </View>

      {isRecording && (
        <View style={styles.timerContainer}>
          <View style={styles.liveDot} />
          <Text style={[styles.timerText, { color: colors.timer }]}>
            {formatDuration(durationMillis)}
          </Text>
        </View>
      )}

      <Pressable
        style={({ pressed }) => [
          styles.recordButton,
          { backgroundColor: colors.primary },
          isRecording && styles.stopButton,
          pressed && styles.recordButtonPressed,
          isProcessing && styles.disabledButton,
        ]}
        onPress={onRecordingButtonPress}
        disabled={isProcessing}
      >
        <View style={[styles.recordIcon, isRecording && styles.stopIcon]} />

        <Text style={styles.recordButtonText}>
          {isProcessing
            ? "Please wait..."
            : isRecording
              ? "Stop recording"
              : "Start recording"}
        </Text>
      </Pressable>

      <Text style={[styles.recordingHint, { color: colors.recordingEyebrow }]}>
        {isRecording
          ? "Your voice is being saved as you record."
          : "Take a breath. Your space is ready."}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  recordingCard: {
    borderRadius: 25,
    padding: 22,
    marginBottom: 36,
  },
  recordingCardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 26,
  },
  recordingTextContainer: {
    flex: 1,
    paddingRight: 10,
  },
  cardEyebrow: {
    fontSize: 9,
    fontWeight: "700",
    letterSpacing: 1.4,
    marginBottom: 9,
  },
  recordingTitle: {
    fontSize: 18,
    fontWeight: "700",
  },
  recordingDescription: {
    fontSize: 12,
    marginTop: 6,
  },
  waveform: {
    height: 48,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  waveBar: {
    width: 4,
    borderRadius: 5,
  },
  timerContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    marginBottom: 18,
  },
  liveDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: "#C45F76",
  },
  timerText: {
    fontSize: 23,
    fontWeight: "700",
    fontVariant: ["tabular-nums"],
  },
  recordButton: {
    height: 54,
    borderRadius: 16,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },
  stopButton: {
    backgroundColor: "#B65E72",
  },
  recordButtonPressed: {
    opacity: 0.8,
  },
  disabledButton: {
    opacity: 0.6,
  },
  recordIcon: {
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: "#FFFFFF",
  },
  stopIcon: {
    width: 12,
    height: 12,
    borderRadius: 3,
  },
  recordButtonText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  recordingHint: {
    fontSize: 11,
    textAlign: "center",
    marginTop: 13,
  },
});
