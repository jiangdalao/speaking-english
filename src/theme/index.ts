export const Colors = {
    // Backgrounds
    bg: '#FFFFFF',
    bgCard: '#FFFFFF',
    bgDark: '#000000',
    bgCardDark: '#1A1A1A',

    // Primary accent – Black and White
    primary: '#000000',
    primaryLight: '#666666',
    primaryDark: '#000000',
    primaryMuted: '#F5F5F5',

    // Recording accent – Black (minimalist)
    recording: '#000000',
    recordingLight: '#666666',
    recordingMuted: '#F5F5F5',

    // Success/Warn - Minimalist Grey/Black
    success: '#000000',
    successMuted: '#F5F5F5',
    warn: '#000000',
    warnMuted: '#F5F5F5',

    // Neutral text
    textPrimary: '#000000',
    textSecondary: '#666666',
    textMuted: '#999999',
    textInverse: '#FFFFFF',

    // Borders
    border: '#E5E5E5',
    borderStrong: '#CCCCCC',

    // Highlights
    highlight: '#F5F5F5',
};

export const Spacing = {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
};

export const BorderRadius = {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    full: 9999,
};

export const Typography = {
    fontSizeXs: 11,
    fontSizeSm: 13,
    fontSizeMd: 15,
    fontSizeLg: 17,
    fontSizeXl: 20,
    fontSizeXxl: 26,
    fontSizeHero: 34,

    fontWeightRegular: '400' as const,
    fontWeightMedium: '500' as const,
    fontWeightSemibold: '600' as const,
    fontWeightBold: '700' as const,

    lineHeightRelaxed: 1.6,
};

export const Shadows = {
    sm: {
        shadowColor: 'transparent',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0,
        shadowRadius: 0,
        elevation: 0,
    },
    md: {
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    lg: {
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 16,
        elevation: 4,
    },
};
