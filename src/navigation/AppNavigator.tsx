import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
} from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { useAuth } from '../context/AuthContext';
import AuthNavigator from './AuthNavigator';
import MainTabNavigator from './MainTabNavigator';
import LoadingSpinner from '../components/common/LoadingScreen';

const SplashComponent = () => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar 
        backgroundColor="#007AFF" 
        barStyle="light-content" 
      />
      
      <View style={styles.content}>
        {/* Icon Wallet */}
        <Ionicons 
          name="wallet" 
          size={80} 
          color="#fff" 
          style={styles.icon}
        />
        
        {/* Text "Smart Expense" */}
        <Text style={styles.title}>Smart Expense</Text>
        
        {/* Text "Tracker" di bawah */}
        <Text style={styles.subtitle}>Tracker</Text>
      </View>
      
      {/* Loading indicator di bawah */}
      <View style={styles.loadingContainer}>
        <View style={styles.loadingDot} />
        <View style={styles.loadingDot} />
        <View style={styles.loadingDot} />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
    marginBottom: 50,
  },
  icon: {
    marginBottom: 20,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#fff',
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 24,
    fontWeight: '300',
    color: '#fff',
    marginTop: -5,
    letterSpacing: 2,
  },
  loadingContainer: {
    flexDirection: 'row',
    position: 'absolute',
    bottom: 60,
  },
  loadingDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#fff',
    marginHorizontal: 5,
    opacity: 0.6,
  },
});

const AppNavigator = () => {
  const [showSplash, setShowSplash] = useState(true);
  const { userToken, loading, signOut } = useAuth();

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 3000);
    
    return () => clearTimeout(timer);
  }, []);

  // Simple logout function  
  const handleLogout = async () => {
    console.log('Logging out...');
    await signOut();
  };

  if (showSplash) {
    return <SplashComponent />;
  }

  if (loading) {
    return <LoadingSpinner />;
  }

  console.log('Current auth state:', userToken ? 'AUTHENTICATED' : 'NOT AUTHENTICATED');

  return (
    <NavigationContainer>
      {userToken ? (
        <MainTabNavigator onLogout={handleLogout} />
      ) : (
        <AuthNavigator onLoginSuccess={() => {}} />
      )}
    </NavigationContainer>
  );
};

export default AppNavigator;