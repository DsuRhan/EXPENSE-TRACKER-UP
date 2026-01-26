import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import ProfileScreen from './ProfileScreen';
import ActivityStackNavigator from '../activity/ActivityStackNavigator';
import EditProfileScreen from './EditProfileScreen';
import NotificationsScreen from './NotificationsScreen';
import SecurityScreen from './SecurityScreen';
import LanguageScreen from './LanguageScreen';
import HelpFAQScreen from './HelpFAQScreen';
import LogoutScreen from './LogoutScreen';
import BudgetListScreen from '../budget/BudgetListScreen';
import BudgetFormScreen from '../budget/BudgetFormScreen';
import BudgetDetailScreen from '../budget/BudgetDetailScreen';

// Define stack param list dengan Budget
export type ProfileStackParamList = {
  ProfileMain: undefined;
  ActivityLog: undefined;
  EditProfile: undefined;
  Notifications: undefined;
  Security: undefined;
  Language: undefined;
  HelpFAQ: undefined;
  Logout: undefined;
  Budget: undefined;
  BudgetForm: { budget?: any };
  BudgetDetail: { budgetId: number };
};

const Stack = createStackNavigator<ProfileStackParamList>();

const ProfileStackNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        cardStyle: { backgroundColor: '#F8F9FA' },
      }}
      initialRouteName='ProfileMain'
    >
      {/* Main Profile Screen */}
      <Stack.Screen 
        name="ProfileMain" 
        component={ProfileScreen} 
      />
      
      {/* Activity Log */}
      <Stack.Screen 
        name="ActivityLog" 
        component={ActivityStackNavigator} 
        options={{
          presentation: 'card'
        }}
      />
      
      {/* Budget Screens */}
      <Stack.Screen 
        name="Budget" 
        component={BudgetListScreen} 
        options={{
          presentation: 'card'
        }}
      />
      
      <Stack.Screen 
        name="BudgetForm" 
        component={BudgetFormScreen} 
        options={{
          presentation: 'modal'
        }}
      />
      
      <Stack.Screen 
        name="BudgetDetail" 
        component={BudgetDetailScreen} 
        options={{
          presentation: 'card'
        }}
      />
      <Stack.Screen 
      name="EditProfile" 
      component={EditProfileScreen} 
      />
      <Stack.Screen 
      name="Notifications" 
      component={NotificationsScreen} 
      />
      <Stack.Screen 
      name="Security" 
      component={SecurityScreen} 
      />
      <Stack.Screen 
      name="Language" 
      component={LanguageScreen} 
      />
      <Stack.Screen 
      name="HelpFAQ" 
      component={HelpFAQScreen} 
      />
      <Stack.Screen 
      name="Logout" 
      component={LogoutScreen} 
      />
    </Stack.Navigator>
  );
};

export default ProfileStackNavigator;