import React, { useRef, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, Animated, TouchableOpacity } from 'react-native';
import { useAppStore } from '../store/useAppStore';
import { Recorder } from '../components/Recorder';
import { Colors, Spacing, BorderRadius, Typography, Shadows } from '../theme';

interface MonologueScreenProps {
    attempt: 1 | 2;
}

export function MonologueScreen({ attempt }: MonologueScreenProps) {
    const { topic, preparationMaterial, processFirstMonologue, processSecondMonologue } =
        useAppStore();
    const fadeAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.timing(fadeAnim, { toValue: 1, duration: 400, useNativeDriver: true }).start();
    }, []);

    const handleRecordingComplete = (uri: string) => {
        if (attempt === 1) {
            processFirstMonologue(uri);
        } else {
            processSecondMonologue(uri);
        }
    };

    return (
        <Animated.ScrollView
            style={[styles.scroll, { opacity: fadeAnim }]}
            contentContainerStyle={styles.container}
        >
            {/* Header */}
            <View style={styles.header}>
                <View style={styles.headerTopRow}>
                    <Text style={styles.attemptBadge}>
                        {attempt === 1 ? '🎯 First Attempt' : '🚀 Second Attempt'}
                    </Text>
                    {attempt === 1 && (
                        <TouchableOpacity
                            style={styles.backButton}
                            onPress={() => useAppStore.setState({ phase: 'preparation' })}
                        >
                            <Text style={styles.backText}>← Back</Text>
                        </TouchableOpacity>
                    )}
                </View>
                <Text style={styles.topicPill}>📌 {topic}</Text>
                {attempt === 2 && (
                    <View style={[styles.reminderCard, Shadows.sm]}>
                        <Text style={styles.reminderTitle}>💡 Remember the Feedback</Text>
                        <Text style={styles.reminderText}>
                            Apply the corrections and suggestions from your last attempt.
                            Focus on grammar and richer vocabulary.
                        </Text>
                    </View>
                )}
            </View>

            {/* Recorder */}
            <View style={[styles.recorderCard, Shadows.md]}>
                <Recorder
                    onRecordingComplete={handleRecordingComplete}
                    attemptNumber={attempt}
                />
            </View>

            {/* Quick reference */}
            {preparationMaterial && (
                <View style={styles.quickRef}>
                    <Text style={styles.quickRefTitle}>Preparation Material</Text>
                    <Text style={styles.quickRefLabel}>Vocabulary to use:</Text>
                    <View style={styles.chipContainer}>
                        {preparationMaterial.vocabulary.map((v, i) => (
                            <View key={`voc-${i}`} style={styles.chip}>
                                <Text style={styles.chipText}>{v.word}</Text>
                            </View>
                        ))}
                    </View>
                    <Text style={[styles.quickRefLabel, { marginTop: Spacing.md }]}>Structures to use:</Text>
                    {preparationMaterial.sentenceStructures.map((s, i) => (
                        <Text key={`str-${i}`} style={styles.quickRefQ}>
                            • {s.pattern}
                        </Text>
                    ))}
                    <Text style={[styles.quickRefLabel, { marginTop: Spacing.md }]}>Address these questions:</Text>
                    {preparationMaterial.guidingQuestions.map((q, i) => (
                        <Text key={`q-${i}`} style={styles.quickRefQ}>
                            {i + 1}. {q}
                        </Text>
                    ))}
                </View>
            )}

            {attempt === 2 && (
                <View style={[styles.quickRef, { marginTop: Spacing.lg }]}>
                    <Text style={styles.quickRefTitle}>Your Feedback</Text>
                    <Text style={styles.quickRefLabel}>Focus on resolving these:</Text>
                    {useAppStore.getState().feedbackData?.structuralAdvice.map((advice, i) => (
                        <Text key={`adv-${i}`} style={styles.quickRefQ}>
                            • {advice}
                        </Text>
                    ))}
                    <Text style={[styles.quickRefLabel, { marginTop: Spacing.md }]}>Vocabulary to upgrade:</Text>
                    <View style={styles.chipContainer}>
                        {useAppStore.getState().feedbackData?.vocabularySuggestions.map((v, i) => (
                            <View key={`upg-${i}`} style={styles.chip}>
                                <Text style={styles.chipText}>{v.better}</Text>
                            </View>
                        ))}
                    </View>
                </View>
            )}
        </Animated.ScrollView>
    );
}

const styles = StyleSheet.create({
    scroll: { flex: 1, backgroundColor: Colors.bg },
    container: { paddingHorizontal: Spacing.lg, paddingTop: Spacing.lg, paddingBottom: Spacing.xxl },

    header: { marginBottom: Spacing.lg },
    headerTopRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Spacing.sm,
    },
    attemptBadge: {
        fontSize: Typography.fontSizeXl,
        fontWeight: Typography.fontWeightBold,
        color: Colors.textPrimary,
    },
    backButton: {
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.xs,
        backgroundColor: Colors.bgCard,
        borderRadius: BorderRadius.full,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    backText: {
        fontSize: Typography.fontSizeSm,
        fontWeight: Typography.fontWeightMedium,
        color: Colors.textSecondary,
    },
    topicPill: {
        fontSize: Typography.fontSizeSm,
        color: Colors.primary,
        fontWeight: Typography.fontWeightSemibold,
        backgroundColor: Colors.primaryMuted,
        alignSelf: 'flex-start',
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.xs,
        borderRadius: BorderRadius.full,
        overflow: 'hidden',
        marginBottom: Spacing.md,
    },
    reminderCard: {
        backgroundColor: Colors.bgCard,
        borderRadius: BorderRadius.lg,
        padding: Spacing.md,
        borderLeftWidth: 3,
        borderLeftColor: Colors.textPrimary,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    reminderTitle: {
        fontSize: Typography.fontSizeMd,
        fontWeight: Typography.fontWeightBold,
        color: Colors.textPrimary,
        marginBottom: Spacing.xs,
    },
    reminderText: {
        fontSize: Typography.fontSizeSm,
        color: Colors.textSecondary,
        lineHeight: 19,
    },

    recorderCard: {
        backgroundColor: Colors.bgCard,
        borderRadius: BorderRadius.lg,
        marginBottom: Spacing.lg,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: Colors.border,
    },

    quickRef: {
        backgroundColor: Colors.bgCard,
        borderRadius: BorderRadius.lg,
        padding: Spacing.lg,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    quickRefTitle: {
        fontSize: Typography.fontSizeSm,
        fontWeight: Typography.fontWeightSemibold,
        color: Colors.textMuted,
        letterSpacing: 1,
        textTransform: 'uppercase',
        marginBottom: Spacing.sm,
    },
    quickRefLabel: {
        fontSize: Typography.fontSizeSm,
        color: Colors.textSecondary,
        marginBottom: Spacing.sm,
    },
    quickRefQ: {
        fontSize: Typography.fontSizeSm,
        color: Colors.textPrimary,
        lineHeight: 22,
        marginBottom: Spacing.xs,
    },
    chipContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: Spacing.xs,
    },
    chip: {
        backgroundColor: Colors.primaryMuted,
        paddingHorizontal: Spacing.sm,
        paddingVertical: Spacing.xs,
        borderRadius: BorderRadius.md,
    },
    chipText: {
        fontSize: Typography.fontSizeXs,
        color: Colors.primaryDark,
        fontWeight: Typography.fontWeightMedium,
    },
});
