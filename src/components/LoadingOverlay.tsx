import React, { useRef, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Animated,
    ActivityIndicator,
    Modal,
} from 'react-native';
import { Colors, Spacing, BorderRadius, Typography, Shadows } from '../theme';

interface LoadingOverlayProps {
    visible: boolean;
    message?: string;
}

export function LoadingOverlay({ visible, message = 'Please wait…' }: LoadingOverlayProps) {
    const fadeAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.timing(fadeAnim, {
            toValue: visible ? 1 : 0,
            duration: 250,
            useNativeDriver: true,
        }).start();
    }, [visible]);

    if (!visible) return null;

    return (
        <Modal transparent animationType="fade" visible={visible}>
            <View style={styles.backdrop}>
                <Animated.View style={[styles.card, Shadows.lg, { opacity: fadeAnim }]}>
                    <ActivityIndicator size="large" color={Colors.primary} />
                    <Text style={styles.message}>{message}</Text>
                    <Text style={styles.sub}>This may take a moment</Text>
                </Animated.View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    backdrop: {
        flex: 1,
        backgroundColor: 'rgba(15, 23, 42, 0.55)',
        alignItems: 'center',
        justifyContent: 'center',
        padding: Spacing.xl,
    },
    card: {
        backgroundColor: Colors.bgCard,
        borderRadius: BorderRadius.xl,
        padding: Spacing.xl,
        alignItems: 'center',
        minWidth: 220,
        gap: Spacing.md,
    },
    message: {
        fontSize: Typography.fontSizeLg,
        fontWeight: Typography.fontWeightSemibold,
        color: Colors.textPrimary,
        textAlign: 'center',
    },
    sub: {
        fontSize: Typography.fontSizeSm,
        color: Colors.textMuted,
    },
});
