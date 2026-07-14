import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';

export default function QuoteCard({ quote }) {
  if (!quote) return null;

  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <View style={styles.categoryPill}>
          <Text style={styles.categoryText}>{quote.category}</Text>
        </View>
        <Text style={styles.quoteMark}>“</Text>
      </View>

      <Text style={styles.quoteText}>{quote.text}</Text>

      <View style={styles.authorRow}>
        <View style={styles.authorLine} />
        <Text style={styles.authorText}>{quote.author}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    minHeight: 360,
    borderRadius: 30,
    padding: 26,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 18 },
    shadowOpacity: 0.35,
    shadowRadius: 26,
    elevation: 14,
    justifyContent: 'space-between',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  categoryPill: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: 'rgba(67,217,173,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(67,217,173,0.26)',
  },
  categoryText: {
    color: colors.accent,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.9,
    textTransform: 'uppercase',
  },
  quoteMark: {
    color: colors.primary,
    fontSize: 64,
    lineHeight: 64,
    fontWeight: '800',
    opacity: 0.9,
  },
  quoteText: {
    marginVertical: 20,
    color: colors.text,
    fontSize: 29,
    lineHeight: 41,
    fontWeight: '700',
    letterSpacing: -0.6,
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  authorLine: {
    width: 34,
    height: 2,
    marginRight: 12,
    borderRadius: 10,
    backgroundColor: colors.primary,
  },
  authorText: {
    flex: 1,
    color: colors.textMuted,
    fontSize: 16,
    fontWeight: '600',
  },
});
