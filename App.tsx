import React from 'react';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { CopilotProvider } from 'react-native-copilot';
import FlashMessage from 'react-native-flash-message';
import { Provider } from 'react-redux';
import { store } from './src/store';
import AppNavigator from './src/navigation/AppNavigator';
import { CopilotTooltip } from './src/components/CopilotTooltip';
import { ThemeProvider, useAppTheme, useColors } from './src/theme';

function AppContent() {
  const insets = useSafeAreaInsets();
  const { themeMode } = useAppTheme();

  return (
    <Provider store={store}>
      <NavigationContainer theme={themeMode === 'dark' ? DarkTheme : DefaultTheme}>
        <AppNavigator />
      </NavigationContainer>
      <FlashMessage
        position="top"
        statusBarHeight={insets.top}
        style={{ paddingVertical: 6 }}
      />
    </Provider>
  );
}

function CopilotWrapper() {
  const c = useColors();

  return (
    <CopilotProvider
      overlay="svg"
      animated
      backdropColor="rgba(0, 0, 0, 0.85)"
      tooltipComponent={CopilotTooltip}
      tooltipStyle={{
        backgroundColor: 'transparent',
        borderWidth: 0,
        shadowColor: 'transparent',
      }}
      arrowColor={c.surfaceElevated}
      stepNumberComponent={() => null}
      verticalOffset={0}
    >
      <AppContent />
    </CopilotProvider>
  );
}

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <ThemeProvider>
          <CopilotWrapper />
        </ThemeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
