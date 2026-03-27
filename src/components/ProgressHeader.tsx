import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors, Spacing, Typography, BorderRadius } from '../theme';
import { AppPhase } from '../types';

const PHASES: AppPhase[] = [
    'topic_selection',
    'preparation',
    'first_monologue',
    'feedback',
    'second_monologue',
    'summary',
];

const PHASE_LABELS: Record<AppPhase, string> = {
    topic_selection: 'Topic',
    preparation: 'Prep',
    first_monologue: 'Speak',
    feedback: 'Feedback',
    second_monologue: 'Retry',
    summary: 'Done',
};

const PHASE_EMOJIS: Record<AppPhase, string> = {
    topic_selection: '🎯',
    preparation: '📚',
    first_monologue: '🎙️',
    feedback: '✏️',
    second_monologue: '🚀',
    summary: '🎉',
};

interface ProgressHeaderProps {
    currentPhase: AppPhase;
    onBack?: () => void;
}

export function ProgressHeader({ currentPhase, onBack }: ProgressHeaderProps) {
    const currentIndex = PHASES.indexOf(currentPhase);

    return (
        <View style={styles.container}>
            {/* Back button */}
            <View style={styles.backContainer}>
                {onBack && currentPhase !== 'topic_selection' && (
                    <TouchableOpacity onPress={onBack} style={styles.backButton} activeOpacity={0.7}>
                        <Text style={styles.backText}>← Back</Text>
                    </TouchableOpacity>
                )}
            </View>

            {/* Step dots */}
            <View style={styles.dots}>
                {PHASES.map((phase, i) => {
                    const isCompleted = i < currentIndex;
                    const isCurrent = i === currentIndex;
                    return (
                        <View key={phase} style={styles.stepWrapper}>
                            <View
                                style={[
                                    styles.dot,
                                    isCompleted && styles.dotCompleted,
                                    isCurrent && styles.dotCurrent,
                                ]}
                            >
                                {isCompleted ? (
                                    <Text style={styles.dotCheck}>✓</Text>
                                ) : (
                                    <Text style={[styles.dotLabel, isCurrent && styles.dotLabelActive]}>
                                        {i + 1}
                                    </Text>
                                )}
                            </View>
                            {i < PHASES.length - 1 && (
                                <View style={[styles.line, isCompleted && styles.lineCompleted]} />
                            )}
                        </View>
                    );
                })}
            </View>

            {/* Current phase label */}
            <Text style={styles.phaseLabel}>
                {PHASE_EMOJIS[currentPhase]} {PHASE_LABELS[currentPhase]}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingTop: 56,
        paddingBottom: Spacing.md,
        paddingHorizontal: Spacing.lg,
        backgroundColor: Colors.bgCard,
        borderBottomWidth: 1,
        borderBottomColor: Colors.border,
        alignItems: 'center',
    },
    backContainer: {
        position: 'absolute',
        left: Spacing.lg,
        top: 56,
        height: 36,
        justifyContent: 'center',
    },
    backButton: { paddingVertical: 4, paddingRight: Spacing.sm },
    backText: {
        fontSize: Typography.fontSizeSm,
        color: Colors.primary,
        fontWeight: Typography.fontWeightMedium,
    },

    dots: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: Spacing.sm,
    },
    stepWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    dot: {
        width: 26,
        height: 26,
        borderRadius: 13,
        backgroundColor: Colors.bg,
        borderWidth: 2,
        borderColor: Colors.border,
        alignItems: 'center',
        justifyContent: 'center',
    },
    dotCompleted: {
        backgroundColor: Colors.success,
        borderColor: Colors.success,
    },
    dotCurrent: {
        backgroundColor: Colors.primary,
        borderColor: Colors.primary,
    },
    dotLabel: {
        fontSize: 11,
        fontWeight: Typography.fontWeightBold,
        color: Colors.textMuted,
    },
    dotLabelActive: { color: Colors.textInverse },
    dotCheck: {
        fontSize: 11,
        fontWeight: Typography.fontWeightBold,
        color: Colors.textInverse,
    },
    line: {
        width: 24,
        height: 2,
        backgroundColor: Colors.border,
        marginHorizontal: 2,
    },
    lineCompleted: {
        backgroundColor: Colors.success,
    },

    phaseLabel: {
        fontSize: Typography.fontSizeSm,
        fontWeight: Typography.fontWeightSemibold,
        color: Colors.textSecondary,
    },
});
