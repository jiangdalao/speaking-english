import React from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity } from 'react-native';
import { Colors, Spacing, BorderRadius, Typography, Shadows } from '../theme';

interface ErrorModalProps {
    visible: boolean;
    message: string;
    onDismiss: () => void;
}

export function ErrorModal({ visible, message, onDismiss }: ErrorModalProps) {
    return (
        <Modal transparent animationType="fade" visible={visible} onRequestClose={onDismiss}>
            <View style={styles.backdrop}>
                <View style={[styles.card, Shadows.lg]}>
                    <Text style={styles.emoji}>⚠️</Text>
                    <Text style={styles.title}>Something went wrong</Text>
                    <Text style={styles.message}>{message}</Text>
                    <TouchableOpacity style={styles.button} onPress={onDismiss} activeOpacity={0.8}>
                        <Text style={styles.buttonText}>Dismiss</Text>
                    </TouchableOpacity>
                </View>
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
        maxWidth: 340,
        width: '100%',
        gap: Spacing.md,
    },
    emoji: { fontSize: 36 },
    title: {
        fontSize: Typography.fontSizeLg,
        fontWeight: Typography.fontWeightBold,
        color: Colors.textPrimary,
    },
    message: {
        fontSize: Typography.fontSizeSm,
        color: Colors.textSecondary,
        textAlign: 'center',
        lineHeight: 20,
    },
    button: {
        backgroundColor: Colors.primary,
        borderRadius: BorderRadius.full,
        paddingHorizontal: Spacing.xl,
        paddingVertical: 12,
        marginTop: Spacing.sm,
    },
    buttonText: {
        fontSize: Typography.fontSizeMd,
        fontWeight: Typography.fontWeightSemibold,
        color: Colors.textInverse,
    },
});
