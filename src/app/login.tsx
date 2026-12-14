import { Link, useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useServicesStore } from '@/store/services-store';

export default function LoginScreen() {
  const router = useRouter();
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const markLaunchLoginComplete = useServicesStore(
    (state) => state.markLaunchLoginComplete
  );
  const [isRegistering, setIsRegistering] = useState(false);

  // Choreographed launch animation (~1.85s total, native-driven)
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const logoTranslateY = useRef(new Animated.Value(120)).current;
  const formOpacity = useRef(new Animated.Value(0)).current;
  const formTranslateY = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    const animation = Animated.sequence([
      // 1. Brief pause on background color only
      Animated.delay(150),
      // 2. Logo fades in at the center
      Animated.timing(logoOpacity, {
        toValue: 1,
        duration: 600,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
      // 3. Hold centered logo briefly
      Animated.delay(350),
      // 4. Logo glides up into place while Sign In card + About fade in
      Animated.parallel([
        Animated.timing(logoTranslateY, {
          toValue: 0,
          duration: 700,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(formOpacity, {
          toValue: 1,
          duration: 650,
          delay: 100,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(formTranslateY, {
          toValue: 0,
          duration: 650,
          delay: 100,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]),
    ]);

    animation.start();
    return () => animation.stop();
  }, [formOpacity, formTranslateY, logoOpacity, logoTranslateY]);

  return (
    <ScrollView
      style={{ backgroundColor: theme.background }}
      contentContainerStyle={[
        styles.container,
        { paddingBottom: Spacing.xl + insets.bottom },
      ]}
    >
      <View style={styles.maxWidthBox}>
        <Animated.View
          style={[
            styles.logoWrap,
            {
              opacity: logoOpacity,
              transform: [{ translateY: logoTranslateY }],
            },
          ]}
        >
          <Image
            source={require('@/assets/AutoLog_logo.png')}
            style={styles.logoImage}
            resizeMode="contain"
          />
        </Animated.View>

        <Animated.View
          style={[
            styles.formContainer,
            {
              opacity: formOpacity,
              transform: [{ translateY: formTranslateY }],
            },
          ]}
        >
          <View
            style={[
              styles.cardBox,
              { backgroundColor: theme.card, borderColor: theme.border },
            ]}
          >
            <Text style={[styles.sectionTitle, { color: theme.text }]}>
              {isRegistering ? 'Create New Account' : 'Welcome Back'}
            </Text>

            {isRegistering ? (
              <View style={styles.fieldGroup}>
                <Text style={[styles.label, { color: theme.text }]}>
                  Full Name
                </Text>
                <TextInput
                  placeholder="Hamza Hodžić"
                  style={[
                    styles.input,
                    {
                      backgroundColor: theme.surface,
                      color: theme.text,
                      borderColor: theme.border,
                    },
                  ]}
                  placeholderTextColor={theme.muted}
                />
              </View>
            ) : null}

            <View style={styles.fieldGroup}>
              <Text style={[styles.label, { color: theme.text }]}>Email</Text>
              <TextInput
                placeholder="you@example.com"
                keyboardType="email-address"
                autoCapitalize="none"
                style={[
                  styles.input,
                  {
                    backgroundColor: theme.surface,
                    color: theme.text,
                    borderColor: theme.border,
                  },
                ]}
                placeholderTextColor={theme.muted}
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={[styles.label, { color: theme.text }]}>
                Password
              </Text>
              <TextInput
                placeholder="••••••••"
                secureTextEntry
                style={[
                  styles.input,
                  {
                    backgroundColor: theme.surface,
                    color: theme.text,
                    borderColor: theme.border,
                  },
                ]}
                placeholderTextColor={theme.muted}
              />
            </View>

            <Pressable
              onPress={() => {
                markLaunchLoginComplete();
                router.replace('/select-car');
              }}
              style={({ pressed }) => [
                styles.primaryButton,
                { backgroundColor: theme.primary },
                pressed && styles.pressed,
              ]}
            >
              <Text
                style={[styles.primaryButtonText, { color: theme.onPrimary }]}
              >
                {isRegistering ? 'Register & Continue' : 'Sign In'}
              </Text>
            </Pressable>

            <Pressable
              onPress={() => setIsRegistering(!isRegistering)}
              style={({ pressed }) => [
                styles.secondaryButton,
                { backgroundColor: theme.secondaryBg, borderColor: theme.border },
                pressed && styles.pressed,
              ]}
            >
              <Text style={[styles.secondaryButtonText, { color: theme.text }]}>
                {isRegistering
                  ? 'Already have an account? Sign In'
                  : 'New user? Create an Account'}
              </Text>
            </Pressable>
          </View>

          <View style={styles.aboutLinkWrap}>
            <Link
              href="/about"
              style={[styles.aboutLink, { color: theme.primary }]}
            >
              About
            </Link>
          </View>
        </Animated.View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.lg,
  },
  maxWidthBox: {
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
    gap: Spacing.md,
  },
  logoWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Spacing.xs,
  },
  logoImage: {
    width: 170,
    height: 170,
  },
  formContainer: {
    gap: Spacing.md,
  },
  cardBox: {
    borderRadius: Radius.md,
    borderWidth: 1,
    padding: Spacing.md,
    gap: Spacing.md,
  },
  sectionTitle: {
    fontSize: FontSize.title,
    fontWeight: 'bold',
  },
  fieldGroup: {
    gap: Spacing.xs,
  },
  label: {
    fontSize: FontSize.small,
    fontWeight: '600',
  },
  input: {
    borderRadius: Radius.sm,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    fontSize: FontSize.body,
    borderWidth: 1,
  },
  primaryButton: {
    borderRadius: Radius.sm,
    paddingVertical: Spacing.md,
    alignItems: 'center',
    marginTop: Spacing.xs,
  },
  primaryButtonText: {
    fontSize: FontSize.body,
    fontWeight: 'bold',
  },
  secondaryButton: {
    borderRadius: Radius.sm,
    borderWidth: 1,
    paddingVertical: Spacing.sm,
    alignItems: 'center',
  },
  secondaryButtonText: {
    fontSize: FontSize.small,
    fontWeight: '600',
  },
  aboutLinkWrap: {
    alignItems: 'center',
    marginTop: Spacing.xs,
  },
  aboutLink: {
    fontSize: FontSize.body,
    fontWeight: '600',
    paddingVertical: Spacing.xs,
    paddingHorizontal: Spacing.md,
  },
  pressed: {
    opacity: 0.6,
  },
});
