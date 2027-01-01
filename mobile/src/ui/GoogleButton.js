import { ActivityIndicator, StyleSheet, Text, View } from 'react-native'
import Svg, { Path } from 'react-native-svg'
import { Press } from '../components/Press'

// "Continue with Google" built to Google's sign-in branding guidelines
// (developers.google.com/identity/branding-guidelines), dark theme:
//   fill #131314, 1px stroke #8E918F, text #E3E3E3, medium weight 14/20;
//   12px left of the logo, 10px between logo and text, 12px right of the text;
//   the standard full-colour "G", unmodified, on a white background.
// Pill shape, matching the web sign-in page's Google-rendered button. Google Sans isn't bundled,
// so the text uses the system font (Roboto on Android) at medium weight.
export function GoogleButton({ onPress, busy, label = 'Continue with Google', style }) {
  return (
    <Press
      onPress={onPress}
      disabled={busy}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [styles.button, busy && { opacity: 0.6 }, pressed && { opacity: 0.85 }, style]}
    >
      <View style={styles.logoWrap}><GoogleG size={18} /></View>
      <View style={styles.labelWrap}>
        {busy ? <ActivityIndicator color="#E3E3E3" /> : <Text style={styles.label} numberOfLines={1}>{label}</Text>}
      </View>
      {/* Mirrors the logo's width so the label sits optically centred. */}
      <View style={styles.logoSpacer} />
    </Press>
  )
}

// Google's standard "G" mark — official paths and colours, never recoloured.
function GoogleG({ size }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 48 48">
      <Path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <Path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <Path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <Path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </Svg>
  )
}

const LOGO_BOX = 32

const styles = StyleSheet.create({
  button: {
    minHeight: 48,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#8E918F',
    backgroundColor: '#131314',
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 12,
    paddingRight: 12,
  },
  logoWrap: { width: LOGO_BOX, height: LOGO_BOX, borderRadius: LOGO_BOX / 2, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center' },
  labelWrap: { flex: 1, alignItems: 'center', justifyContent: 'center', marginLeft: 10 },
  label: { color: '#E3E3E3', fontSize: 14, lineHeight: 20, fontWeight: '500' },
  logoSpacer: { width: LOGO_BOX },
})
