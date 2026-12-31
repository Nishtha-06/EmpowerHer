import React from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const PURPLE = '#6C3B9C';

function EmpowermentIllustration() {
  return (
    <View style={styles.art}>
      <View style={styles.artBlob} />
      <View style={[styles.spark, { top: 28, left: 26 }]}><Text style={styles.sparkText}>✦</Text></View>
      <View style={[styles.spark, { top: 60, right: 24 }]}><Text style={styles.sparkText}>✧</Text></View>
      <View style={styles.person}>
        <View style={styles.hairBack} />
        <View style={styles.face} />
        <View style={styles.hairTop} />
        <View style={styles.neck} />
        <View style={styles.body} />
        <View style={styles.armLeft} />
        <View style={styles.armRight} />
      </View>
      <View style={styles.book}><Text style={styles.bookMark}>✦</Text></View>
      <View style={styles.plant}><View style={styles.stem} /><View style={styles.leafOne} /><View style={styles.leafTwo} /></View>
      <View style={styles.ground} />
    </View>
  );
}

export default function WelcomeScreen({ navigation }) {
  const { height } = useWindowDimensions();
  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={[styles.container, { minHeight: height - 28 }]} showsVerticalScrollIndicator={false}>
        <View style={styles.brandRow}>
          <View style={styles.logo}><Text style={styles.logoGlyph}>E</Text><View style={styles.logoDot} /></View>
          <View><Text style={styles.brand}>EmpowerHer</Text><Text style={styles.tagline}>Learn  •  Plan  •  Protect  •  Grow</Text></View>
        </View>
        <View style={styles.copy}>
          <Text style={styles.eyebrow}>A SPACE MADE FOR YOU</Text>
          <Text style={styles.title}>Your Growth.{ '\n' }Our Support.</Text>
          <Text style={styles.description}>Financial wisdom. Career guidance.{ '\n' }Personal safety — all in one place.</Text>
        </View>
        <EmpowermentIllustration />
        <View style={styles.actions}>
          <Pressable style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]} onPress={() => navigation.navigate('Home')}>
            <Text style={styles.primaryText}>Get Started</Text><Text style={styles.arrow}>→</Text>
          </Pressable>
          <Pressable style={styles.login} onPress={() => navigation.navigate('Home')}><Text style={styles.loginText}>Already have an account? <Text style={styles.loginStrong}>Log in</Text></Text></Pressable>
          <Text style={styles.footer}>YOUR JOURNEY, YOUR WAY</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFF8FC' },
  container: { paddingHorizontal: 27, paddingTop: 15, paddingBottom: 16, backgroundColor: '#FFF8FC' },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 11 },
  logo: { width: 46, height: 46, borderRadius: 16, backgroundColor: '#6C3B9C', justifyContent: 'center', alignItems: 'center', position: 'relative' },
  logoGlyph: { color: '#FFF', fontSize: 25, fontWeight: '800', fontStyle: 'italic' }, logoDot: { position: 'absolute', width: 8, height: 8, backgroundColor: '#EFB2D6', borderRadius: 4, top: 8, right: 8 },
  brand: { color: '#38214F', fontWeight: '800', fontSize: 20, letterSpacing: -.5 }, tagline: { color: '#9B86A9', fontSize: 10.5, marginTop: 2, letterSpacing: .15 },
  copy: { marginTop: 33 }, eyebrow: { color: '#A875BA', fontWeight: '700', letterSpacing: 2.2, fontSize: 9 },
  title: { color: '#38214F', fontSize: 38, lineHeight: 43, fontWeight: '800', letterSpacing: -1.4, marginTop: 10 },
  description: { color: '#7D6B88', fontSize: 14, lineHeight: 21, marginTop: 12 },
  art: { height: 250, marginTop: 8, alignItems: 'center', justifyContent: 'flex-end', overflow: 'hidden' },
  artBlob: { position: 'absolute', width: 242, height: 218, backgroundColor: '#F5D9EB', borderRadius: 120, bottom: 5 },
  person: { position: 'absolute', width: 142, height: 213, bottom: 11, alignItems: 'center' },
  hairBack: { position: 'absolute', top: 12, width: 104, height: 99, borderRadius: 50, backgroundColor: '#3C254B' },
  face: { position: 'absolute', top: 27, width: 71, height: 79, borderRadius: 36, backgroundColor: '#D99575', zIndex: 2 },
  hairTop: { position: 'absolute', top: 15, width: 79, height: 42, borderTopLeftRadius: 43, borderTopRightRadius: 43, borderBottomRightRadius: 22, backgroundColor: '#3C254B', zIndex: 3, transform: [{ rotate: '-8deg' }] },
  neck: { position: 'absolute', top: 94, width: 30, height: 35, backgroundColor: '#D99575', zIndex: 1 },
  body: { position: 'absolute', bottom: 0, width: 125, height: 111, borderTopLeftRadius: 61, borderTopRightRadius: 61, borderBottomLeftRadius: 20, borderBottomRightRadius: 20, backgroundColor: '#8D5AB5' },
  armLeft: { position: 'absolute', top: 102, left: 2, width: 29, height: 93, borderRadius: 20, backgroundColor: '#D99575', transform: [{ rotate: '19deg' }] },
  armRight: { position: 'absolute', top: 102, right: 2, width: 29, height: 93, borderRadius: 20, backgroundColor: '#D99575', transform: [{ rotate: '-19deg' }] },
  book: { position: 'absolute', bottom: 74, width: 52, height: 38, borderRadius: 7, backgroundColor: '#F4C5DE', borderWidth: 2, borderColor: '#FFF5FA', alignItems: 'center', justifyContent: 'center', transform: [{ rotate: '-8deg' }] },
  bookMark: { color: PURPLE, fontSize: 17 }, ground: { position: 'absolute', bottom: 4, width: 265, height: 12, borderRadius: 20, backgroundColor: '#D6C3E6' },
  spark: { position: 'absolute', zIndex: 4 }, sparkText: { color: '#B873A6', fontSize: 25 },
  plant: { position: 'absolute', bottom: 16, left: 14, height: 68, width: 38 }, stem: { position: 'absolute', bottom: 0, left: 19, width: 3, height: 55, backgroundColor: '#79B9A0', borderRadius: 3 },
  leafOne: { position: 'absolute', top: 13, left: 1, width: 23, height: 12, borderRadius: 15, backgroundColor: '#9BD1B6', transform: [{ rotate: '-32deg' }] }, leafTwo: { position: 'absolute', top: 27, right: 0, width: 22, height: 12, borderRadius: 15, backgroundColor: '#7DBD9F', transform: [{ rotate: '30deg' }] },
  actions: { marginTop: 4 }, primaryButton: { height: 55, borderRadius: 18, backgroundColor: PURPLE, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', shadowColor: '#714496', shadowOffset: { width: 0, height: 8 }, shadowOpacity: .2, shadowRadius: 12, elevation: 5 }, pressed: { opacity: .88, transform: [{ scale: .99 }] },
  primaryText: { color: '#FFF', fontWeight: '700', fontSize: 16 }, arrow: { position: 'absolute', right: 21, color: '#FFF', fontSize: 22, top: 12 },
  login: { alignItems: 'center', paddingVertical: 14 }, loginText: { color: '#8E7C97', fontSize: 13 }, loginStrong: { color: PURPLE, fontWeight: '700' }, footer: { textAlign: 'center', color: '#BEAFC5', fontSize: 8, fontWeight: '700', letterSpacing: 2, marginTop: 2 },
});
