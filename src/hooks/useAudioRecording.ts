import { useEffect, useState } from "react";
import { Platform } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { File } from "expo-file-system";
import {
  AudioModule,
  RecordingPresets,
  setAudioModeAsync,
  useAudioRecorder,
  useAudioRecorderState,
} from "expo-audio";

import type { SavedRecording } from "../types/recording";
import { useSettings } from "../contexts/SettingsContext";
import {
  deleteWebAudio,
  getWebAudio,
  saveWebAudio,
} from "../utils/webAudioStorage";
import { useShowAlert } from "../utils/showAlert";

const RECORDINGS_STORAGE_KEY = "@echo_journal/recordings";

export function useAudioRecording() {
  const showAlert = useShowAlert();
  const { recordingQuality, isSettingsLoading } = useSettings();

  const [recordings, setRecordings] = useState<SavedRecording[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isLoadingRecordings, setIsLoadingRecordings] = useState(true);

  const audioRecorder = useAudioRecorder({
    ...RecordingPresets.HIGH_QUALITY,
    directory: "document",
  });

  const recorderState = useAudioRecorderState(audioRecorder);

  useEffect(() => {
    let isMounted = true;

    const loadRecordings = async () => {
      try {
        const savedRecordings = await AsyncStorage.getItem(
          RECORDINGS_STORAGE_KEY,
        );

        if (savedRecordings && isMounted) {
          const parsedRecordings: SavedRecording[] =
            JSON.parse(savedRecordings);

          if (Platform.OS === "web") {
            const recordingsWithFreshUris = await Promise.all(
              parsedRecordings.map(async (recording) => {
                try {
                  const audioBlob = await getWebAudio(recording.id);

                  if (audioBlob) {
                    return {
                      ...recording,
                      uri: URL.createObjectURL(audioBlob),
                    };
                  }

                  return recording;
                } catch (error) {
                  console.error("Could not restore recording audio:", error);
                  return recording;
                }
              }),
            );

            if (isMounted) {
              setRecordings(recordingsWithFreshUris);
            }
          } else {
            setRecordings(parsedRecordings);
          }
        }
      } catch (error) {
        console.error("Could not load saved recordings:", error);
      } finally {
        if (isMounted) {
          setIsLoadingRecordings(false);
        }
      }
    };

    loadRecordings();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleStartRecording = async () => {
    if (isSettingsLoading) {
      return;
    }

    try {
      setIsProcessing(true);

      const permission = await AudioModule.requestRecordingPermissionsAsync();

      if (!permission.granted) {
        showAlert(
          "Microphone permission required",
          "Please allow Echo Journal to access your microphone before recording.",
        );
        return;
      }

      await setAudioModeAsync({
        playsInSilentMode: true,
        allowsRecording: true,
      });

      const selectedPreset =
        recordingQuality === "high"
          ? RecordingPresets.HIGH_QUALITY
          : RecordingPresets.LOW_QUALITY;

      await audioRecorder.prepareToRecordAsync(selectedPreset);
      audioRecorder.record();
    } catch (error) {
      console.error("Could not start recording:", error);
      showAlert(
        "Recording error",
        "We couldn't start your recording. Please try again.",
      );
    } finally {
      setIsProcessing(false);
    }
  };

  const handleStopRecording = async () => {
    try {
      setIsProcessing(true);

      const duration = recorderState.durationMillis;

      await audioRecorder.stop();

      const uri = audioRecorder.uri;

      if (!uri) {
        showAlert(
          "Recording not saved",
          "We couldn't find the saved audio file. Please try again.",
        );
        return;
      }

      const recordingId = `${Date.now()}`;

      if (Platform.OS === "web") {
        const audioResponse = await fetch(uri);
        const audioBlob = await audioResponse.blob();

        await saveWebAudio(recordingId, audioBlob);
      }

      const newRecording: SavedRecording = {
        id: recordingId,
        uri,
        title: `Voice note ${recordings.length + 1}`,
        date: new Date().toLocaleString(),
        duration,
      };

      const updatedRecordings = [newRecording, ...recordings];

      await AsyncStorage.setItem(
        RECORDINGS_STORAGE_KEY,
        JSON.stringify(updatedRecordings),
      );

      setRecordings(updatedRecordings);

      showAlert(
        "Recording saved",
        "Your voice note has been saved successfully.",
      );
    } catch (error) {
      console.error("Could not save recording:", error);
      showAlert(
        "Saving error",
        "Something went wrong while saving your recording.",
      );
    } finally {
      setIsProcessing(false);
    }
  };

  const handleRenameRecording = async (
    recordingId: string,
    newTitle: string,
  ) => {
    const trimmedTitle = newTitle.trim();

    if (!trimmedTitle) {
      showAlert("Title required", "Please enter a name for your recording.");
      return;
    }

    try {
      const updatedRecordings = recordings.map((recording) =>
        recording.id === recordingId
          ? { ...recording, title: trimmedTitle }
          : recording,
      );

      await AsyncStorage.setItem(
        RECORDINGS_STORAGE_KEY,
        JSON.stringify(updatedRecordings),
      );

      setRecordings(updatedRecordings);

      showAlert("Recording renamed", "Your voice note name has been updated.");
    } catch (error) {
      console.error("Could not rename recording:", error);
      showAlert(
        "Rename error",
        "We couldn't rename your recording. Please try again.",
      );
    }
  };

  const handleDeleteRecording = async (recordingId: string) => {
    const recordingToDelete = recordings.find(
      (recording) => recording.id === recordingId,
    );

    if (!recordingToDelete) {
      return;
    }

    try {
      if (Platform.OS === "web") {
        await deleteWebAudio(recordingId);

        if (recordingToDelete.uri.startsWith("blob:")) {
          URL.revokeObjectURL(recordingToDelete.uri);
        }
      } else {
        const audioFile = new File(recordingToDelete.uri);

        if (audioFile.exists) {
          audioFile.delete();
        }
      }

      const updatedRecordings = recordings.filter(
        (recording) => recording.id !== recordingId,
      );

      await AsyncStorage.setItem(
        RECORDINGS_STORAGE_KEY,
        JSON.stringify(updatedRecordings),
      );

      setRecordings(updatedRecordings);

      showAlert("Recording deleted", "Your voice note has been deleted.");
    } catch (error) {
      console.error("Could not delete recording:", error);
      showAlert(
        "Delete error",
        "We couldn't delete your recording. Please try again.",
      );
    }
  };

  const handleRecordingButton = () => {
    if (recorderState.isRecording) {
      handleStopRecording();
    } else {
      handleStartRecording();
    }
  };

  return {
    recordings,
    isProcessing: isProcessing || isLoadingRecordings || isSettingsLoading,
    recorderState,
    handleRecordingButton,
    handleRenameRecording,
    handleDeleteRecording,
  };
}
