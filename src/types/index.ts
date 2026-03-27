// App phases
export type AppPhase =
    | 'topic_selection'
    | 'preparation'
    | 'first_monologue'
    | 'feedback'
    | 'second_monologue'
    | 'summary';

// Preparation material from LLM
export interface PreparationMaterial {
    vocabulary: VocabularyItem[];
    sentenceStructures: SentenceStructure[];
    guidingQuestions: string[];
}

export interface VocabularyItem {
    word: string;
    definition: string;
    example: string;
}

export interface SentenceStructure {
    pattern: string;
    example: string;
}

// Feedback from LLM after first monologue
export interface FeedbackData {
    transcript: string;
    grammarCorrections: GrammarCorrection[];
    vocabularySuggestions: VocabularySuggestion[];
    structuralAdvice: string[];
    overallComment: string;
}

export interface GrammarCorrection {
    original: string;
    corrected: string;
    explanation: string;
}

export interface VocabularySuggestion {
    used: string;
    better: string;
    reason: string;
}

// Summary data after second monologue
export interface Takeaway {
    phrase: string;
    usage: string;
}

export interface SummaryData {
    secondTranscript: string;
    encouragement: string;
    improvements: string[];
    takeaways: Takeaway[];
    sampleMonologue: string;
}

// App state
export interface AppState {
    phase: AppPhase;
    topic: string;
    preparationMaterial: PreparationMaterial | null;
    feedbackData: FeedbackData | null;
    summaryData: SummaryData | null;
    isLoading: boolean;
    loadingMessage: string;
    error: string | null;
}
