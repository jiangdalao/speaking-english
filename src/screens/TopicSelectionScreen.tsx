import React, { useState, useRef } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    Animated,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import { useAppStore } from '../store/useAppStore';
import { Button } from '../components/Button';
import { Colors, Spacing, BorderRadius, Typography, Shadows } from '../theme';

const TOPIC_SUGGESTIONS = [
    'My childhood memory',
    'A place I want to visit',
    'My daily routine',
    'A person who inspired me',
    'Technology in daily life',
    'My favorite hobby',
    'A challenge I overcame',
    'The ideal job',
];

function getRandomTopic(): string {
    return TOPIC_SUGGESTIONS[Math.floor(Math.random() * TOPIC_SUGGESTIONS.length)];
}

export function TopicSelectionScreen() {
    const [customTopic, setCustomTopic] = useState('');
    const { fetchPreparationMaterial, isLoading } = useAppStore();
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const slideAnim = useRef(new Animated.Value(30)).current;

    React.useEffect(() => {
        Animated.parallel([
            Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
            Animated.timing(slideAnim, { toValue: 0, duration: 600, useNativeDriver: true }),
        ]).start();
    }, []);

    const handleRandomTopic = () => {
        const topic = getRandomTopic();
        fetchPreparationMaterial(topic);
    };

    const handleCustomTopic = () => {
        if (!customTopic.trim()) return;
        fetchPreparationMaterial(customTopic.trim());
    };

    return (
        <KeyboardAvoidingView
            style={styles.flex}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            <ScrollView
                style={styles.scroll}
                contentContainerStyle={styles.container}
                keyboardShouldPersistTaps="handled"
            >
                <Animated.View
                    style={[
                        styles.content,
                        { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
                    ]}
                >
                    {/* Hero */}
                    <View style={styles.hero}>
                        <Text style={styles.heroTitle}>Just Say It!</Text>
                        <Text style={styles.heroSubtitle}>
                            Your minimalist English speaking practice coach.
                        </Text>

                        {/* Tutorial Section */}
                        <View style={styles.tutorialBox}>
                            <Text style={styles.tutorialTitle}>How it works:</Text>
                            <Text style={styles.tutorialStep}>1. Pick a topic or generate a random one.</Text>
                            <Text style={styles.tutorialStep}>2. Review vocabulary & structures.</Text>
                            <Text style={styles.tutorialStep}>3. Record your 1-2 minute monologue.</Text>
                            <Text style={styles.tutorialStep}>4. Get AI feedback and try again to improve.</Text>
                        </View>
                    </View>

                    {/* Random topic card */}
                    <View style={[styles.card, styles.bordered]}>
                        <Text style={styles.cardLabel}>Quick Start</Text>
                        <Text style={styles.cardTitle}>Generate a Random Topic</Text>
                        <Text style={styles.cardDesc}>
                            We'll pick a topic and prep everything you need instantly.
                        </Text>
                        <Button
                            label="🎲  Random Topic"
                            onPress={handleRandomTopic}
                            loading={isLoading}
                            size="md"
                            style={styles.fullWidth}
                        />
                    </View>

                    {/* Divider */}
                    <View style={styles.divider}>
                        <View style={styles.dividerLine} />
                        <Text style={styles.dividerText}>or</Text>
                        <View style={styles.dividerLine} />
                    </View>

                    {/* Custom topic card */}
                    <View style={[styles.card, styles.bordered]}>
                        <Text style={styles.cardLabel}>Custom Topic</Text>
                        <Text style={styles.cardTitle}>Choose Your Own</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="e.g. My experience learning English…"
                            placeholderTextColor={Colors.textMuted}
                            value={customTopic}
                            onChangeText={setCustomTopic}
                            multiline
                            numberOfLines={2}
                            returnKeyType="done"
                            blurOnSubmit
                        />
                        <Button
                            label="→  Start with This Topic"
                            onPress={handleCustomTopic}
                            variant="secondary"
                            loading={isLoading}
                            disabled={!customTopic.trim()}
                            size="md"
                            style={styles.fullWidth}
                        />
                    </View>

                    {/* Suggestion chips */}
                    <Text style={styles.suggestionsLabel}>Popular topics</Text>
                    <View style={styles.chips}>
                        {TOPIC_SUGGESTIONS.map((topic) => (
                            <TouchableOpacity
                                key={topic}
                                style={styles.chip}
                                onPress={() => setCustomTopic(topic)}
                                activeOpacity={0.7}
                            >
                                <Text style={styles.chipText}>{topic}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </Animated.View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    flex: { flex: 1, backgroundColor: Colors.bg },
    scroll: { flex: 1 },
    container: { paddingHorizontal: Spacing.lg, paddingTop: Spacing.xxl, paddingBottom: Spacing.xxl },
    content: { flex: 1 },

    // Hero
    hero: { alignItems: 'flex-start', marginBottom: Spacing.xl }, // Left aligned for minimalist look
    heroTitle: {
        fontSize: Typography.fontSizeHero,
        fontWeight: Typography.fontWeightBold,
        textTransform: 'lowercase',
        color: Colors.textPrimary,
        letterSpacing: -1,
        marginBottom: Spacing.xs,
    },
    heroSubtitle: {
        fontSize: Typography.fontSizeMd,
        color: Colors.textSecondary,
        lineHeight: 24,
        marginBottom: Spacing.lg,
    },
    tutorialBox: {
        backgroundColor: Colors.bgCard,
        padding: Spacing.lg,
        borderWidth: 1,
        borderColor: Colors.border,
        borderRadius: BorderRadius.lg,
        width: '100%',
    },
    tutorialTitle: {
        fontSize: Typography.fontSizeSm,
        fontWeight: Typography.fontWeightBold,
        color: Colors.textPrimary,
        textTransform: 'uppercase',
        letterSpacing: 1,
        marginBottom: Spacing.sm,
    },
    tutorialStep: {
        fontSize: Typography.fontSizeSm,
        color: Colors.textSecondary,
        marginBottom: Spacing.xs,
        lineHeight: 20,
    },

    // Cards
    card: {
        backgroundColor: Colors.bgCard,
        borderRadius: BorderRadius.lg,
        padding: Spacing.lg,
        marginBottom: Spacing.lg,
    },
    bordered: {
        borderWidth: 1,
        borderColor: Colors.border,
    },
    cardLabel: {
        fontSize: Typography.fontSizeXs,
        fontWeight: Typography.fontWeightSemibold,
        color: Colors.primaryLight,
        letterSpacing: 1.2,
        textTransform: 'uppercase',
        marginBottom: Spacing.xs,
    },
    cardTitle: {
        fontSize: Typography.fontSizeLg,
        fontWeight: Typography.fontWeightBold,
        color: Colors.textPrimary,
        marginBottom: Spacing.sm,
    },
    cardDesc: {
        fontSize: Typography.fontSizeSm,
        color: Colors.textSecondary,
        lineHeight: 20,
        marginBottom: Spacing.md,
    },
    fullWidth: { width: '100%' },

    // Input
    input: {
        backgroundColor: Colors.bgCard,
        borderRadius: BorderRadius.md,
        padding: Spacing.md,
        fontSize: Typography.fontSizeMd,
        color: Colors.textPrimary,
        minHeight: 64,
        textAlignVertical: 'top',
        marginBottom: Spacing.md,
        borderWidth: 1,
        borderColor: Colors.border,
        lineHeight: 22,
    },

    // Divider
    divider: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: Spacing.sm,
        marginBottom: Spacing.lg,
    },
    dividerLine: { flex: 1, height: 1, backgroundColor: Colors.border },
    dividerText: {
        fontSize: Typography.fontSizeXs,
        color: Colors.textMuted,
        marginHorizontal: Spacing.md,
        textTransform: 'uppercase',
    },

    // Suggestion chips
    suggestionsLabel: {
        fontSize: Typography.fontSizeXs,
        fontWeight: Typography.fontWeightSemibold,
        color: Colors.textMuted,
        letterSpacing: 0.5,
        marginBottom: Spacing.md,
        textTransform: 'uppercase',
    },
    chips: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.xs },
    chip: {
        backgroundColor: Colors.bgCard,
        borderRadius: BorderRadius.full,
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.xs,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    chipText: {
        fontSize: Typography.fontSizeXs,
        color: Colors.textSecondary,
        fontWeight: Typography.fontWeightMedium,
    },
});
