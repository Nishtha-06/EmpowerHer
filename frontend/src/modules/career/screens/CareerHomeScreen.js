
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const PURPLE = '#6C3B9C';
const INK = '#38214F';

export default function CareerHomeScreen({ navigation }) {
  const features = [
    {
      title: 'Career Assessment',
      description: 'Discover your interests and strengths.',
      icon: '◎',
      color: '#F1E8F7',
      screen: 'CareerAssessment',
    },
    {
      title: 'Explore Career Paths',
      description: 'Discover careers and opportunities.',
      icon: '✧',
      color: '#FCEBF2',
      screen: 'CareerPaths',
    },
    {
      title: 'Skill Development',
      description: 'Build skills for your future.',
      icon: '✦',
      color: '#E9F5EE',
      screen: 'SkillDevelopment',
    },
    {
      title: 'Learning Roadmap',
      description: 'Plan your learning journey.',
      icon: '↗',
      color: '#FDF0E4',
      screen: 'LearningRoadmap',
    },
    {
      title: 'My Progress',
      description: 'Track your career development.',
      icon: '◷',
      color: '#EAEFFD',
      screen: 'CareerProgress',
    },
  ];

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.brand}>EmpowerHer</Text>
            <Text style={styles.subtitle}>Career Growth</Text>
          </View>

          <View style={styles.profile}>
            <Text style={styles.profileText}>N</Text>
          </View>
        </View>

        <View style={styles.hero}>
          <Text style={styles.heroLabel}>YOUR FUTURE STARTS HERE</Text>

          <Text style={styles.heroTitle}>
            Dream Big. {'\n'}Grow Strong.
          </Text>

          <Text style={styles.heroDescription}>
            Discover your potential, develop new skills
            and build the career you deserve.
          </Text>

          <Pressable
            style={styles.heroButton}
            onPress={() => navigation.navigate('CareerAssessment')}
          >
            <Text style={styles.heroButtonText}>
              Start Career Assessment →
            </Text>
          </Pressable>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Your Career Journey</Text>
          <Text style={styles.sectionSubtitle}>
            Small steps lead to big achievements.
          </Text>
        </View>

        {features.map((item, index) => (
          <Pressable
            key={item.screen}
            style={({ pressed }) => [
              styles.featureCard,
              pressed && { opacity: 0.8 },
            ]}
            onPress={() => navigation.navigate(item.screen)}
          >
            <View
              style={[
                styles.featureIcon,
                { backgroundColor: item.color },
              ]}
            >
              <Text style={styles.iconText}>{item.icon}</Text>
            </View>

            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>{item.title}</Text>
              <Text style={styles.featureDescription}>
                {item.description}
              </Text>
            </View>

            <Text style={styles.arrow}>›</Text>
          </Pressable>
        ))}

        <View style={styles.bottomCard}>
          <Text style={styles.bottomTitle}>Believe in your potential!</Text>
          <Text style={styles.bottomDescription}>
            Every skill you learn brings you one step
            closer to your dreams.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#FBF7FC',
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 30,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 22,
  },
  brand: {
    fontSize: 20,
    fontWeight: '800',
    color: INK,
  },
  subtitle: {
    fontSize: 12,
    color: '#9876AF',
    marginTop: 3,
  },
  profile: {
    width: 42,
    height: 42,
    borderRadius: 15,
    backgroundColor: '#E9DDF1',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileText: {
    color: PURPLE,
    fontWeight: '800',
    fontSize: 17,
  },
  hero: {
    backgroundColor: '#6B4095',
    borderRadius: 23,
    padding: 21,
    marginBottom: 27,
  },
  heroLabel: {
    color: '#E9DDF1',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  heroTitle: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: '800',
    marginTop: 13,
    lineHeight: 37,
  },
  heroDescription: {
    color: '#E9DDF1',
    fontSize: 12,
    lineHeight: 19,
    marginTop: 9,
  },
  heroButton: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 13,
    paddingHorizontal: 15,
    borderRadius: 12,
    alignSelf: 'flex-start',
    marginTop: 19,
  },
  heroButtonText: {
    color: PURPLE,
    fontWeight: '700',
    fontSize: 11,
  },
  sectionHeader: {
    marginBottom: 15,
  },
  sectionTitle: {
    color: INK,
    fontSize: 18,
    fontWeight: '800',
  },
  sectionSubtitle: {
    color: '#8C7B96',
    fontSize: 11,
    marginTop: 5,
  },
  featureCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 11,
    borderWidth: 1,
    borderColor: '#F0EAF2',
  },
  featureIcon: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconText: {
    fontSize: 23,
    color: PURPLE,
  },
  featureContent: {
    flex: 1,
    marginLeft: 13,
  },
  featureTitle: {
    color: INK,
    fontSize: 13,
    fontWeight: '800',
  },
  featureDescription: {
    color: '#8C7B96',
    fontSize: 10,
    marginTop: 5,
  },
  arrow: {
    color: '#9876AF',
    fontSize: 25,
  },
  bottomCard: {
    backgroundColor: '#F5EAF5',
    borderRadius: 17,
    padding: 18,
    marginTop: 12,
  },
  bottomTitle: {
    color: INK,
    fontWeight: '800',
    fontSize: 14,
  },
  bottomDescription: {
    color: '#8C7B96',
    fontSize: 11,
    lineHeight: 18,
    marginTop: 6,
  },
});
