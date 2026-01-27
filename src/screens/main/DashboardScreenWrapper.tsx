import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';
import { useNavigation, useRoute } from '@react-navigation/native';
import Ionicons from '@react-native-vector-icons/ionicons';

import { shouldTriggerDailyInsight } from '../../utils/aiInsightHelper';
import DashboardScreen from './DashboardScreen';
import TransactionListScreen from '../transaction/TransactionListScreen';
import TransactionDetailScreen from '../transaction/TransactionDetailScreen';
import { DashboardStackParamList } from './DashboardScreen';

const Stack = createStackNavigator<DashboardStackParamList>();

const DashboardScreenWrapper = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();

const handleAiPress = async () => {
  const shouldTrigger = await shouldTriggerDailyInsight();

  navigation.navigate('AIChat', {
    autoInsight: shouldTrigger,
  });
};

  return (
    <View style={styles.container}>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          cardStyle: { backgroundColor: '#f8f9fa' },
        }}
      >
        <Stack.Screen name="Dashboard" component={DashboardScreen} />
        <Stack.Screen name="TransactionList" component={TransactionListScreen} />
        <Stack.Screen name="TransactionDetail" component={TransactionDetailScreen} />
      </Stack.Navigator>

      {/* Floating AI Button — hanya di Dashboard */}
      {route.name === 'Home' && (
        <TouchableOpacity
          style={styles.floatingAiButton}
            onPress={handleAiPress}
          activeOpacity={0.85}
        >
          <Ionicons name="sparkles-outline" size={22} color="#fff" />
        </TouchableOpacity>
      )}
    </View>
  );
};

export default DashboardScreenWrapper;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  floatingAiButton: {
    position: 'absolute',
    top: 50,
    right: 20,
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#6f42c1',
    justifyContent: 'center',
    alignItems: 'center',

    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 6,
  },
});
