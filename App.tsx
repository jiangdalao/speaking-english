import React from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { useAppStore } from './src/store/useAppStore';
import { ProgressHeader } from './src/components/ProgressHeader';
import { LoadingOverlay } from './src/components/LoadingOverlay';
import { ErrorModal } from './src/components/ErrorModal';
import { TopicSelectionScreen } from './src/screens/TopicSelectionScreen';
import { PreparationScreen } from './src/screens/PreparationScreen';
import { MonologueScreen } from './src/screens/MonologueScreen';
import { FeedbackScreen } from './src/screens/FeedbackScreen';
import { SummaryScreen } from './src/screens/SummaryScreen';
import { Colors } from './src/theme';

export default function App() {
  const { phase, isLoading, loadingMessage, error, clearError } = useAppStore();

  const renderScreen = () => {
    switch (phase) {
      case 'topic_selection':
        return <TopicSelectionScreen />;
      case 'preparation':
        return <PreparationScreen />;
      case 'first_monologue':
        return <MonologueScreen attempt={1} />;
      case 'feedback':
        return <FeedbackScreen />;
      case 'second_monologue':
        return <MonologueScreen attempt={2} />;
      case 'summary':
        return <SummaryScreen />;
      default:
        return <TopicSelectionScreen />;
    }
  };

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.bgCard} />
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        {/* Progress header (hidden on topic selection) */}
        {phase !== 'topic_selection' && (
          <ProgressHeader currentPhase={phase} />
        )}

        {/* Main screen */}
        <View style={styles.content}>
          {renderScreen()}
        </View>

        {/* Overlays */}
        <LoadingOverlay visible={isLoading} message={loadingMessage} />
        <ErrorModal
          visible={!!error}
          message={error || ''}
          onDismiss={clearError}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.bgCard,
  },
  content: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
});
