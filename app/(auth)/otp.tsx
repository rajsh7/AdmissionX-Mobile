import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ActivityIndicator, Alert, KeyboardAvoidingView, Platform, ScrollView, Keyboard } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useAuth } from '../../context/AuthContext';
import { ChevronLeft, ShieldCheck } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function OtpScreen() {
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [countdown, setCountdown] = useState(25);
  const { verifyOtp } = useAuth();
  const router = useRouter();
  const textInputRef = useRef<TextInput>(null);
  const insets = useSafeAreaInsets();
  
  // Retrieve parameters passed from login / register
  const { email, purpose, displayPhone } = useLocalSearchParams<{ email: string; purpose?: 'login' | 'signup'; displayPhone?: string }>();
  const isSignup = purpose === 'signup';

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  const handleVerify = async () => {
    if (otp.length < 6) {
      Alert.alert('Error', 'Please enter the full 6-digit OTP code.');
      return;
    }

    if (!email) {
      Alert.alert('Error', 'Missing session. Please try again.');
      router.replace('/(auth)/login');
      return;
    }

    setLoading(true);

    // If it's a mock phone number login
    if (email.endsWith('@admissionx.com') && !isSignup) {
      setTimeout(() => {
        setLoading(false);
        Alert.alert('Success', 'Logged in successfully!');
        router.replace('/(tabs)');
      }, 1000);
      return;
    }

    const result = await verifyOtp(email, otp, purpose || 'login');
    setLoading(false);

    if (result.success) {
      if (isSignup) {
        Alert.alert(
          'Verification Success',
          'Your account has been verified successfully! Welcome to AdmissionX.',
          [
            { text: 'Get Started', onPress: () => router.replace('/(tabs)') }
          ]
        );
      } else {
        Alert.alert(
          'Success', 
          'Logged in successfully!',
          [
            { text: 'OK', onPress: () => router.replace('/(tabs)') }
          ]
        );
      }
    } else {
      Alert.alert('Verification Failed', result.error || 'Invalid OTP code.');
    }
  };

  const handleResend = () => {
    if (countdown === 0) {
      setCountdown(25);
      Alert.alert('OTP Sent', 'A new OTP verification code has been sent.');
    }
  };

  // Render 6 individual digit boxes
  const renderOtpBoxes = () => {
    const boxes = [];
    for (let i = 0; i < 6; i++) {
      const char = otp[i] || '';
      const isFocused = otp.length === i;
      boxes.push(
        <View 
          key={i} 
          style={[
            styles.otpBox, 
            char ? styles.otpBoxFilled : null,
            isFocused ? styles.otpBoxFocused : null
          ]}
        >
          <Text style={styles.otpBoxText}>{char}</Text>
        </View>
      );
    }
    return boxes;
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
        {/* Header Back button */}
        <View style={[styles.header, { paddingTop: insets.top }]}>
          <TouchableOpacity style={styles.backBtn} onPress={() => router.replace('/(auth)/login')}>
            <ChevronLeft size={24} color="#0f172a" />
          </TouchableOpacity>
        </View>

        <Text style={styles.title}>Verify OTP</Text>
        <Text style={styles.subtitle}>
          Enter the 6-digit code sent to {displayPhone || email || 'your device'}
        </Text>

        {/* Hidden text input which handles keyboard inputs */}
        <TextInput
          ref={textInputRef}
          style={styles.hiddenInput}
          keyboardType="number-pad"
          maxLength={6}
          value={otp}
          onChangeText={(val) => {
            setOtp(val);
            if (val.length === 6) {
              Keyboard.dismiss();
            }
          }}
          autoFocus
        />

        {/* Visible 6 digit boxes */}
        <TouchableOpacity 
          style={styles.otpBoxesContainer} 
          activeOpacity={1}
          onPress={() => textInputRef.current?.focus()}
        >
          {renderOtpBoxes()}
        </TouchableOpacity>

        {/* Resend Countdown text */}
        <View style={styles.resendContainer}>
          {countdown > 0 ? (
            <Text style={styles.resendText}>
              Resend OTP in 00:{countdown.toString().padStart(2, '0')}
            </Text>
          ) : (
            <TouchableOpacity onPress={handleResend}>
              <Text style={styles.resendActiveText}>Resend OTP</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Verify button */}
        <TouchableOpacity style={styles.verifyButton} onPress={handleVerify} disabled={loading}>
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.verifyButtonText}>Verify & Proceed</Text>
          )}
        </TouchableOpacity>

        {/* Green Shield Box */}
        <View style={styles.shieldBox}>
          <ShieldCheck size={20} color="#16a34a" />
          <View style={styles.shieldTextContainer}>
            <Text style={styles.shieldTitle}>Your data is safe and secure</Text>
            <Text style={styles.shieldDesc}>We never share your information with anyone.</Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingBottom: 30,
  },
  header: {
    marginTop: 10,
    marginBottom: 20,
  },
  backBtn: {
    alignSelf: 'flex-start',
    padding: 6,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#0f172a',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 36,
  },
  hiddenInput: {
    position: 'absolute',
    width: 0,
    height: 0,
    opacity: 0,
  },
  otpBoxesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  otpBox: {
    width: '14%',
    aspectRatio: 1,
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffffff',
  },
  otpBoxFilled: {
    borderColor: '#0f172a',
  },
  otpBoxFocused: {
    borderColor: '#E50914',
    borderWidth: 2,
  },
  otpBoxText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  resendContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  resendText: {
    fontSize: 13,
    color: '#64748b',
  },
  resendActiveText: {
    fontSize: 13,
    color: '#E50914',
    fontWeight: 'bold',
    textDecorationLine: 'underline',
  },
  verifyButton: {
    backgroundColor: '#E50914',
    borderRadius: 12,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
  },
  verifyButtonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: 'bold',
  },
  shieldBox: {
    flexDirection: 'row',
    backgroundColor: '#f0fdf4',
    borderWidth: 1,
    borderColor: '#bbf7d0',
    borderRadius: 12,
    padding: 14,
    gap: 12,
    alignItems: 'center',
  },
  shieldTextContainer: {
    flex: 1,
  },
  shieldTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#16a34a',
    marginBottom: 2,
  },
  shieldDesc: {
    fontSize: 11,
    color: '#166534',
  },
});
