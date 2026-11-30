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
import { Settings01Icon } from "@hugeicons/core-free-icons";

import RecordingCard from "../components/RecordingCard";
import RecordingList from "../components/RecordingList";
import { useAudioRecording } from "../hooks/useAudioRecording";
import SettingsScreen from "./SettingsScreen";

export default function HomeScreen() {
  const [showSettings, setShowSettings] = useState(false);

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
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.appName}>echo journal</Text>
            <Text style={styles.headerSubtitle}>Your voice, your moments.</Text>
          </View>

          <Pressable
            style={styles.profileCircle}
            onPress={() => setShowSettings(true)}
            accessibilityRole="button"
            accessibilityLabel="Open settings"
          >
            <HugeiconsIcon
              icon={Settings01Icon}
              size={23}
              color="#76628B"
              strokeWidth={1.8}
            />
          </Pressable>
        </View>

        {/* Welcome section */}
        <View style={styles.welcomeSection}>
          <Text style={styles.greeting}>A little space for you</Text>

          <Text style={styles.welcomeTitle}>
            Capture the moments{"\n"}worth remembering.
          </Text>

          <Text style={styles.welcomeDescription}>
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
            <Text style={styles.sectionTitle}>Your recordings</Text>
            <Text style={styles.sectionSubtitle}>
              All your favourite moments in one place.
            </Text>
          </View>

          <View style={styles.countBadge}>
            <Text style={styles.countText}>{recordings.length}</Text>
          </View>
        </View>

        {/* Recording list */}
        <RecordingList
          recordings={recordings}
          onRenameRecording={handleRenameRecording}
          onDeleteRecording={handleDeleteRecording}
        />

        {/* Footer */}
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
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 42,
  },
  appName: {
    fontSize: 23,
    fontWeight: "800",
    color: "#40364D",
    letterSpacing: -0.8,
  },
  headerSubtitle: {
    fontSize: 12,
    color: "#938B98",
    marginTop: 3,
    letterSpacing: 0.3,
  },
  profileCircle: {
    width: 43,
    height: 43,
    borderRadius: 22,
    backgroundColor: "#E9E2F0",
    justifyContent: "center",
    alignItems: "center",
  },
  welcomeSection: {
    marginBottom: 28,
  },
  greeting: {
    fontSize: 13,
    fontWeight: "600",
    color: "#907BA6",
    letterSpacing: 1,
    marginBottom: 12,
  },
  welcomeTitle: {
    fontSize: 31,
    lineHeight: 39,
    fontWeight: "700",
    color: "#40364D",
    letterSpacing: -0.9,
  },
  welcomeDescription: {
    fontSize: 14,
    lineHeight: 22,
    color: "#8C8490",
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
    color: "#40364D",
  },
  sectionSubtitle: {
    fontSize: 12,
    color: "#98909A",
    marginTop: 5,
  },
  countBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#F0EBF3",
    justifyContent: "center",
    alignItems: "center",
  },
  countText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#76618C",
  },
  footer: {
    fontSize: 11,
    color: "#B0A7B1",
    textAlign: "center",
    marginTop: 30,
  },
});
