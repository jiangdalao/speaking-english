import React, { useRef, useEffect } from 'react';
import {
    View,
    Text,
    ScrollView,
    StyleSheet,
    Animated,
} from 'react-native';
import { useAppStore } from '../store/useAppStore';
import { Button } from '../components/Button';
import { Colors, Spacing, BorderRadius, Typography, Shadows } from '../theme';
import { VocabularyItem, SentenceStructure } from '../types';

export function PreparationScreen() {
    const { topic, preparationMaterial, phase } = useAppStore();

    const store = useAppStore();
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const slideAnim = useRef(new Animated.Value(20)).current;

    useEffect(() => {
        Animated.parallel([
            Animated.timing(fadeAnim, { toValue: 1, duration: 500, useNativeDriver: true }),
            Animated.timing(slideAnim, { toValue: 0, duration: 500, useNativeDriver: true }),
        ]).start();
    }, []);

    if (!preparationMaterial) return null;

    const { vocabulary, sentenceStructures, guidingQuestions } = preparationMaterial;

    return (
        <Animated.ScrollView
            style={[styles.scroll, { opacity: fadeAnim }]}
            contentContainerStyle={styles.container}
            showsVerticalScrollIndicator={false}
        >
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.topicPill}>📌  {topic}</Text>
                <Text style={styles.pageTitle}>Preparation</Text>
                <Text style={styles.pageSubtitle}>
                    Review these materials before your monologue
                </Text>
            </View>

            {/* Vocabulary Section */}
            <SectionCard emoji="📚" title="Useful Vocabulary">
                {vocabulary.map((item, i) => (
                    <VocabCard key={i} item={item} index={i} />
                ))}
            </SectionCard>

            {/* Sentence Structures */}
            <SectionCard emoji="🔗" title="Sentence Structures">
                {sentenceStructures.map((item, i) => (
                    <StructureCard key={i} item={item} />
                ))}
            </SectionCard>

            {/* Guiding Questions */}
            <SectionCard emoji="💭" title="Guiding Questions">
                <Text style={styles.guideHint}>
                    Try to address these questions in your monologue:
                </Text>
                {guidingQuestions.map((q, i) => (
                    <View key={i} style={styles.questionRow}>
                        <View style={styles.questionBullet}>
                            <Text style={styles.questionNumber}>{i + 1}</Text>
                        </View>
                        <Text style={styles.questionText}>{q}</Text>
                    </View>
                ))}
            </SectionCard>

            {/* CTA */}
            <View style={styles.ctaContainer}>
                <Text style={styles.ctaHint}>Ready? You have up to 2 minutes.</Text>
                <Button
                    label="🎙️  Start Recording"
                    onPress={() => useAppStore.setState({ phase: 'first_monologue' })}
                    size="lg"
                    style={styles.ctaButton}
                />
                <Button
                    label="← Change Topic"
                    onPress={store.resetApp}
                    variant="ghost"
                    size="sm"
                />
            </View>
        </Animated.ScrollView>
    );
}

// --- Sub-components ---

function SectionCard({
    emoji,
    title,
    children,
}: {
    emoji: string;
    title: string;
    children: React.ReactNode;
}) {
    return (
        <View style={[sectionStyles.card, Shadows.sm]}>
            <View style={sectionStyles.header}>
                <Text style={sectionStyles.emoji}>{emoji}</Text>
                <Text style={sectionStyles.title}>{title}</Text>
            </View>
            {children}
        </View>
    );
}

function VocabCard({ item, index }: { item: VocabularyItem; index: number }) {
    return (
        <View style={vocabStyles.card}>
            <View style={vocabStyles.wordRow}>
                <Text style={vocabStyles.word}>{item.word}</Text>
            </View>
            <Text style={vocabStyles.definition}>{item.definition}</Text>
            <Text style={vocabStyles.example}>"{item.example}"</Text>
        </View>
    );
}

function StructureCard({ item }: { item: SentenceStructure }) {
    return (
        <View style={structStyles.card}>
            <Text style={structStyles.pattern}>{item.pattern}</Text>
            <Text style={structStyles.example}>e.g. {item.example}</Text>
        </View>
    );
}

// Styles
const styles = StyleSheet.create({
    scroll: { flex: 1, backgroundColor: Colors.bg },
    container: { paddingHorizontal: Spacing.lg, paddingTop: Spacing.lg, paddingBottom: Spacing.xxl },

    header: { marginBottom: Spacing.xl },
    topicPill: {
        fontSize: Typography.fontSizeSm,
        color: Colors.primary,
        fontWeight: Typography.fontWeightSemibold,
        backgroundColor: Colors.primaryMuted,
        alignSelf: 'flex-start',
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.xs,
        borderRadius: BorderRadius.full,
        marginBottom: Spacing.md,
        overflow: 'hidden',
    },
    pageTitle: {
        fontSize: Typography.fontSizeXxl,
        fontWeight: Typography.fontWeightBold,
        color: Colors.textPrimary,
        letterSpacing: -0.5,
    },
    pageSubtitle: {
        fontSize: Typography.fontSizeMd,
        color: Colors.textSecondary,
        marginTop: Spacing.xs,
    },
    guideHint: {
        fontSize: Typography.fontSizeSm,
        color: Colors.textMuted,
        marginBottom: Spacing.md,
    },
    questionRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: Spacing.md,
        gap: Spacing.md,
    },
    questionBullet: {
        width: 26,
        height: 26,
        borderRadius: 13,
        backgroundColor: Colors.primaryMuted,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 1,
        flexShrink: 0,
    },
    questionNumber: {
        fontSize: Typography.fontSizeSm,
        fontWeight: Typography.fontWeightBold,
        color: Colors.primary,
    },
    questionText: {
        flex: 1,
        fontSize: Typography.fontSizeMd,
        color: Colors.textPrimary,
        lineHeight: 24,
    },
    ctaContainer: { alignItems: 'center', gap: Spacing.md, marginTop: Spacing.lg },
    ctaHint: {
        fontSize: Typography.fontSizeSm,
        color: Colors.textMuted,
    },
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
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.sm,
        marginBottom: Spacing.md,
        paddingBottom: Spacing.md,
        borderBottomWidth: 1,
        borderBottomColor: Colors.border,
    },
    emoji: { fontSize: 22 },
    title: {
        fontSize: Typography.fontSizeLg,
        fontWeight: Typography.fontWeightBold,
        color: Colors.textPrimary,
    },
});

const vocabStyles = StyleSheet.create({
    card: {
        backgroundColor: Colors.bgCard,
        borderRadius: BorderRadius.md,
        padding: Spacing.md,
        marginBottom: Spacing.sm,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    wordRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, marginBottom: 4 },
    word: {
        fontSize: Typography.fontSizeLg,
        fontWeight: Typography.fontWeightBold,
        color: Colors.primary,
    },
    definition: {
        fontSize: Typography.fontSizeSm,
        color: Colors.textSecondary,
        marginBottom: 4,
        lineHeight: 18,
    },
    example: {
        fontSize: Typography.fontSizeSm,
        color: Colors.textMuted,
        fontStyle: 'italic',
        lineHeight: 18,
    },
});

const structStyles = StyleSheet.create({
    card: {
        borderLeftWidth: 3,
        borderLeftColor: Colors.primary,
        paddingLeft: Spacing.md,
        marginBottom: Spacing.md,
    },
    pattern: {
        fontSize: Typography.fontSizeMd,
        fontWeight: Typography.fontWeightSemibold,
        color: Colors.textPrimary,
        marginBottom: 4,
    },
    example: {
        fontSize: Typography.fontSizeSm,
        color: Colors.textSecondary,
        fontStyle: 'italic',
    },
});
