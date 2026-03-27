import React from 'react';
import {
    TouchableOpacity,
    Text,
    StyleSheet,
    ViewStyle,
    TextStyle,
    ActivityIndicator,
} from 'react-native';
import { Colors, BorderRadius, Typography, Spacing } from '../theme';

type Variant = 'primary' | 'secondary' | 'danger' | 'ghost';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps {
    label: string;
    onPress: () => void;
    variant?: Variant;
    size?: Size;
    loading?: boolean;
    disabled?: boolean;
    style?: ViewStyle;
}

export function Button({
    label,
    onPress,
    variant = 'primary',
    size = 'md',
    loading = false,
    disabled = false,
    style,
}: ButtonProps) {
    const containerStyle = [
        styles.base,
        styles[`variant_${variant}`],
        styles[`size_${size}`],
        (disabled || loading) && styles.disabled,
        style,
    ];

    return (
        <TouchableOpacity
            style={containerStyle}
            onPress={onPress}
            disabled={disabled || loading}
            activeOpacity={0.82}
        >
            {loading ? (
                <ActivityIndicator
                    color={variant === 'primary' || variant === 'danger' ? '#fff' : Colors.primary}
                    size="small"
                />
            ) : (
                <Text style={[styles.label, styles[`label_${variant}`], styles[`labelSize_${size}`]]}>
                    {label}
                </Text>
            )}
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    base: {
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: BorderRadius.full,
        flexDirection: 'row',
    },
    // Variants
    variant_primary: {
        backgroundColor: Colors.primary,
    },
    variant_secondary: {
        backgroundColor: Colors.primaryMuted,
        borderWidth: 1.5,
        borderColor: Colors.primaryLight,
    },
    variant_danger: {
        backgroundColor: Colors.recording,
    },
    variant_ghost: {
        backgroundColor: 'transparent',
        borderWidth: 1.5,
        borderColor: Colors.border,
    },
    // Sizes
    size_sm: {
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.sm,
    },
    size_md: {
        paddingHorizontal: Spacing.xl,
        paddingVertical: 14,
    },
    size_lg: {
        paddingHorizontal: Spacing.xl,
        paddingVertical: 18,
    },
    // States
    disabled: {
        opacity: 0.5,
    },
    // Labels
    label: {
        fontWeight: Typography.fontWeightSemibold,
        letterSpacing: 0.2,
    },
    label_primary: { color: Colors.textInverse },
    label_secondary: { color: Colors.primary },
    label_danger: { color: Colors.textInverse },
    label_ghost: { color: Colors.textSecondary },
    labelSize_sm: { fontSize: Typography.fontSizeSm },
    labelSize_md: { fontSize: Typography.fontSizeMd },
    labelSize_lg: { fontSize: Typography.fontSizeLg },
});
