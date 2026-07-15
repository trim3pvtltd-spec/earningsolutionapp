import React, { useState } from 'react';
import {
  View, Text, TextInput, StyleSheet, KeyboardAvoidingView, Platform, Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Phone, ShieldCheck } from 'lucide-react-native';
import { GlassCard } from '../components/GlassCard';
import { GoldButton } from '../components/GoldButton';
import { colors, fonts, gradients } from '../theme/tokens';

/**
 * OTP flow wiring:
 * 1. npm install @react-native-firebase/auth (already in package.json)
 * 2. auth().signInWithPhoneNumber('+91' + mobile) -> confirmation object
 * 3. confirmation.confirm(otp) -> Firebase User + idToken via user.getIdToken()
 * 4. POST idToken to {apiUrl}/auth/verify-otp (see backend/src/auth/auth.controller.ts)
 * 5. Store accessToken/refreshToken in AsyncStorage (or SecureStore for extra safety)
 */
export default function LoginScreen({ navigation }: any) {
  const [step, setStep] = useState<'mobile' | 'otp'>('mobile');
  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);

  const sendOtp = () => {
    if (mobile.length !== 10) return;
    setLoading(true);
    // auth().signInWithPhoneNumber(...)
    setTimeout(() => {
      setLoading(false);
      setStep('otp');
    }, 500);
  };

  const verifyOtp = () => {
    if (otp.length !== 6) return;
    setLoading(true);
    // confirmation.confirm(otp) then POST to backend
    setTimeout(() => {
      setLoading(false);
      navigation.replace('Dashboard');
    }, 500);
  };

  return (
    <LinearGradient colors={gradients.brand} style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.flex}>
        <View style={styles.logoWrap}>
          <LinearGradient colors={gradients.gold} style={styles.logo}>
            <Text style={styles.logoText}>E</Text>
          </LinearGradient>
          <Text style={styles.title}>Earning with Solution</Text>
          <Text style={styles.subtitle}>
            {step === 'mobile' ? 'Login or sign up to continue' : `OTP sent to +91 ${mobile}`}
          </Text>
        </View>

        <GlassCard intense style={styles.card}>
          {step === 'mobile' ? (
            <>
              <View style={styles.inputRow}>
                <Phone size={16} color={colors.textSecondary} />
                <Text style={styles.prefix}>+91</Text>
                <TextInput
                  keyboardType="number-pad"
                  maxLength={10}
                  placeholder="10-digit mobile number"
                  placeholderTextColor={colors.textSecondary}
                  value={mobile}
                  onChangeText={(t) => setMobile(t.replace(/\D/g, ''))}
                  style={styles.input}
                />
              </View>
              <GoldButton label="Send OTP" onPress={sendOtp} loading={loading} disabled={mobile.length !== 10} style={{ marginTop: 16 }} />
            </>
          ) : (
            <>
              <TextInput
                keyboardType="number-pad"
                maxLength={6}
                placeholder="Enter 6-digit OTP"
                placeholderTextColor={colors.textSecondary}
                value={otp}
                onChangeText={(t) => setOtp(t.replace(/\D/g, ''))}
                style={[styles.input, styles.otpInput]}
              />
              <GoldButton label="Verify & Continue" onPress={verifyOtp} loading={loading} disabled={otp.length !== 6} style={{ marginTop: 16 }} />
            </>
          )}

          <View style={styles.secureRow}>
            <ShieldCheck size={13} color={colors.success} />
            <Text style={styles.secureText}>Secured with bank-grade encryption</Text>
          </View>
        </GlassCard>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  flex: { flex: 1, justifyContent: 'center', paddingHorizontal: 24 },
  logoWrap: { alignItems: 'center', marginBottom: 28 },
  logo: { width: 52, height: 52, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  logoText: { fontFamily: fonts.bold, fontSize: 22, color: colors.primary },
  title: { fontFamily: fonts.bold, fontSize: 18, color: colors.white, marginTop: 12 },
  subtitle: { fontFamily: fonts.regular, fontSize: 13, color: 'rgba(255,255,255,0.7)', marginTop: 4 },
  card: { width: '100%' },
  inputRow: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    borderWidth: 1, borderColor: 'rgba(0,0,0,0.1)', borderRadius: 16,
    paddingHorizontal: 14, paddingVertical: 12, backgroundColor: colors.white,
  },
  prefix: { fontFamily: fonts.medium, fontSize: 14, color: colors.textSecondary },
  input: { flex: 1, fontFamily: fonts.regular, fontSize: 14, color: colors.textPrimary },
  otpInput: {
    borderWidth: 1, borderColor: 'rgba(0,0,0,0.1)', borderRadius: 16,
    paddingHorizontal: 14, paddingVertical: 12, backgroundColor: colors.white,
    textAlign: 'center', letterSpacing: 8, fontSize: 18,
  },
  secureRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 20 },
  secureText: { fontFamily: fonts.regular, fontSize: 11, color: colors.textSecondary },
});
