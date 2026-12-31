
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const PURPLE = '#6C3B9C';
const INK = '#38214F';

export default function CareerProgressScreen({ navigation }) {
  // Temporary sample progress data.
  // Later, this will come from CareerContext and the backend.
  const progressData = {
    skillsCompleted: 3,
    totalSkills: 10,
    roadmapCompleted: 5,
    totalTasks: 12,
    learningHours: 8,
  };

  const skillProgress = Math.round(
    (progressData.skillsCompleted / progressData.totalSkills) * 100
  );

  const roadmapProgress = Math.round(
    (progressData.roadmapCompleted / progressData.totalTasks) * 100
  );

  const overallProgress = Math.round(
    ((skillProgress + roadmapProgress) / 2)
  );

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <Pressable onPress={() => navigation.goBack()}>
          <Text style={styles.back}>← Back</Text>
        </Pressable>

        <Text style={styles.heading}>My Career Progress</Text>
        <Text style={styles.subtitle}>
          Every small step brings you closer to your career goals.
        </Text>

        <View style={styles.overallCard}>
          <Text style={styles.overallLabel}>OVERALL PROGRESS</Text>
          <Text style={styles.overallPercentage}>
            {overallProgress}%
          </Text>

          <View style={styles.progressBackground}>
            <View
              style={[
                styles.progressFill,
                { width: `${overallProgress}%` },
              ]}
            />
          </View>

          <Text style={styles.overallDescription}>
            Keep learning and growing. You are making progress!
          </Text>
        </View>

        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>
              {progressData.skillsCompleted}
            </Text>
            <Text style={styles.statLabel}>Skills Completed</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statNumber}>
              {progressData.roadmapCompleted}
            </Text>
            <Text style={styles.statLabel}>Tasks Completed</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statNumber}>
              {progressData.learningHours}
            </Text>
            <Text style={styles.statLabel}>Learning Hours</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Learning Summary</Text>

        <View style={styles.summaryCard}>
          <View style={styles.summaryHeader}>
            <Text style={styles.summaryTitle}>Skill Development</Text>
            <Text style={styles.summaryPercent}>{skillProgress}%</Text>
          </View>

          <View style={styles.progressBackground}>
            <View
              style={[
                styles.skillProgressFill,
                { width: `${skillProgress}%` },
              ]}
            />
          </View>

          <Text style={styles.summaryDescription}>
            {progressData.skillsCompleted} out of {progressData.totalSkills} skills completed
          </Text>
        </View>

        <View style={styles.summaryCard}>
          <View style={styles.summaryHeader}>
            <Text style={styles.summaryTitle}>Learning Roadmap</Text>
            <Text style={styles.summaryPercent}>{roadmapProgress}%</Text>
          </View>

          <View style={styles.progressBackground}>
            <View
              style={[
                styles.roadmapProgressFill,
                { width: `${roadmapProgress}%` },
              ]}
            />
          </View>

          <Text style={styles.summaryDescription}>
            {progressData.roadmapCompleted} out of {progressData.totalTasks} tasks completed
          </Text>
        </View>

        <View style={styles.encouragementCard}>
          <Text style={styles.encouragementTitle}>
            Believe in yourself!
          </Text>
          <Text style={styles.encouragementDescription}>
            Consistency is the key to success. Continue learning,
            practising and developing your skills.
          </Text>
        </View>

        <Pressable
          style={styles.button}
          onPress={() => navigation.navigate('SkillDevelopment')}
        >
          <Text style={styles.buttonText}>
            Continue Learning →
          </Text>
        </Pressable>

        <Pressable
          style={styles.secondaryButton}
          onPress={() => navigation.navigate('LearningRoadmap')}
        >
          <Text style={styles.secondaryButtonText}>
            View My Roadmap
          </Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#FBF7FC',
  },
  container: {
    padding: 20,
    paddingBottom: 35,
  },
  back: {
    color: PURPLE,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 20,
  },
  heading: {
    color: INK,
    fontSize: 25,
    fontWeight: '800',
  },
  subtitle: {
    color: '#8C7B96',
    fontSize: 13,
    lineHeight: 20,
    marginTop: 8,
    marginBottom: 22,
  },
  overallCard: {
    backgroundColor: '#6B4095',
    borderRadius: 20,
    padding: 22,
  },
  overallLabel: {
    color: '#E9DDF1',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
  },
  overallPercentage: {
    color: '#FFFFFF',
    fontSize: 38,
    fontWeight: '800',
    marginTop: 10,
  },
  progressBackground: {
    height: 9,
    backgroundColor: '#EEE7F2',
    borderRadius: 10,
    marginTop: 12,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
  },
  overallDescription: {
    color: '#E9DDF1',
    fontSize: 11,
    marginTop: 12,
    lineHeight: 17,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 9,
    marginTop: 17,
    marginBottom: 25,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingVertical: 16,
    paddingHorizontal: 5,
    alignItems: 'center',
  },
  statNumber: {
    color: PURPLE,
    fontSize: 22,
    fontWeight: '800',
  },
  statLabel: {
    color: '#8C7B96',
    fontSize: 9,
    textAlign: 'center',
    marginTop: 6,
  },
  sectionTitle: {
    color: INK,
    fontSize: 17,
    fontWeight: '800',
    marginBottom: 13,
  },
  summaryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 16,
    marginBottom: 12,
  },
  summaryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  summaryTitle: {
    color: INK,
    fontSize: 13,
    fontWeight: '700',
  },
  summaryPercent: {
    color: PURPLE,
    fontSize: 14,
    fontWeight: '800',
  },
  skillProgressFill: {
    height: '100%',
    backgroundColor: '#9B70BC',
    borderRadius: 10,
  },
  roadmapProgressFill: {
    height: '100%',
    backgroundColor: '#D175A8',
    borderRadius: 10,
  },
  summaryDescription: {
    color: '#8C7B96',
    fontSize: 11,
    marginTop: 9,
  },
  encouragementCard: {
    backgroundColor: '#F5EAF5',
    borderRadius: 17,
    padding: 18,
    marginTop: 12,
  },
  encouragementTitle: {
    color: INK,
    fontSize: 15,
    fontWeight: '800',
  },
  encouragementDescription: {
    color: '#786783',
    fontSize: 12,
    lineHeight: 19,
    marginTop: 7,
  },
  button: {
    backgroundColor: PURPLE,
    padding: 15,
    borderRadius: 13,
    alignItems: 'center',
    marginTop: 22,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  secondaryButton: {
    backgroundColor: '#F1E8F7',
    padding: 15,
    borderRadius: 13,
    alignItems: 'center',
    marginTop: 11,
  },
  secondaryButtonText: {
    color: PURPLE,
    fontSize: 13,
    fontWeight: '700',
  },
});
