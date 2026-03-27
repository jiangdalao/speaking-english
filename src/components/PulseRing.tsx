import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet } from 'react-native';
import { Colors } from '../theme';

interface PulseRingProps {
    isActive: boolean;
    size?: number;
    color?: string;
}

export function PulseRing({
    isActive,
    size = 88,
    color = Colors.recording,
}: PulseRingProps) {
    const ring1 = useRef(new Animated.Value(1)).current;
    const ring2 = useRef(new Animated.Value(1)).current;
    const opacity1 = useRef(new Animated.Value(0.6)).current;
    const opacity2 = useRef(new Animated.Value(0.4)).current;

    useEffect(() => {
        if (!isActive) {
            ring1.setValue(1);
            ring2.setValue(1);
            opacity1.setValue(0.6);
            opacity2.setValue(0.4);
            return;
        }

        const pulse1 = Animated.loop(
            Animated.parallel([
                Animated.sequence([
                    Animated.timing(ring1, { toValue: 1.5, duration: 900, useNativeDriver: true }),
                    Animated.timing(ring1, { toValue: 1, duration: 900, useNativeDriver: true }),
                ]),
                Animated.sequence([
                    Animated.timing(opacity1, { toValue: 0, duration: 900, useNativeDriver: true }),
                    Animated.timing(opacity1, { toValue: 0.6, duration: 900, useNativeDriver: true }),
                ]),
            ]),
        );

        const pulse2 = Animated.loop(
            Animated.parallel([
                Animated.sequence([
                    Animated.delay(300),
                    Animated.timing(ring2, { toValue: 1.9, duration: 900, useNativeDriver: true }),
                    Animated.timing(ring2, { toValue: 1, duration: 900, useNativeDriver: true }),
                ]),
                Animated.sequence([
                    Animated.delay(300),
                    Animated.timing(opacity2, { toValue: 0, duration: 900, useNativeDriver: true }),
                    Animated.timing(opacity2, { toValue: 0.4, duration: 900, useNativeDriver: true }),
                ]),
            ]),
        );

        pulse1.start();
        pulse2.start();

        return () => {
            pulse1.stop();
            pulse2.stop();
        };
    }, [isActive]);

    return (
        <View style={[styles.container, { width: size * 2.2, height: size * 2.2 }]}>
            <Animated.View
                style={[
                    styles.ring,
                    {
                        width: size,
                        height: size,
                        borderRadius: size / 2,
                        borderColor: color,
                        transform: [{ scale: ring2 }],
                        opacity: opacity2,
                    },
                ]}
            />
            <Animated.View
                style={[
                    styles.ring,
                    {
                        width: size,
                        height: size,
                        borderRadius: size / 2,
                        borderColor: color,
                        transform: [{ scale: ring1 }],
                        opacity: opacity1,
                    },
                ]}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        alignItems: 'center',
        justifyContent: 'center',
    },
    ring: {
        position: 'absolute',
        borderWidth: 2,
    },
});
