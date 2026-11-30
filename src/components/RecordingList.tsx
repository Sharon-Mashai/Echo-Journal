import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { useAudioPlayer, useAudioPlayerStatus } from "expo-audio";
import { HugeiconsIcon } from "@hugeicons/react-native";
import {
  RewindIcon,
  FastForwardIcon,
  PlayIcon,
  PauseIcon,
} from "@hugeicons/core-free-icons";

import type { SavedRecording } from "../types/recording";
import { formatDuration } from "../utils/formatDuration";
import { useShowAlert, useShowConfirm } from "../utils/showAlert";
import { useSettings, themeColors } from "../contexts/SettingsContext";

type RecordingListProps = {
  recordings: SavedRecording[];
  onRenameRecording: (recordingId: string, newTitle: string) => Promise<void>;
  onDeleteRecording: (recordingId: string) => Promise<void>;
};

type RecordingItemProps = {
  recording: SavedRecording;
  playbackSpeed: number;
  theme: "light" | "dark";
  onRenameRecording: (recordingId: string, newTitle: string) => Promise<void>;
  onDeleteRecording: (recordingId: string) => Promise<void>;
};

function RecordingItem({
  recording,
  playbackSpeed,
  theme,
  onRenameRecording,
  onDeleteRecording,
}: RecordingItemProps) {
  const showAlert = useShowAlert();
  const showConfirm = useShowConfirm();

  const player = useAudioPlayer(recording.uri);
  const playerStatus = useAudioPlayerStatus(player);

  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(recording.title);
  const [progressWidth, setProgressWidth] = useState(0);

  const colors = themeColors[theme];

  const isPlaying = playerStatus.playing;
  const currentTime = playerStatus.currentTime ?? 0;
  const duration = playerStatus.duration || recording.duration / 1000;

  const progress = duration > 0 ? Math.min(currentTime / duration, 1) : 0;

  useEffect(() => {
    player.setPlaybackRate(playbackSpeed);
  }, [player, playbackSpeed]);

  const handlePlayback = () => {
    if (isPlaying) {
      player.pause();
    } else {
      if (playerStatus.didJustFinish) {
        void player.seekTo(0);
      }

      player.play();
    }
  };

  const handleSeek = (seconds: number) => {
    const newTime = Math.max(0, Math.min(seconds, duration));
    void player.seekTo(newTime);
  };

  const handleRewind = () => {
    handleSeek(currentTime - 15);
  };

  const handleFastForward = () => {
    handleSeek(currentTime + 15);
  };

  const handleProgressPress = (event: any) => {
    if (progressWidth <= 0 || duration <= 0) {
      return;
    }

    const position = event.nativeEvent.locationX;
    const percentage = Math.max(0, Math.min(position / progressWidth, 1));

    handleSeek(percentage * duration);
  };

  const handleSaveRename = async () => {
    const trimmedTitle = editedTitle.trim();

    if (!trimmedTitle) {
      showAlert("Title required", "Please enter a name for your recording.");
      return;
    }

    if (trimmedTitle === recording.title) {
      setIsEditing(false);
      return;
    }

    await onRenameRecording(recording.id, trimmedTitle);
    setIsEditing(false);
  };

  const handleCancelRename = () => {
    setEditedTitle(recording.title);
    setIsEditing(false);
  };

  const handleDelete = () => {
    showConfirm(
      "Delete recording?",
      `Are you sure you want to delete "${recording.title}"? This cannot be undone.`,
      async () => {
        if (isPlaying) {
          player.pause();
        }

        await onDeleteRecording(recording.id);
      },
    );
  };

  return (
    <View
      style={[
        styles.savedRecordingCard,
        { backgroundColor: colors.surface, borderColor: colors.border },
      ]}
    >
      <View style={styles.savedRecordingDetails}>
        {isEditing ? (
          <TextInput
            style={[
              styles.titleInput,
              {
                color: colors.secondaryText,
                borderColor: colors.inputBorder,
                backgroundColor: colors.background,
              },
            ]}
            value={editedTitle}
            onChangeText={setEditedTitle}
            placeholder="Enter recording name"
            placeholderTextColor={colors.mutedText}
            maxLength={50}
            autoFocus
          />
        ) : (
          <Text
            style={[
              styles.savedRecordingTitle,
              { color: colors.secondaryText },
            ]}
          >
            {recording.title}
          </Text>
        )}

        <Text style={[styles.savedRecordingDate, { color: colors.mutedText }]}>
          {recording.date}
        </Text>

        <Pressable
          style={[
            styles.progressTrack,
            { backgroundColor: colors.progressTrack },
          ]}
          onPress={handleProgressPress}
          onLayout={(event) => setProgressWidth(event.nativeEvent.layout.width)}
          accessibilityRole="adjustable"
          accessibilityLabel="Recording playback position"
        >
          <View
            style={[
              styles.progressFill,
              {
                width: `${progress * 100}%`,
                backgroundColor: colors.primaryLight,
              },
            ]}
          />
        </Pressable>

        <View style={styles.timeRow}>
          <Text style={[styles.playbackTime, { color: colors.mutedText }]}>
            {formatDuration(currentTime * 1000)}
          </Text>

          <Text style={[styles.playbackTime, { color: colors.mutedText }]}>
            {formatDuration(duration * 1000)}
          </Text>
        </View>

        <View style={styles.playbackControls}>
          <Pressable
            style={styles.skipButton}
            onPress={handleRewind}
            accessibilityRole="button"
            accessibilityLabel="Rewind 15 seconds"
          >
            <HugeiconsIcon
              icon={RewindIcon}
              size={27}
              color={colors.primary}
              strokeWidth={2}
            />
            <Text style={[styles.skipLabel, { color: colors.primary }]}>
              15
            </Text>
          </Pressable>

          <Pressable
            style={[styles.playButton, { backgroundColor: colors.primary }]}
            onPress={handlePlayback}
            accessibilityRole="button"
            accessibilityLabel={
              isPlaying ? "Pause recording" : "Play recording"
            }
          >
            <HugeiconsIcon
              icon={isPlaying ? PauseIcon : PlayIcon}
              size={27}
              color="#FFFFFF"
              strokeWidth={2}
            />
          </Pressable>

          <Pressable
            style={styles.skipButton}
            onPress={handleFastForward}
            accessibilityRole="button"
            accessibilityLabel="Fast-forward 15 seconds"
          >
            <HugeiconsIcon
              icon={FastForwardIcon}
              size={27}
              color={colors.primary}
              strokeWidth={2}
            />
            <Text style={[styles.skipLabel, { color: colors.primary }]}>
              15
            </Text>
          </Pressable>
        </View>

        {isEditing ? (
          <View style={styles.editActions}>
            <Pressable onPress={handleSaveRename}>
              <Text style={[styles.saveButton, { color: colors.primary }]}>
                Save
              </Text>
            </Pressable>

            <Pressable onPress={handleCancelRename}>
              <Text style={[styles.cancelButton, { color: colors.mutedText }]}>
                Cancel
              </Text>
            </Pressable>
          </View>
        ) : (
          <View style={styles.recordingActions}>
            <Pressable
              onPress={() => {
                setEditedTitle(recording.title);
                setIsEditing(true);
              }}
            >
              <Text style={[styles.editButton, { color: colors.primaryLight }]}>
                Edit name
              </Text>
            </Pressable>

            <Pressable
              onPress={handleDelete}
              accessibilityRole="button"
              accessibilityLabel={`Delete ${recording.title}`}
            >
              <Text style={styles.deleteButton}>Delete</Text>
            </Pressable>
          </View>
        )}
      </View>

      <Text style={styles.savedRecordingDuration}>
        {formatDuration(recording.duration)}
      </Text>
    </View>
  );
}

export default function RecordingList({
  recordings,
  onRenameRecording,
  onDeleteRecording,
}: RecordingListProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const { playbackSpeed, theme } = useSettings();
  const colors = themeColors[theme];

  const filteredRecordings = recordings.filter((recording) =>
    recording.title.toLowerCase().includes(searchQuery.trim().toLowerCase()),
  );

  if (recordings.length === 0) {
    return (
      <View
        style={[
          styles.emptyCard,
          { backgroundColor: colors.surface, borderColor: colors.border },
        ]}
      >
        <View
          style={[
            styles.emptyIconCircle,
            { backgroundColor: colors.primarySoft },
          ]}
        >
          <Text style={[styles.emptyIcon, { color: colors.primaryLight }]}>
            Your recordings
          </Text>
        </View>

        <Text style={[styles.emptyTitle, { color: colors.secondaryText }]}>
          Your story starts here
        </Text>

        <Text style={[styles.emptyDescription, { color: colors.mutedText }]}>
          You haven't saved any recordings yet.
          {"\n"}Your voice notes will appear here.
        </Text>
      </View>
    );
  }

  return (
    <View>
      <TextInput
        style={[
          styles.searchInput,
          {
            backgroundColor: colors.surface,
            borderColor: colors.border,
            color: colors.secondaryText,
          },
        ]}
        value={searchQuery}
        onChangeText={setSearchQuery}
        placeholder="Search recordings..."
        placeholderTextColor={colors.mutedText}
        autoCapitalize="none"
        clearButtonMode="while-editing"
      />

      {filteredRecordings.length === 0 ? (
        <View
          style={[
            styles.emptyCard,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <Text style={[styles.emptyTitle, { color: colors.secondaryText }]}>
            No recordings found
          </Text>
          <Text style={[styles.emptyDescription, { color: colors.mutedText }]}>
            Try searching with a different name.
          </Text>
        </View>
      ) : (
        <View style={styles.recordingList}>
          {filteredRecordings.map((recording) => (
            <RecordingItem
              key={recording.id}
              recording={recording}
              playbackSpeed={playbackSpeed}
              theme={theme}
              onRenameRecording={onRenameRecording}
              onDeleteRecording={onDeleteRecording}
            />
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  searchInput: {
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 13,
    marginBottom: 12,
  },
  emptyCard: {
    borderRadius: 22,
    paddingVertical: 34,
    paddingHorizontal: 18,
    alignItems: "center",
    borderWidth: 1,
  },
  emptyIconCircle: {
    width: 58,
    height: 58,
    borderRadius: 29,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  emptyIcon: {
    fontSize: 10,
    textAlign: "center",
  },
  emptyTitle: {
    fontSize: 15,
    fontWeight: "700",
  },
  emptyDescription: {
    fontSize: 12,
    lineHeight: 20,
    textAlign: "center",
    marginTop: 8,
  },
  recordingList: {
    gap: 12,
  },
  savedRecordingCard: {
    borderRadius: 18,
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
  },
  savedRecordingDetails: {
    flex: 1,
  },
  savedRecordingTitle: {
    fontSize: 13,
    fontWeight: "700",
  },
  titleInput: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 9,
    paddingVertical: 6,
    fontSize: 13,
  },
  savedRecordingDate: {
    fontSize: 10,
    marginTop: 5,
  },
  progressTrack: {
    height: 6,
    borderRadius: 4,
    marginTop: 14,
    overflow: "hidden",
  },
  progressFill: {
    height: 6,
    borderRadius: 4,
  },
  timeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 7,
  },
  playbackTime: {
    fontSize: 10,
  },
  playbackControls: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 38,
    marginTop: 20,
    marginBottom: 12,
  },
  skipButton: {
    width: 42,
    height: 42,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  skipLabel: {
    position: "absolute",
    fontSize: 8,
    fontWeight: "700",
    top: 16,
  },
  playButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  editActions: {
    flexDirection: "row",
    gap: 16,
    marginTop: 9,
  },
  recordingActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    marginTop: 8,
  },
  editButton: {
    fontSize: 11,
    fontWeight: "600",
  },
  deleteButton: {
    fontSize: 11,
    fontWeight: "600",
    color: "#B65E72",
  },
  saveButton: {
    fontSize: 11,
    fontWeight: "700",
  },
  cancelButton: {
    fontSize: 11,
  },
  savedRecordingDuration: {
    display: "none",
  },
});
