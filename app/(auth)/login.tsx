import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ActivityIndicator, Alert, KeyboardAvoidingView, Platform, ScrollView, Modal } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '../../context/AuthContext';
import { ChevronLeft, ChevronDown } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function LoginScreen() {
  const [useEmail, setUseEmail] = useState(true);
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, loginWithGoogle } = useAuth();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const [isGoogleModalOpen, setIsGoogleModalOpen] = useState(false);
  const [googleName, setGoogleName] = useState('');
  const [googleEmail, setGoogleEmail] = useState('');

  const handleGoogleLogin = async () => {
    setLoading(true);
    try {
      const res = await loginWithGoogle('', '');
      if (res.success) {
        Alert.alert('Success', 'Logged in successfully!');
        router.replace('/(tabs)');
      } else {
        Alert.alert('Error', res.error || 'Google login failed');
      }
    } catch (err: any) {
      Alert.alert('Error', err.message || 'Google login failed');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleModalSubmit = async () => {
    if (!googleName.trim() || !googleEmail.trim()) {
      Alert.alert('Error', 'Please enter both your name and Google email.');
      return;
    }
    if (!googleEmail.includes('@') || !googleEmail.includes('.')) {
      Alert.alert('Error', 'Please enter a valid email address.');
      return;
    }
    
    setIsGoogleModalOpen(false);
    setLoading(true);
    try {
      const res = await loginWithGoogle(googleName, googleEmail);
      if (res.success) {
        Alert.alert('Success', `Signed in as ${googleName} successfully!`);
        router.replace('/(tabs)');
      } else {
        Alert.alert('Error', res.error || 'Google sign-in failed');
      }
    } catch (err) {
      Alert.alert('Error', 'Google sign-in failed');
    } finally {
      setLoading(false);
    }
  };

  const renderGoogleModal = () => {
    return (
      <Modal
        animationType="fade"
        transparent={true}
        visible={isGoogleModalOpen}
        onRequestClose={() => setIsGoogleModalOpen(false)}
      >
        <View style={styles.modalOverlay}>
          <TouchableOpacity 
            style={styles.modalBackdrop} 
            activeOpacity={1} 
            onPress={() => setIsGoogleModalOpen(false)} 
          />
          <View style={styles.googleModalContent}>
            <Text style={styles.googleModalTitle}>Sign in with Google</Text>
            <Text style={styles.googleModalDesc}>
              Enter your personal Google account details to sign up / log in directly.
            </Text>

            <Text style={styles.modalLabel}>Google Account Name</Text>
            <TextInput
              style={styles.modalInput}
              placeholder="e.g. John Doe"
              placeholderTextColor="#94a3b8"
              value={googleName}
              onChangeText={setGoogleName}
              autoCapitalize="words"
            />

            <Text style={styles.modalLabel}>Google Email Address</Text>
            <TextInput
              style={styles.modalInput}
              placeholder="e.g. yourname@gmail.com"
              placeholderTextColor="#94a3b8"
              keyboardType="email-address"
              autoCapitalize="none"
              value={googleEmail}
              onChangeText={setGoogleEmail}
            />

            <View style={styles.modalActionsRow}>
              <TouchableOpacity 
                style={[styles.modalActionBtn, styles.modalCancelBtn]} 
                onPress={() => setIsGoogleModalOpen(false)}
              >
                <Text style={styles.modalCancelBtnText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.modalActionBtn, styles.modalSubmitBtn]} 
                onPress={handleGoogleModalSubmit}
              >
                <Text style={styles.modalSubmitBtnText}>Sign In</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    );
  };

  const handleLogin = async () => {
    if (useEmail) {
      if (!email || !password) {
        Alert.alert('Error', 'Please enter email and password.');
        return;
      }
      setLoading(true);
      const result = await login(email, password);
      setLoading(false);

      if (result.success) {
        if (result.pending_otp) {
          Alert.alert('OTP Sent', 'An OTP has been sent to your email. Please verify it.');
          router.push({ pathname: '/(auth)/otp', params: { email, purpose: 'login' } });
        } else {
          Alert.alert('Success', 'Logged in successfully!');
          router.replace('/(tabs)');
        }
      } else {
        Alert.alert('Login Failed', result.error || 'Invalid credentials.');
      }
    } else {
      if (!phone || phone.length < 10) {
        Alert.alert('Error', 'Please enter a valid 10-digit mobile number.');
        return;
      }
      
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        Alert.alert('OTP Sent', 'A verification OTP has been sent to +91 ' + phone);
        router.push({ 
          pathname: '/(auth)/otp', 
          params: { email: phone + '@admissionx.com', purpose: 'login', displayPhone: '+91 ' + phone } 
        });
      }, 1000);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
        {/* Header Back button */}
        <View style={[styles.header, { paddingTop: insets.top }]}>
          <TouchableOpacity style={styles.backBtn} onPress={() => router.replace('/(tabs)')}>
            <ChevronLeft size={24} color="#0f172a" />
          </TouchableOpacity>
        </View>

        <Text style={styles.title}>Welcome Back!</Text>
        <Text style={styles.subtitle}>Login to continue your admission journey</Text>

        <View style={styles.form}>
          {!useEmail ? (
            /* Phone Number Input Layout */
            <View>
              <Text style={styles.label}>Mobile Number</Text>
              <View style={styles.phoneInputRow}>
                <TouchableOpacity style={styles.countrySelector} onPress={() => Alert.alert('Country Code', 'Currently only +91 (India) is supported.')}>
                  <Text style={styles.countryCodeText}>+91</Text>
                  <ChevronDown size={14} color="#64748b" />
                </TouchableOpacity>
                <TextInput
                  style={styles.phoneInput}
                  placeholder="Enter your mobile number"
                  placeholderTextColor="#94a3b8"
                  keyboardType="phone-pad"
                  maxLength={10}
                  value={phone}
                  onChangeText={setPhone}
                />
              </View>
            </View>
          ) : (
            /* Email & Password Input Layout */
            <View>
              <Text style={styles.label}>Email Address</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter your email"
                placeholderTextColor="#94a3b8"
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
              />

              <Text style={styles.label}>Password</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter your password"
                placeholderTextColor="#94a3b8"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
              />
            </View>
          )}

          <TouchableOpacity style={styles.loginButton} onPress={handleLogin} disabled={loading}>
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.loginButtonText}>{useEmail ? 'Login' : 'Send OTP'}</Text>
            )}
          </TouchableOpacity>

          {/* Toggle between Phone and Email login */}
          <TouchableOpacity style={styles.toggleLink} onPress={() => setUseEmail(!useEmail)}>
            <Text style={styles.toggleLinkText}>
              {useEmail ? 'Use Mobile Number instead' : 'Use Email & Password instead'}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.separatorContainer}>
          <View style={styles.separatorLine} />
          <Text style={styles.separatorText}>OR Continue with</Text>
          <View style={styles.separatorLine} />
        </View>

        {/* Social Logins */}
        <View style={styles.socialRow}>
          <TouchableOpacity style={styles.socialBtn} onPress={handleGoogleLogin} disabled={loading}>
            <Text style={styles.socialBtnText}>Google</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.socialBtn} onPress={() => Alert.alert('Apple Sign-In', 'Connecting to Apple Secure Auth...')} disabled={loading}>
            <Text style={styles.socialBtnText}>Apple</Text>
          </TouchableOpacity>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>Don't have an account? </Text>
          <TouchableOpacity onPress={() => router.push('/(auth)/register')}>
            <Text style={styles.signUpLink}>Sign up</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
      {renderGoogleModal()}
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
  form: {
    marginBottom: 24,
  },
  label: {
    fontSize: 13,
    color: '#334155',
    marginBottom: 8,
    fontWeight: '600',
  },
  phoneInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 20,
  },
  countrySelector: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 48,
    gap: 4,
  },
  countryCodeText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  phoneInput: {
    flex: 1,
    backgroundColor: '#ffffff',
    color: '#0f172a',
    borderRadius: 8,
    paddingHorizontal: 14,
    fontSize: 15,
    borderWidth: 1,
    borderColor: '#cbd5e1',
    height: 48,
  },
  input: {
    backgroundColor: '#ffffff',
    color: '#0f172a',
    borderRadius: 8,
    paddingHorizontal: 14,
    fontSize: 15,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#cbd5e1',
    height: 48,
  },
  loginButton: {
    backgroundColor: '#E50914',
    borderRadius: 12,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  loginButtonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: 'bold',
  },
  toggleLink: {
    alignItems: 'center',
    marginTop: 16,
  },
  toggleLinkText: {
    color: '#E50914',
    fontSize: 13,
    fontWeight: '600',
  },
  separatorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20,
    justifyContent: 'center',
  },
  separatorLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#e2e8f0',
  },
  separatorText: {
    color: '#94a3b8',
    fontSize: 12,
    marginHorizontal: 16,
    fontWeight: '500',
  },
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 16,
    marginBottom: 32,
  },
  socialBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffffff',
  },
  socialBtnText: {
    fontSize: 14,
    color: '#334155',
    fontWeight: '600',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 'auto',
    paddingVertical: 10,
  },
  footerText: {
    color: '#64748b',
    fontSize: 14,
  },
  signUpLink: {
    color: '#E50914',
    fontSize: 14,
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalBackdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
  },
  googleModalContent: {
    width: '85%',
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 24,
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  googleModalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0f172a',
    marginBottom: 8,
    textAlign: 'center',
  },
  googleModalDesc: {
    fontSize: 13,
    color: '#64748b',
    lineHeight: 18,
    marginBottom: 20,
    textAlign: 'center',
  },
  modalLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#475569',
    marginBottom: 6,
  },
  modalInput: {
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    height: 48,
    paddingHorizontal: 14,
    fontSize: 14,
    color: '#0f172a',
    marginBottom: 16,
  },
  modalActionsRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  modalActionBtn: {
    flex: 1,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalCancelBtn: {
    backgroundColor: '#f1f5f9',
    borderWidth: 1,
    borderColor: '#cbd5e1',
  },
  modalCancelBtnText: {
    color: '#475569',
    fontSize: 14,
    fontWeight: '600',
  },
  modalSubmitBtn: {
    backgroundColor: '#E50914',
  },
  modalSubmitBtnText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
});
