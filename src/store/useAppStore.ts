import { create } from 'zustand';
import { AppPhase, AppState, PreparationMaterial, FeedbackData, SummaryData } from '../types';
import {
    generatePreparationMaterial,
    transcribeAudio,
    generateFeedback,
    generateSummary,
} from '../api/api';

interface AppStore extends AppState {
    // Actions
    setTopic: (topic: string) => void;
    fetchPreparationMaterial: (topic: string) => Promise<void>;
    processFirstMonologue: (audioUri: string) => Promise<void>;
    processSecondMonologue: (audioUri: string) => Promise<void>;
    resetApp: () => void;
    clearError: () => void;
}

const initialState: AppState = {
    phase: 'topic_selection',
    topic: '',
    preparationMaterial: null,
    feedbackData: null,
    summaryData: null,
    isLoading: false,
    loadingMessage: '',
    error: null,
};

export const useAppStore = create<AppStore>((set, get) => ({
    ...initialState,

    setTopic: (topic) => set({ topic }),

    fetchPreparationMaterial: async (topic: string) => {
        set({ isLoading: true, loadingMessage: 'Generating preparation material…', error: null });
        try {
            const material = await generatePreparationMaterial(topic);
            set({
                topic,
                preparationMaterial: material,
                phase: 'preparation',
                isLoading: false,
                loadingMessage: '',
            });
        } catch (err: any) {
            set({
                isLoading: false,
                loadingMessage: '',
                error: err?.message || 'Failed to generate material. Check your API key.',
            });
        }
    },

    processFirstMonologue: async (audioUri: string) => {
        const { topic, preparationMaterial } = get();
        if (!preparationMaterial) return;

        set({ isLoading: true, loadingMessage: 'Transcribing your speech…', error: null });
        try {
            const transcript = await transcribeAudio(audioUri);
            set({ loadingMessage: 'AI is analyzing your speech…' });
            const feedback = await generateFeedback(topic, transcript, preparationMaterial);
            set({
                feedbackData: feedback,
                phase: 'feedback',
                isLoading: false,
                loadingMessage: '',
            });
        } catch (err: any) {
            set({
                isLoading: false,
                loadingMessage: '',
                error: err?.message || 'Failed to process recording.',
            });
        }
    },

    processSecondMonologue: async (audioUri: string) => {
        const { topic, feedbackData } = get();
        if (!feedbackData) return;

        set({ isLoading: true, loadingMessage: 'Transcribing your speech…', error: null });
        try {
            const secondTranscript = await transcribeAudio(audioUri);
            set({ loadingMessage: 'Generating your summary…' });
            const summary = await generateSummary(
                topic,
                feedbackData.transcript,
                secondTranscript,
                feedbackData,
            );
            set({
                summaryData: summary,
                phase: 'summary',
                isLoading: false,
                loadingMessage: '',
            });
        } catch (err: any) {
            set({
                isLoading: false,
                loadingMessage: '',
                error: err?.message || 'Failed to process recording.',
            });
        }
    },

    resetApp: () => set({ ...initialState }),

    clearError: () => set({ error: null }),
}));
