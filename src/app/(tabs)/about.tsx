import * as Linking from 'expo-linking';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Pressable, ScrollView, Share, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Radii, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

const APP_LINK = 'https://play.google.com/store/apps/details?id=com.mustafa';
const RATE_LINK = `${APP_LINK}&showAllReviews=true`;

export default function AboutScreen() {
  const theme = useTheme();

  const shareApp = async () => {
    await Share.share({ message: `Explore The Power of Al-Mustafa with Ikhteyarate Mustafa. ${APP_LINK}` });
  };

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.background }]} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <ThemedText type="small" themeColor="textSecondary">IKHTEYARATE MUSTAFA</ThemedText>
        <ThemedText style={styles.title}>About</ThemedText>

        <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <ThemedText style={[styles.ornament, { color: theme.primary }]}>۞</ThemedText>
          <ThemedText style={styles.bookTitle}>The Power of Al-Mustafa</ThemedText>
          <ThemedText themeColor="textSecondary">A thoughtful reading experience by Imran Raza Attari.</ThemedText>
          <ThemedText themeColor="textSecondary">Explore the book in multiple language editions, browse its sections, and continue reading at your own pace.</ThemedText>
        </View>

        <Pressable accessibilityRole="button" onPress={() => void Linking.openURL(RATE_LINK)} style={({ pressed }) => [styles.action, { backgroundColor: theme.primary }, pressed && styles.pressed]}>
          <ThemedText style={[styles.actionTitle, { color: theme.onPrimary }]}>☆  Rate us</ThemedText>
          <ThemedText style={[styles.actionDescription, { color: theme.onPrimary }]}>Your feedback helps us improve.</ThemedText>
        </Pressable>
        <Pressable accessibilityRole="button" onPress={() => void shareApp()} style={({ pressed }) => [styles.action, { backgroundColor: theme.surface, borderColor: theme.border }, pressed && styles.pressed]}>
          <ThemedText style={styles.actionTitle}>↗  Share the app</ThemedText>
          <ThemedText type="small" themeColor="textSecondary">Recommend Ikhteyarate Mustafa to others.</ThemedText>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  content: { width: '100%', maxWidth: 760, alignSelf: 'center', padding: Spacing.four, paddingBottom: Spacing.seven, gap: Spacing.three },
  title: { fontSize: 30, lineHeight: 38, fontWeight: '700' },
  card: { padding: Spacing.four, borderWidth: 1, borderRadius: Radii.large, gap: Spacing.three },
  ornament: { fontSize: 42 },
  bookTitle: { fontSize: 22, lineHeight: 30, fontWeight: '700' },
  action: { minHeight: 76, padding: Spacing.three, justifyContent: 'center', gap: Spacing.one, borderWidth: 1, borderRadius: Radii.medium },
  actionTitle: { fontSize: 16, fontWeight: '700' },
  actionDescription: { fontSize: 13 },
  pressed: { opacity: 0.75 },
});
