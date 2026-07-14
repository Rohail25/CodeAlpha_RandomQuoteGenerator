import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import QuoteCard from '../components/QuoteCard';
import PrimaryButton from '../components/PrimaryButton';
import { quotes } from '../data/quotes';
import { colors } from '../theme/colors';
import { getRandomQuote } from '../utils/getRandomQuote';

export default function HomeScreen() {
  const [quote, setQuote] = useState(() => getRandomQuote(quotes));
  const [isAnimating, setIsAnimating] = useState(false);
  const fade = useRef(new Animated.Value(1)).current;
  const translateY = useRef(new Animated.Value(0)).current;
  const { width } = useWindowDimensions();
  const contentWidth = Math.min(width - 40, 560);

  useEffect(() => {
    setQuote(getRandomQuote(quotes));
  }, []);

  const showNewQuote = () => {
    if (isAnimating) return;
    setIsAnimating(true);

    Animated.parallel([
      Animated.timing(fade, {
        toValue: 0,
        duration: 180,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 12,
        duration: 180,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setQuote((current) => getRandomQuote(quotes, current?.id));
      translateY.setValue(-12);

      Animated.parallel([
        Animated.timing(fade, {
          toValue: 1,
          duration: 320,
          useNativeDriver: true,
        }),
        Animated.spring(translateY, {
          toValue: 0,
          friction: 8,
          tension: 55,
          useNativeDriver: true,
        }),
      ]).start(() => setIsAnimating(false));
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.glowOne} />
      <View style={styles.glowTwo} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.container, { width: contentWidth }]}>
          <View style={styles.header}>
            <View style={styles.logoMark}>
              <Text style={styles.logoText}>Q</Text>
            </View>
            <View style={styles.headerTextWrap}>
              <Text style={styles.eyebrow}>DAILY INSPIRATION</Text>
              <Text style={styles.title}>QuoteFlow</Text>
            </View>
            <View style={styles.onlineDot} />
          </View>

          <View style={styles.heroTextWrap}>
            <Text style={styles.heroTitle}>A better thought for your day.</Text>
            <Text style={styles.heroSubtitle}>
              Pause, reset, and discover a fresh perspective.
            </Text>
          </View>

          <Animated.View
            style={{ opacity: fade, transform: [{ translateY }] }}
          >
            <QuoteCard quote={quote} />
          </Animated.View>

          <View style={styles.metaRow}>
            <Text style={styles.metaText}>Curated collection</Text>
            <Text style={styles.metaDot}>•</Text>
            <Text style={styles.metaText}>{quotes.length} quotes</Text>
          </View>

          <PrimaryButton onPress={showNewQuote} disabled={isAnimating} />

          <Text style={styles.footerText}>
            Tap the button whenever you need a new perspective.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  glowOne: {
    position: 'absolute',
    top: -120,
    right: -110,
    width: 310,
    height: 310,
    borderRadius: 155,
    backgroundColor: 'rgba(110,92,246,0.18)',
  },
  glowTwo: {
    position: 'absolute',
    bottom: -150,
    left: -120,
    width: 330,
    height: 330,
    borderRadius: 165,
    backgroundColor: 'rgba(67,217,173,0.08)',
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 28,
  },
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 38,
  },
  logoMark: {
    width: 46,
    height: 46,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primaryStrong,
  },
  logoText: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '900',
  },
  headerTextWrap: {
    flex: 1,
    marginLeft: 13,
  },
  eyebrow: {
    color: colors.textMuted,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.6,
  },
  title: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: -0.4,
  },
  onlineDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.accent,
    shadowColor: colors.accent,
    shadowOpacity: 0.7,
    shadowRadius: 8,
    elevation: 6,
  },
  heroTextWrap: {
    marginBottom: 24,
  },
  heroTitle: {
    color: colors.text,
    fontSize: 32,
    lineHeight: 40,
    fontWeight: '900',
    letterSpacing: -0.8,
  },
  heroSubtitle: {
    marginTop: 9,
    color: colors.textMuted,
    fontSize: 15,
    lineHeight: 22,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 18,
    marginBottom: 18,
  },
  metaText: {
    color: colors.textMuted,
    fontSize: 12,
    fontWeight: '600',
  },
  metaDot: {
    marginHorizontal: 8,
    color: colors.primary,
  },
  footerText: {
    marginTop: 18,
    color: colors.textMuted,
    fontSize: 12,
    lineHeight: 18,
    textAlign: 'center',
  },
});
