import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, StatusBar, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import FinanceDashboard from '../modules/finance/screens/FinanceDashboard';

const C = { purple: '#6C3B9C', ink: '#38214F', muted: '#8C7B96', pale: '#FBF7FC', pink: '#F7E6F1', lavender: '#EEE6F6', mint: '#E5F4EC' };
const modules = [
  { name: 'Financial\nLiteracy', desc: 'Build money confidence', icon: '◈', color: '#F1E8F7', accent: '#8D5AB5', key: 'finance' },
  { name: 'Career\nDevelopment', desc: 'Grow your future', icon: '✦', color: '#FCEBF2', accent: '#D175A8', key: 'career' },
  { name: 'Personal\nSafety', desc: 'Feel safe, stay ready', icon: '⌑', color: '#E9F5EE', accent: '#63A886', key: 'safety' },
];

function SectionTitle({ children, action }) { return <View style={styles.sectionHead}><Text style={styles.sectionTitle}>{children}</Text>{action && <Text style={styles.seeAll}>{action}</Text>}</View>; }

export default function HomeScreen() {
  const [tab, setTab] = useState('Home');
  const [showFinance, setShowFinance] = useState(false);
  const { width } = useWindowDimensions();
  const cardWidth = (width - 56) / 3;

  if (showFinance) {
    return (
      <View style={styles.financeContainer}>
        <SafeAreaView style={styles.financeToolbar} edges={['top']}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Back to Home"
            onPress={() => setShowFinance(false)}
          >
            <Text style={styles.financeBackText}>‹  Home</Text>
          </Pressable>
        </SafeAreaView>
        <FinanceDashboard />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.topbar}>
        <View style={styles.brandWrap}><View style={styles.brandIcon}><Text style={styles.brandIconText}>E</Text></View><Text style={styles.brand}>EmpowerHer</Text></View>
        <Pressable accessibilityLabel="Notifications" style={styles.bell}><Text style={styles.bellGlyph}>♧</Text><View style={styles.notificationDot} /></Pressable>
      </View>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.welcomeCard}>
          <View style={styles.welcomeCopy}><Text style={styles.welcomeTitle}>Hello, Girl! <Text style={styles.heart}>♥</Text></Text><Text style={styles.welcomeSub}>You're stronger than you think!</Text><View style={styles.todayPill}><Text style={styles.todayText}>A LITTLE PROGRESS GOES A LONG WAY</Text></View></View>
          <View style={styles.welcomeMedal}><Text style={styles.medal}>✿</Text><View style={styles.medalDot} /></View>
          <View style={styles.cardDecor} />
        </View>

        <SectionTitle>Your Personalized Hub</SectionTitle>
        <View style={styles.moduleRow}>
          {modules.map((item) => <Pressable key={item.key} onPress={item.key === 'finance' ? () => setShowFinance(true) : undefined} style={[styles.moduleCard, { width: cardWidth }]}>
            <View style={[styles.moduleIcon, { backgroundColor: item.color }]}><Text style={[styles.moduleGlyph, { color: item.accent }]}>{item.icon}</Text></View>
            <Text style={styles.moduleName}>{item.name}</Text><Text style={styles.moduleDesc}>{item.desc}</Text>
            <View style={styles.moduleArrow}><Text style={{ color: item.accent, fontWeight: '700' }}>↗</Text></View>
          </Pressable>)}
        </View>

        <SectionTitle action="View all">Your Progress</SectionTitle>
        <View style={styles.progressCard}>
          <View style={styles.progressCircle}><Text style={styles.progressNumber}>32</Text><Text style={styles.progressUnit}>%</Text></View>
          <View style={styles.progressText}><Text style={styles.progressHeading}>You're growing every day</Text><Text style={styles.progressSub}>You've explored 4 lessons this week.</Text><View style={styles.track}><View style={styles.fill} /></View></View>
          <Text style={styles.progressSpark}>✦</Text>
        </View>

        <SectionTitle action="See more">Recommended for You</SectionTitle>
        <View style={styles.recommendCard}>
          <View style={styles.recommendArt}><View style={styles.recommendCircle}><Text style={styles.recommendIcon}>✧</Text></View><View style={styles.recommendLine} /></View>
          <View style={styles.recommendBody}><View style={styles.label}><Text style={styles.labelText}>MONEY SMART</Text></View><Text style={styles.recommendTitle}>Your first savings plan</Text><Text style={styles.recommendSub}>A small step toward a big dream.</Text><Text style={styles.startText}>Explore lesson  <Text style={styles.startArrow}>→</Text></Text></View>
        </View>

        <SectionTitle>Stay Safe, Always</SectionTitle>
        <View style={styles.safetyCard}>
          <View style={styles.safetyIcon}><Text style={styles.safetyGlyph}>⌑</Text></View>
          <View style={styles.safetyCopy}><Text style={styles.safetyTitle}>Your safety toolkit</Text><Text style={styles.safetySub}>Know your options. Trust your instincts.</Text></View>
          <View style={styles.safetyArrow}><Text style={{ color: '#4E9676', fontSize: 18 }}>→</Text></View>
        </View>
        <Text style={styles.bottomNote}>ONE STEP AT A TIME. YOU'VE GOT THIS.</Text>
      </ScrollView>
      <View style={styles.nav}>
        {[['Home', '⌂'], ['Learn', '▤'], ['Progress', '◔'], ['Safety', '⌑'], ['Profile', '○']].map(([name, icon]) => (
          <Pressable key={name} onPress={() => setTab(name)} style={styles.navItem}>
            <View style={[styles.navIconWrap, tab === name && styles.navActive]}><Text style={[styles.navIcon, tab === name && styles.navIconActive]}>{icon}</Text></View>
            <Text style={[styles.navText, tab === name && styles.navTextActive]}>{name}</Text>
          </Pressable>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.pale },
  financeContainer: { flex: 1, backgroundColor: C.pale },
  financeToolbar: { paddingHorizontal: 20, paddingVertical: 8, backgroundColor: C.pale },
  financeBackText: { color: C.purple, fontSize: 14, fontWeight: '700' },
  topbar: { height: 56, paddingHorizontal: 22, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: C.pale },
  brandWrap: { flexDirection: 'row', alignItems: 'center', gap: 9 }, brandIcon: { width: 31, height: 31, borderRadius: 11, backgroundColor: C.purple, alignItems: 'center', justifyContent: 'center' }, brandIconText: { color: '#FFF', fontSize: 18, fontWeight: '800', fontStyle: 'italic' }, brand: { color: C.ink, fontSize: 18, fontWeight: '800', letterSpacing: -.4 },
  bell: { width: 38, height: 38, borderRadius: 14, backgroundColor: '#FFF', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#F0EAF2' }, bellGlyph: { fontSize: 22, color: C.ink, transform: [{ rotate: '180deg' }] }, notificationDot: { position: 'absolute', width: 7, height: 7, borderRadius: 4, backgroundColor: '#D976A9', right: 8, top: 7, borderWidth: 1, borderColor: '#FFF' },
  content: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 22 },
  welcomeCard: { minHeight: 130, borderRadius: 23, backgroundColor: '#6B4095', paddingHorizontal: 19, paddingVertical: 18, overflow: 'hidden', flexDirection: 'row', alignItems: 'center', marginBottom: 24 },
  welcomeCopy: { zIndex: 2, flex: 1 }, welcomeTitle: { color: '#FFF', fontWeight: '800', fontSize: 23, letterSpacing: -.5 }, heart: { color: '#F2B8DB', fontSize: 17 }, welcomeSub: { color: '#E9DDF1', fontSize: 12, marginTop: 6 },
  todayPill: { alignSelf: 'flex-start', backgroundColor: 'rgba(255,255,255,.16)', paddingHorizontal: 9, paddingVertical: 5, borderRadius: 8, marginTop: 13 }, todayText: { color: '#FFF', fontSize: 7, fontWeight: '700', letterSpacing: .8 },
  welcomeMedal: { width: 66, height: 66, borderRadius: 33, backgroundColor: '#8A62AA', borderWidth: 1, borderColor: '#A483BE', alignItems: 'center', justifyContent: 'center', marginRight: 3, zIndex: 2 }, medal: { color: '#F6D7E9', fontSize: 37 }, medalDot: { position: 'absolute', right: 0, top: 4, width: 12, height: 12, borderRadius: 6, backgroundColor: '#C3E2CE' }, cardDecor: { position: 'absolute', right: -35, bottom: -74, width: 170, height: 170, borderRadius: 85, borderWidth: 1, borderColor: 'rgba(255,255,255,.12)' },
  sectionHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12, marginTop: 2 }, sectionTitle: { color: C.ink, fontSize: 16, fontWeight: '800', letterSpacing: -.3 }, seeAll: { color: '#9876AF', fontSize: 11, fontWeight: '700' },
  moduleRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 25, gap: 9 }, moduleCard: { backgroundColor: '#FFF', borderRadius: 17, padding: 11, paddingTop: 12, minHeight: 154, borderWidth: 1, borderColor: '#F2EDF4', shadowColor: '#654477', shadowOffset: { width: 0, height: 3 }, shadowOpacity: .04, shadowRadius: 8, elevation: 1 }, moduleIcon: { width: 34, height: 34, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginBottom: 9 }, moduleGlyph: { fontSize: 21, fontWeight: '700' }, moduleName: { fontSize: 11.5, lineHeight: 15, fontWeight: '800', color: C.ink }, moduleDesc: { fontSize: 8.5, lineHeight: 12, color: C.muted, marginTop: 5 }, moduleArrow: { position: 'absolute', bottom: 9, right: 10 },
  progressCard: { backgroundColor: '#FFF', borderRadius: 18, padding: 14, flexDirection: 'row', alignItems: 'center', marginBottom: 24, borderWidth: 1, borderColor: '#F2EDF4' }, progressCircle: { width: 55, height: 55, borderRadius: 28, borderWidth: 5, borderColor: '#E7D8F0', borderTopColor: C.purple, alignItems: 'center', justifyContent: 'center', flexDirection: 'row' }, progressNumber: { color: C.ink, fontSize: 17, fontWeight: '800' }, progressUnit: { color: C.ink, fontSize: 8, fontWeight: '700', alignSelf: 'center' }, progressText: { flex: 1, marginLeft: 13 }, progressHeading: { color: C.ink, fontSize: 12, fontWeight: '700' }, progressSub: { color: C.muted, fontSize: 9.5, marginTop: 4 }, track: { height: 5, backgroundColor: '#F0EAF3', borderRadius: 4, marginTop: 9 }, fill: { height: 5, width: '38%', backgroundColor: '#9A6AB5', borderRadius: 4 }, progressSpark: { color: '#D68BB8', fontSize: 17, alignSelf: 'flex-start' },
  recommendCard: { backgroundColor: '#FFF', minHeight: 122, borderRadius: 18, borderWidth: 1, borderColor: '#F2EDF4', flexDirection: 'row', overflow: 'hidden', marginBottom: 24 }, recommendArt: { width: 96, backgroundColor: '#F5EAF5', alignItems: 'center', justifyContent: 'center' }, recommendCircle: { width: 57, height: 57, backgroundColor: '#E5D4ED', borderRadius: 29, alignItems: 'center', justifyContent: 'center' }, recommendIcon: { color: '#8C5AAA', fontSize: 31 }, recommendLine: { position: 'absolute', bottom: 17, width: 62, height: 5, borderRadius: 4, backgroundColor: '#D8C6E2' }, recommendBody: { padding: 13, flex: 1 }, label: { alignSelf: 'flex-start', backgroundColor: '#F5EAF5', paddingHorizontal: 7, paddingVertical: 4, borderRadius: 6 }, labelText: { color: '#986CB0', fontSize: 7, fontWeight: '800', letterSpacing: .6 }, recommendTitle: { color: C.ink, fontSize: 13, fontWeight: '800', marginTop: 7 }, recommendSub: { color: C.muted, fontSize: 9, marginTop: 3 }, startText: { color: C.purple, fontSize: 9, fontWeight: '700', marginTop: 8 }, startArrow: { fontSize: 13 },
  safetyCard: { backgroundColor: '#EAF5EE', borderRadius: 17, minHeight: 72, padding: 12, flexDirection: 'row', alignItems: 'center', marginBottom: 15 }, safetyIcon: { width: 43, height: 43, borderRadius: 14, backgroundColor: '#D5EBDD', alignItems: 'center', justifyContent: 'center' }, safetyGlyph: { color: '#579774', fontSize: 26 }, safetyCopy: { flex: 1, marginLeft: 11 }, safetyTitle: { color: '#315E49', fontWeight: '800', fontSize: 12 }, safetySub: { color: '#70927F', fontSize: 9, marginTop: 4 }, safetyArrow: { width: 29, height: 29, borderRadius: 10, backgroundColor: '#D8EBDD', alignItems: 'center', justifyContent: 'center' }, bottomNote: { color: '#B9A9C0', textAlign: 'center', fontSize: 7, fontWeight: '700', letterSpacing: 1.5, marginTop: 3 },
  nav: { height: 66, backgroundColor: '#FFF', borderTopWidth: 1, borderTopColor: '#F0EAF2', flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', paddingHorizontal: 8 }, navItem: { alignItems: 'center', justifyContent: 'center', width: '20%' }, navIconWrap: { width: 38, height: 29, borderRadius: 12, alignItems: 'center', justifyContent: 'center' }, navActive: { backgroundColor: '#F1E8F6' }, navIcon: { color: '#A89AAF', fontSize: 20, lineHeight: 23 }, navIconActive: { color: C.purple }, navText: { fontSize: 9, color: '#A89AAF', marginTop: 1 }, navTextActive: { color: C.purple, fontWeight: '700' },
});
