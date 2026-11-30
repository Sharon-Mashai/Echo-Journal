import { useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Pressable,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { HugeiconsIcon } from "@hugeicons/react-native";
import { Settings01Icon, HeartIcon } from "@hugeicons/core-free-icons";

import RecordingCard from "../components/RecordingCard";
import RecordingList from "../components/RecordingList";
import { useAudioRecording } from "../hooks/useAudioRecording";
import SettingsScreen from "./SettingsScreen";
import { useSettings, themeColors } from "../contexts/SettingsContext";

export default function HomeScreen() {
  const [showSettings, setShowSettings] = useState(false);
  const { theme } = useSettings();
  const colors = themeColors[theme];

  const {
    recordings,
    isProcessing,
    recorderState,
    handleRecordingButton,
    handleRenameRecording,
    handleDeleteRecording,
  } = useAudioRecording();

  if (showSettings) {
    return <SettingsScreen onBack={() => setShowSettings(false)} />;
  }

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: colors.background }]}
    >
      <StatusBar style={theme === "dark" ? "light" : "dark"} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={[styles.appName, { color: colors.text }]}>
              Echo journal
            </Text>
            <Text style={[styles.headerSubtitle, { color: colors.subtitle }]}>
              Your voice, your moments.
            </Text>
          </View>

          <Pressable
            style={[
              styles.profileCircle,
              { backgroundColor: colors.iconBackground },
            ]}
            onPress={() => setShowSettings(true)}
            accessibilityRole="button"
            accessibilityLabel="Open settings"
          >
            <HugeiconsIcon
              icon={Settings01Icon}
              size={23}
              color={colors.primary}
              strokeWidth={1.8}
            />
          </Pressable>
        </View>

        {/* Welcome section */}
        <View style={styles.welcomeSection}>
          <Text style={[styles.greeting, { color: colors.primaryLight }]}>
            A little space for you
          </Text>

          <Text style={[styles.welcomeTitle, { color: colors.text }]}>
            Capture the moments{"\n"}worth remembering.
          </Text>

          <Text
            style={[styles.welcomeDescription, { color: colors.secondaryText }]}
          >
            Your thoughts, stories and memories,{"\n"}one recording at a time.
          </Text>
        </View>

        {/* Recording card */}
        <RecordingCard
          isRecording={recorderState.isRecording}
          isProcessing={isProcessing}
          durationMillis={recorderState.durationMillis}
          onRecordingButtonPress={handleRecordingButton}
        />

        {/* Library heading */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Your recordings
            </Text>
            <Text style={[styles.sectionSubtitle, { color: colors.subtitle }]}>
              All your favourite moments in one place.
            </Text>
          </View>

          <View
            style={[
              styles.countBadge,
              { backgroundColor: colors.countBackground },
            ]}
          >
            <Text style={[styles.countText, { color: colors.primary }]}>
              {recordings.length}
            </Text>
          </View>
        </View>

        {/* Recording list */}
        <RecordingList
          recordings={recordings}
          onRenameRecording={handleRenameRecording}
          onDeleteRecording={handleDeleteRecording}
        />

        {/* Footer */}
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
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 42,
  },
  appName: {
    fontSize: 23,
    fontWeight: "800",
    letterSpacing: -0.8,
  },
  headerSubtitle: {
    fontSize: 12,
    marginTop: 3,
    letterSpacing: 0.3,
  },
  profileCircle: {
    width: 43,
    height: 43,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
  },
  welcomeSection: {
    marginBottom: 28,
  },
  greeting: {
    fontSize: 13,
    fontWeight: "600",
    letterSpacing: 1,
    marginBottom: 12,
  },
  welcomeTitle: {
    fontSize: 31,
    lineHeight: 39,
    fontWeight: "700",
    letterSpacing: -0.9,
  },
  welcomeDescription: {
    fontSize: 14,
    lineHeight: 22,
    marginTop: 12,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 18,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: "700",
  },
  sectionSubtitle: {
    fontSize: 12,
    marginTop: 5,
  },
  countBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  countText: {
    fontSize: 12,
    fontWeight: "700",
  },
  footerContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 4,
    marginTop: 30,
  },
  footer: {
    fontSize: 11,
    textAlign: "center",
  },
});
