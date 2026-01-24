import React from 'react';
import { AuthProvider } from './src/context/AuthContext';
import { CategoryProvider } from './src/store/contexts/CategoryContext';
import { WalletProvider } from './src/store/contexts/WalletProvider';
import AppNavigator from './src/navigation/AppNavigator';
import { SafeAreaProvider } from 'react-native-safe-area-context';

const App = () => {
  return (
  <SafeAreaProvider>
    <AuthProvider>
      <CategoryProvider>
        <WalletProvider>
          <AppNavigator />
        </WalletProvider>
      </CategoryProvider>
    </AuthProvider>
  </SafeAreaProvider>
  );
};

export default App;