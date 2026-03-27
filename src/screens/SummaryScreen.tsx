import React, { useRef, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, Animated } from 'react-native';
import { useAppStore } from '../store/useAppStore';
import { Button } from '../components/Button';
import { Colors, Spacing, BorderRadius, Typography, Shadows } from '../theme';
import { Takeaway } from '../types';

export function SummaryScreen() {
    const { summaryData, topic, resetApp } = useAppStore();

    const fadeAnim = useRef(new Animated.Value(0)).current;
    const scaleAnim = useRef(new Animated.Value(0.92)).current;

    useEffect(() => {
        Animated.parallel([
            Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
            Animated.spring(scaleAnim, {
                toValue: 1,
                friction: 7,
                tension: 100,
                useNativeDriver: true,
            }),
        ]).start();
    }, []);

    if (!summaryData) return null;

    const { secondTranscript, encouragement, improvements, takeaways } = summaryData;

    return (
        <Animated.ScrollView
            style={[styles.scroll, { opacity: fadeAnim }]}
            contentContainerStyle={styles.container}
        >
            {/* Celebration header */}
            <Animated.View style={[styles.celebCard, Shadows.lg, { transform: [{ scale: scaleAnim }] }]}>
                <Text style={styles.celebEmoji}>🎉</Text>
                <Text style={styles.celebTitle}>Session Complete!</Text>
                <Text style={styles.celebTopic}>📌 {topic}</Text>
                <Text style={styles.encouragement}>{encouragement}</Text>
            </Animated.View>

            {/* Improvements */}
            {improvements.length > 0 && (
                <View style={[styles.card, Shadows.sm]}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardEmoji}>📈</Text>
                        <Text style={styles.cardTitle}>You Improved On</Text>
                    </View>
                    {improvements.map((imp, i) => (
                        <View key={`imp-${i}`} style={styles.improvementRow}>
                            <Text style={styles.checkmark}>✅</Text>
                            <Text style={styles.improvementText}>{imp}</Text>
                        </View>
                    ))}
                </View>
            )}

            {/* Today's Takeaways */}
            <View style={[styles.card, Shadows.sm]}>
                <View style={styles.cardHeader}>
                    <Text style={styles.cardEmoji}>💡</Text>
                    <Text style={styles.cardTitle}>Today's Takeaways</Text>
                </View>
                <Text style={styles.takeawaySubtitle}>
                    Remember these 3 key phrases from today's session:
                </Text>
                {takeaways.map((item, i) => (
                    <TakeawayCard key={`takeaway-${i}`} item={item} index={i} />
                ))}
            </View>

            {/* Final transcript */}
            <View style={[styles.card, { backgroundColor: Colors.bg }, Shadows.sm]}>
                <View style={styles.cardHeader}>
                    <Text style={styles.cardEmoji}>📝</Text>
                    <Text style={styles.cardTitle}>Your Final Transcript</Text>
                </View>
                <Text style={styles.transcriptText}>{secondTranscript}</Text>
            </View>

            {/* Sample Monologue */}
            {summaryData.sampleMonologue && (
                <View style={[styles.card, { backgroundColor: Colors.primaryMuted }, Shadows.sm]}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardEmoji}>🏆</Text>
                        <Text style={styles.cardTitle}>Perfect Example</Text>
                    </View>
                    <Text style={styles.takeawaySubtitle}>Learn from this native-level sample answering all guiding questions:</Text>
                    <Text style={[styles.transcriptText, { fontStyle: 'italic', fontWeight: '500' }]}>{summaryData.sampleMonologue}</Text>
                </View>
            )}

            {/* CTA */}
            <View style={styles.cta}>
                <Button
                    label="🏠  New Topic"
                    onPress={resetApp}
                    size="lg"
                    style={styles.ctaButton}
                />
                <Text style={styles.ctaHint}>
                    Keep practicing daily for best results! 💪
                </Text>
            </View>
        </Animated.ScrollView>
    );
}

function TakeawayCard({ item, index }: { item: Takeaway; index: number }) {
    return (
        <View style={takeawayStyles.card}>
            <View style={takeawayStyles.indexBadge}>
                <Text style={takeawayStyles.indexText}>{index + 1}</Text>
            </View>
            <View style={takeawayStyles.content}>
                <Text style={takeawayStyles.phrase}>{item.phrase}</Text>
                <Text style={takeawayStyles.usage}>{item.usage}</Text>
            </View>
        </View>
    );
}

// ---------------------------------------------------------------------------
// Styles
// ---------------------------------------------------------------------------
const styles = StyleSheet.create({
    scroll: { flex: 1, backgroundColor: Colors.bg },
    container: { paddingHorizontal: Spacing.lg, paddingTop: Spacing.lg, paddingBottom: Spacing.xxl },

    celebCard: {
        backgroundColor: Colors.bgCard,
        borderRadius: BorderRadius.lg,
        padding: Spacing.xl,
        alignItems: 'center',
        marginBottom: Spacing.lg,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    celebEmoji: { fontSize: 60, marginBottom: Spacing.md },
    celebTitle: {
        fontSize: Typography.fontSizeXxl,
        fontWeight: Typography.fontWeightBold,
        color: Colors.textPrimary,
        letterSpacing: -0.5,
        marginBottom: Spacing.xs,
    },
    celebTopic: {
        fontSize: Typography.fontSizeSm,
        color: Colors.primaryLight,
        fontWeight: Typography.fontWeightMedium,
        marginBottom: Spacing.md,
    },
    encouragement: {
        fontSize: Typography.fontSizeMd,
        color: Colors.textSecondary,
        textAlign: 'center',
        lineHeight: 24,
    },

    card: {
        backgroundColor: Colors.bgCard,
        borderRadius: BorderRadius.lg,
        padding: Spacing.lg,
        marginBottom: Spacing.lg,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.sm,
        marginBottom: Spacing.md,
        paddingBottom: Spacing.md,
        borderBottomWidth: 1,
        borderBottomColor: Colors.border,
    },
    cardEmoji: { fontSize: 20 },
    cardTitle: {
        fontSize: Typography.fontSizeLg,
        fontWeight: Typography.fontWeightBold,
        color: Colors.textPrimary,
    },

    improvementRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: Spacing.sm,
        marginBottom: Spacing.sm,
    },
    checkmark: { fontSize: 16, marginTop: 2 },
    improvementText: {
        flex: 1,
        fontSize: Typography.fontSizeMd,
        color: Colors.textSecondary,
        lineHeight: 22,
    },

    takeawaySubtitle: {
        fontSize: Typography.fontSizeSm,
        color: Colors.textMuted,
        marginBottom: Spacing.md,
    },

    transcriptText: {
        fontSize: Typography.fontSizeMd,
        color: Colors.textPrimary,
        lineHeight: 26,
    },

    cta: { alignItems: 'center', gap: Spacing.sm, marginTop: Spacing.sm },
    ctaButton: { width: '100%' },
    ctaHint: {
        fontSize: Typography.fontSizeSm,
        color: Colors.textMuted,
    },
});

const takeawayStyles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: Spacing.md,
        backgroundColor: Colors.bgCard,
        borderRadius: BorderRadius.md,
        padding: Spacing.md,
        marginBottom: Spacing.sm,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    indexBadge: {
        width: 30,
        height: 30,
        borderRadius: 15,
        backgroundColor: Colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
    },
    indexText: {
        fontSize: Typography.fontSizeSm,
        fontWeight: Typography.fontWeightBold,
        color: Colors.textInverse,
    },
    content: { flex: 1 },
    phrase: {
        fontSize: Typography.fontSizeMd,
        fontWeight: Typography.fontWeightBold,
        color: Colors.primary,
        marginBottom: 4,
    },
    usage: {
        fontSize: Typography.fontSizeSm,
        color: Colors.textSecondary,
        lineHeight: 18,
    },
});
