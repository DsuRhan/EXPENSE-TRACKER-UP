import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';
import { RouteProp, useRoute } from '@react-navigation/native';

type AIChatRouteProp = RouteProp<
  { AIChat: { autoInsight?: boolean } },
  'AIChat'
>;

const AIChatScreen = () => {
  const route = useRoute<AIChatRouteProp>();
  const { autoInsight } = route.params || {};

  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState('');

  useEffect(() => {
    if (autoInsight) {
      setMessages([
        {
          id: 'insight',
          role: 'ai',
          text: '📊 Aku sudah menganalisa keuanganmu hari ini. Secara umum kondisimu cukup stabil, tapi ada beberapa pengeluaran yang bisa ditekan.',
        },
      ]);
    }
  }, [autoInsight]);

  const handleSend = () => {
    if (!input.trim()) return;

    setMessages(prev => [
      ...prev,
      { id: Date.now().toString(), role: 'user', text: input },
      {
        id: `${Date.now()}-ai`,
        role: 'ai',
        text: '🤖 (Mock) Oke, aku paham. Nanti aku jawab pakai data keuanganmu ya.',
      },
    ]);

    setInput('');
  };

  const renderItem = ({ item }: any) => (
    <View
      style={[
        styles.messageBubble,
        item.role === 'user' ? styles.userBubble : styles.aiBubble,
      ]}
    >
      <Text style={styles.messageText}>{item.text}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>AI Financial Assistant</Text>
      </View>

      {/* Chat */}
      <FlatList
        data={messages}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.chatContainer}
      />

      {/* Input */}
      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Tanya soal keuanganmu..."
          value={input}
          onChangeText={setInput}
          style={styles.input}
        />
        <TouchableOpacity onPress={handleSend}>
          <Ionicons name="send" size={22} color="#6f42c1" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default AIChatScreen;


const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
  header: {
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  chatContainer: {
    padding: 16,
  },
  messageBubble: {
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
    maxWidth: '85%',
  },
  userBubble: {
    backgroundColor: '#007bff',
    alignSelf: 'flex-end',
  },
  aiBubble: {
    backgroundColor: '#e9ecef',
    alignSelf: 'flex-start',
  },
  messageText: {
    color: '#000',
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 12,
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    backgroundColor: '#f1f3f5',
    borderRadius: 20,
    paddingHorizontal: 14,
    marginRight: 8,
  },
});
