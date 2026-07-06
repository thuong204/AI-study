import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, Pressable, TextInput, View } from 'react-native';
import { KeyboardAvoidingView } from 'react-native-keyboard-controller';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Header } from '@/components/common';
import { EmptyState, Text } from '@/components/ui';
import { useTheme } from '@/lib/theme';
import type { ChatMessage } from '@/types';

import { MessageBubble } from '../components/MessageBubble';
import { useChat } from '../hooks/useChat';

export function AiChatScreen() {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const { messages, isSending, send } = useChat();
  const [text, setText] = useState('');

  const handleSend = () => {
    void send(text);
    setText('');
  };

  const renderItem = ({ item }: { item: ChatMessage }) => (
    <MessageBubble message={item} />
  );

  return (
    <View className="flex-1 bg-background" style={{ paddingTop: insets.top }}>
      <View className="px-5">
        <Header title={t('chat.title')} showBack />
      </View>

      <KeyboardAvoidingView
        behavior="padding"
        keyboardVerticalOffset={insets.top + 60}
        style={{ flex: 1 }}
      >
        {messages.length === 0 ? (
          <View className="flex-1 justify-center">
            <EmptyState
              icon="chatbubbles-outline"
              title={t('chat.emptyTitle')}
              description={t('chat.emptyBody')}
            />
          </View>
        ) : (
          <FlatList
            data={messages}
            keyExtractor={(m) => m.id}
            renderItem={renderItem}
            contentContainerStyle={{ padding: 20 }}
            showsVerticalScrollIndicator={false}
          />
        )}

        {isSending && (
          <Text color="muted" variant="caption" className="px-5 pb-1">
            AI is typing…
          </Text>
        )}

        <View
          className="flex-row items-end gap-2 border-t border-border bg-surface px-4 pt-3"
          style={{ paddingBottom: insets.bottom + 8 }}
        >
          <View className="flex-1 rounded-2xl bg-surface-alt px-4">
            <TextInput
              value={text}
              onChangeText={setText}
              placeholder={t('chat.placeholder')}
              placeholderTextColor={colors.muted}
              multiline
              className="max-h-28 min-h-[44px] py-3 text-base text-foreground"
            />
          </View>
          <Pressable
            onPress={handleSend}
            disabled={!text.trim()}
            className="h-11 w-11 items-center justify-center rounded-full bg-primary disabled:opacity-40"
          >
            <Ionicons name="arrow-up" size={22} color="#fff" />
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}
