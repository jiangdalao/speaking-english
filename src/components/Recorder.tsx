import React, { useEffect, useRef, useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Animated,
    Alert,
} from 'react-native';
import { Audio } from 'expo-av';
import { Colors, Spacing, BorderRadius, Typography, Shadows } from '../theme';
import { PulseRing } from './PulseRing';

interface RecorderProps {
    onRecordingComplete: (uri: string) => void;
    attemptNumber?: number;
}

export function Recorder({ onRecordingComplete, attemptNumber = 1 }: RecorderProps) {
    const [isRecording, setIsRecording] = useState(false);
    const [seconds, setSeconds] = useState(0);
    const [permissionGranted, setPermissionGranted] = useState(false);
    const recordingRef = useRef<Audio.Recording | null>(null);
    const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const scaleAnim = useRef(new Animated.Value(1)).current;

    // Request microphone permission on mount
    useEffect(() => {
        (async () => {
            const { granted } = await Audio.requestPermissionsAsync();
            setPermissionGranted(granted);
            if (granted) {
                await Audio.setAudioModeAsync({
                    allowsRecordingIOS: true,
                    playsInSilentModeIOS: true,
                });
            }
        })();

        return () => {
            if (timerRef.current) clearInterval(timerRef.current);
        };
    }, []);

    const formatTime = (s: number) => {
        const m = Math.floor(s / 60)
            .toString()
            .padStart(2, '0');
        const sec = (s % 60).toString().padStart(2, '0');
        return `${m}:${sec}`;
    };

    const startRecording = async () => {
        if (!permissionGranted) {
            Alert.alert('Permission required', 'Microphone access is needed to record.');
            return;
        }
        try {
            const { recording } = await Audio.Recording.createAsync(
                Audio.RecordingOptionsPresets.HIGH_QUALITY,
            );
            recordingRef.current = recording;
            setIsRecording(true);
            setSeconds(0);
            timerRef.current = setInterval(() => setSeconds((s) => s + 1), 1000);

            // Bounce animation on press
            Animated.sequence([
                Animated.timing(scaleAnim, { toValue: 0.9, duration: 80, useNativeDriver: true }),
                Animated.timing(scaleAnim, { toValue: 1, duration: 80, useNativeDriver: true }),
            ]).start();
        } catch (err) {
            Alert.alert('Error', 'Failed to start recording.');
            console.error('Recording error:', err);
        }
    };

    const stopRecording = async () => {
        if (!recordingRef.current) return;
        if (timerRef.current) clearInterval(timerRef.current);

        try {
            await recordingRef.current.stopAndUnloadAsync();
            const uri = recordingRef.current.getURI();
            setIsRecording(false);
            recordingRef.current = null;

            // Bounce
            Animated.sequence([
                Animated.timing(scaleAnim, { toValue: 0.9, duration: 80, useNativeDriver: true }),
                Animated.timing(scaleAnim, { toValue: 1, duration: 80, useNativeDriver: true }),
            ]).start();

            if (uri) {
                onRecordingComplete(uri);
            }
        } catch (err) {
            console.error('Stop recording error:', err);
        }
    };

    const toggleRecording = () => {
        if (isRecording) {
            stopRecording();
        } else {
            startRecording();
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.rowContainer}>
                <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
                    <TouchableOpacity
                        style={[styles.smallMicBtn, isRecording && styles.smallMicBtnActive]}
                        onPress={toggleRecording}
                        activeOpacity={0.85}
                    >
                        <Text style={styles.smallMicIcon}>{isRecording ? '⏹' : '🎙️'}</Text>
                    </TouchableOpacity>
                </Animated.View>

                <View style={styles.textContainer}>
                    <Text style={styles.statusTextLine}>
                        {isRecording ? 'Recording...' : 'Tap to start...'}
                    </Text>
                </View>

                <Text style={[styles.timerSmall, isRecording && styles.timerActive]}>
                    {formatTime(seconds)}
                </Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        width: '100%',
    },
    rowContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: Spacing.lg,
        paddingVertical: Spacing.md,
    },
    smallMicBtn: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: Colors.bgCard,
        borderWidth: 2,
        borderColor: Colors.textPrimary,
        alignItems: 'center',
        justifyContent: 'center',
    },
    smallMicBtnActive: {
        backgroundColor: Colors.recordingMuted,
        borderColor: Colors.recording,
    },
    smallMicIcon: {
        fontSize: 20,
    },
    textContainer: {
        flex: 1,
        paddingHorizontal: Spacing.md,
    },
    statusTextLine: {
        fontSize: Typography.fontSizeMd,
        color: Colors.textPrimary,
        fontWeight: Typography.fontWeightMedium,
    },
    timerSmall: {
        fontSize: Typography.fontSizeLg,
        fontWeight: Typography.fontWeightBold,
        color: Colors.textMuted,
        fontVariant: ['tabular-nums'],
    },
    timerActive: {
        color: Colors.recording,
    },
});
