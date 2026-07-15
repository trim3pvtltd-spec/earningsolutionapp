import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { TrendingUp, Clock, CheckCircle2, XCircle, Trophy } from 'lucide-react-native';
import { GlassCard } from '../components/GlassCard';
import { GoldButton } from '../components/GoldButton';
import { colors, fonts, gradients } from '../theme/tokens';

const earningsBreakdown = [
  { label: "Today", value: '₹1,250', Icon: TrendingUp },
  { label: 'Pending', value: '₹6,250', Icon: Clock },
  { label: 'Approved', value: '₹42,000', Icon: CheckCircle2 },
  { label: 'Rejected', value: '₹1,800', Icon: XCircle },
];

export default function DashboardScreen() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={{ padding: 16, paddingBottom: 40 }}>
      <Text style={styles.greeting}>Namaste 👋</Text>
      <Text style={styles.name}>Rahul Sharma</Text>

      <LinearGradient colors={gradients.brand} style={styles.walletCard}>
        <Text style={styles.walletLabel}>Wallet Balance</Text>
        <Text style={styles.walletValue}>₹48,250</Text>
        <View style={styles.grid}>
          {earningsBreakdown.map((item) => (
            <View key={item.label} style={styles.gridItem}>
              <item.Icon size={14} color={colors.accent} />
              <Text style={styles.gridLabel}>{item.label}</Text>
              <Text style={styles.gridValue}>{item.value}</Text>
            </View>
          ))}
        </View>
        <GoldButton label="Withdraw" style={{ marginTop: 16 }} />
      </LinearGradient>

      <GlassCard style={{ marginTop: 16 }}>
        <View style={styles.rowBetween}>
          <Trophy size={16} color={colors.accent} />
          <Text style={styles.cardTitle}>Leaderboard</Text>
        </View>
        {['Amit Verma', 'Priya Singh', 'Rohit Kumar'].map((name, i) => (
          <View key={name} style={[styles.rowBetween, { marginTop: 10 }]}>
            <Text style={styles.leaderName}>{i + 1}. {name}</Text>
            <Text style={styles.leaderEarnings}>₹{(82000 - i * 8000).toLocaleString('en-IN')}</Text>
          </View>
        ))}
      </GlassCard>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bgLight },
  greeting: { fontFamily: fonts.regular, fontSize: 12, color: colors.textSecondary },
  name: { fontFamily: fonts.bold, fontSize: 18, color: colors.textPrimary, marginBottom: 16 },
  walletCard: { borderRadius: 20, padding: 20 },
  walletLabel: { fontFamily: fonts.regular, fontSize: 12, color: 'rgba(255,255,255,0.7)' },
  walletValue: { fontFamily: fonts.extraBold, fontSize: 28, color: colors.white, marginTop: 2 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 16 },
  gridItem: { width: '47%', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 14, padding: 10 },
  gridLabel: { fontFamily: fonts.regular, fontSize: 10, color: 'rgba(255,255,255,0.7)', marginTop: 6 },
  gridValue: { fontFamily: fonts.bold, fontSize: 13, color: colors.white },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 6 },
  cardTitle: { fontFamily: fonts.semiBold, fontSize: 14, color: colors.textPrimary },
  leaderName: { fontFamily: fonts.medium, fontSize: 13, color: colors.textPrimary },
  leaderEarnings: { fontFamily: fonts.bold, fontSize: 13, color: colors.success },
});
