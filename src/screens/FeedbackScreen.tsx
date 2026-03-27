import React, { useRef, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, Animated } from 'react-native';
import { useAppStore } from '../store/useAppStore';
import { Button } from '../components/Button';
import { Colors, Spacing, BorderRadius, Typography, Shadows } from '../theme';
import { GrammarCorrection, VocabularySuggestion } from '../types';

export function FeedbackScreen() {
    const { feedbackData, topic } = useAppStore();

    const fadeAnim = useRef(new Animated.Value(0)).current;
    const slideAnim = useRef(new Animated.Value(30)).current;

    useEffect(() => {
        Animated.parallel([
            Animated.timing(fadeAnim, { toValue: 1, duration: 500, useNativeDriver: true }),
            Animated.timing(slideAnim, { toValue: 0, duration: 500, useNativeDriver: true }),
        ]).start();
    }, []);

    if (!feedbackData) return null;

    const {
        transcript,
        grammarCorrections,
        vocabularySuggestions,
        structuralAdvice,
        overallComment,
    } = feedbackData;

    return (
        <Animated.ScrollView
            style={[styles.scroll, { opacity: fadeAnim }]}
            contentContainerStyle={styles.container}
        >
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.pageTitle}>Feedback</Text>
                <Text style={styles.topicPill}>📌 {topic}</Text>
            </View>

            {/* Overall comment */}
            <View style={[styles.overallCard, Shadows.md]}>
                <Text style={styles.overallEmoji}>✨</Text>
                <Text style={styles.overallComment}>{overallComment}</Text>
            </View>

            {/* Transcript */}
            <SectionCard emoji="📝" title="Your Transcript" tint={Colors.bg}>
                <Text style={styles.transcriptText}>{transcript}</Text>
            </SectionCard>

            {/* Grammar Corrections */}
            {grammarCorrections.length > 0 && (
                <SectionCard emoji="✏️" title="Grammar Corrections">
                    {grammarCorrections.map((item, i) => (
                        <GrammarCard key={i} item={item} />
                    ))}
                </SectionCard>
            )}

            {/* Vocabulary Suggestions */}
            {vocabularySuggestions.length > 0 && (
                <SectionCard emoji="💎" title="Vocabulary Upgrades">
                    {vocabularySuggestions.map((item, i) => (
                        <VocabUpgradeCard key={i} item={item} />
                    ))}
                </SectionCard>
            )}

            {/* Structural Advice */}
            {structuralAdvice.length > 0 && (
                <SectionCard emoji="🏗️" title="Structural Advice">
                    {structuralAdvice.map((advice, i) => (
                        <View key={i} style={styles.adviceRow}>
                            <Text style={styles.adviceBullet}>→</Text>
                            <Text style={styles.adviceText}>{advice}</Text>
                        </View>
                    ))}
                </SectionCard>
            )}

            {/* CTA */}
            <View style={styles.cta}>
                <Text style={styles.ctaHint}>
                    Apply the feedback above in your next attempt!
                </Text>
                <Button
                    label="🎙️  Try Again"
                    onPress={() => useAppStore.setState({ phase: 'second_monologue' })}
                    size="lg"
                    style={styles.ctaButton}
                />
            </View>
        </Animated.ScrollView>
    );
}

function SectionCard({
    emoji,
    title,
    tint,
    children,
}: {
    emoji: string;
    title: string;
    tint?: string;
    children: React.ReactNode;
}) {
    return (
        <View style={[sectionStyles.card, Shadows.sm, tint ? { backgroundColor: tint } : {}]}>
            <View style={sectionStyles.headerRow}>
                <Text style={sectionStyles.emoji}>{emoji}</Text>
                <Text style={sectionStyles.title}>{title}</Text>
            </View>
            {children}
        </View>
    );
}

function GrammarCard({ item }: { item: GrammarCorrection }) {
    return (
        <View style={grammarStyles.card}>
            <View style={grammarStyles.row}>
                <View style={grammarStyles.badgeWrong}>
                    <Text style={grammarStyles.badgeLabel}>✗</Text>
                </View>
                <Text style={grammarStyles.wrong}>{item.original}</Text>
            </View>
            <View style={grammarStyles.row}>
                <View style={grammarStyles.badgeRight}>
                    <Text style={grammarStyles.badgeLabel}>✓</Text>
                </View>
                <Text style={grammarStyles.correct}>{item.corrected}</Text>
            </View>
            <Text style={grammarStyles.explanation}>{item.explanation}</Text>
        </View>
    );
}

function VocabUpgradeCard({ item }: { item: VocabularySuggestion }) {
    return (
        <View style={upgradeStyles.card}>
            <View style={upgradeStyles.row}>
                <Text style={upgradeStyles.used}>{item.used}</Text>
                <Text style={upgradeStyles.arrow}> → </Text>
                <Text style={upgradeStyles.better}>{item.better}</Text>
            </View>
            <Text style={upgradeStyles.reason}>{item.reason}</Text>
        </View>
    );
}

// ---------------------------------------------------------------------------
// Styles
// ---------------------------------------------------------------------------
const styles = StyleSheet.create({
    scroll: { flex: 1, backgroundColor: Colors.bg },
    container: { paddingHorizontal: Spacing.lg, paddingTop: Spacing.lg, paddingBottom: Spacing.xxl },

    header: { marginBottom: Spacing.lg },
    pageTitle: {
        fontSize: Typography.fontSizeXxl,
        fontWeight: Typography.fontWeightBold,
        color: Colors.textPrimary,
        letterSpacing: -0.5,
        marginBottom: Spacing.xs,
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
    },

    overallCard: {
        backgroundColor: Colors.bgCard,
        borderRadius: BorderRadius.lg,
        padding: Spacing.lg,
        flexDirection: 'row',
        gap: Spacing.md,
        alignItems: 'flex-start',
        marginBottom: Spacing.lg,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    overallEmoji: { fontSize: 26 },
    overallComment: {
        flex: 1,
        fontSize: Typography.fontSizeMd,
        color: Colors.textPrimary,
        lineHeight: 24,
        fontWeight: Typography.fontWeightMedium,
    },

    transcriptText: {
        fontSize: Typography.fontSizeMd,
        color: Colors.textPrimary,
        lineHeight: 26,
    },

    adviceRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: Spacing.sm,
        marginBottom: Spacing.md,
    },
    adviceBullet: {
        fontSize: Typography.fontSizeMd,
        color: Colors.primary,
        fontWeight: Typography.fontWeightBold,
        marginTop: 2,
    },
    adviceText: {
        flex: 1,
        fontSize: Typography.fontSizeMd,
        color: Colors.textSecondary,
        lineHeight: 22,
    },

    cta: { alignItems: 'center', gap: Spacing.sm, marginTop: Spacing.md },
    ctaHint: { fontSize: Typography.fontSizeSm, color: Colors.textMuted },
    ctaButton: { width: '100%' },
});

const sectionStyles = StyleSheet.create({
    card: {
        backgroundColor: Colors.bgCard,
        borderRadius: BorderRadius.lg,
        padding: Spacing.lg,
        marginBottom: Spacing.lg,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.sm,
        marginBottom: Spacing.md,
        paddingBottom: Spacing.md,
        borderBottomWidth: 1,
        borderBottomColor: Colors.border,
    },
    emoji: { fontSize: 20 },
    title: {
        fontSize: Typography.fontSizeLg,
        fontWeight: Typography.fontWeightBold,
        color: Colors.textPrimary,
    },
});

const grammarStyles = StyleSheet.create({
    card: {
        backgroundColor: Colors.bgCard,
        borderRadius: BorderRadius.md,
        padding: Spacing.md,
        marginBottom: Spacing.sm,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    row: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, marginBottom: 4 },
    badgeWrong: {
        width: 20, height: 20, borderRadius: 10,
        backgroundColor: Colors.recordingMuted,
        alignItems: 'center', justifyContent: 'center',
    },
    badgeRight: {
        width: 20, height: 20, borderRadius: 10,
        backgroundColor: Colors.successMuted,
        alignItems: 'center', justifyContent: 'center',
    },
    badgeLabel: { fontSize: 11, fontWeight: Typography.fontWeightBold },
    wrong: {
        fontSize: Typography.fontSizeMd,
        color: Colors.recording,
        textDecorationLine: 'line-through',
        flex: 1,
    },
    correct: {
        fontSize: Typography.fontSizeMd,
        color: Colors.success,
        fontWeight: Typography.fontWeightSemibold,
        flex: 1,
    },
    explanation: {
        fontSize: Typography.fontSizeSm,
        color: Colors.textMuted,
        lineHeight: 18,
        marginTop: Spacing.xs,
    },
});

const upgradeStyles = StyleSheet.create({
    card: {
        backgroundColor: Colors.bgCard,
        borderRadius: BorderRadius.md,
        padding: Spacing.md,
        marginBottom: Spacing.sm,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 4,
        flexWrap: 'wrap',
    },
    used: {
        fontSize: Typography.fontSizeMd,
        color: Colors.textMuted,
        textDecorationLine: 'line-through',
    },
    arrow: {
        fontSize: Typography.fontSizeMd,
        color: Colors.primary,
        fontWeight: Typography.fontWeightBold,
    },
    better: {
        fontSize: Typography.fontSizeMd,
        color: Colors.primary,
        fontWeight: Typography.fontWeightBold,
    },
    reason: {
        fontSize: Typography.fontSizeSm,
        color: Colors.textSecondary,
        lineHeight: 18,
    },
});
