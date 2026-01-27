// utils/aiInsightHelper.ts
import AsyncStorage from '@react-native-async-storage/async-storage';

const AI_INSIGHT_KEY = 'AI_INSIGHT_LAST_TRIGGER';

export const shouldTriggerDailyInsight = async () => {
  const lastTrigger = await AsyncStorage.getItem(AI_INSIGHT_KEY);
  const today = new Date().toDateString();

  if (lastTrigger === today) {
    return false;
  }

  await AsyncStorage.setItem(AI_INSIGHT_KEY, today);
  return true;
};
