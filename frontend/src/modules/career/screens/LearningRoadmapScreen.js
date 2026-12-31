
import React, { useState } from 'react';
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

const roadmapData = [
  {
    phase: 'Phase 1',
    title: 'Build Your Foundation',
    duration: 'Weeks 1–2',
    tasks: [
      'Understand career fundamentals',
      'Learn basic concepts',
      'Explore beginner learning resources',
    ],
  },
  {
    phase: 'Phase 2',
    title: 'Develop Core Skills',
    duration: 'Weeks 3–5',
    tasks: [
      'Learn important technical skills',
      'Practice with small exercises',
      'Complete beginner-level quizzes',
    ],
  },
  {
    phase: 'Phase 3',
    title: 'Gain Practical Experience',
    duration: 'Weeks 6–8',
    tasks: [
      'Work on a mini project',
      'Solve practical problems',
      'Build a portfolio of your work',
    ],
  },
  {
    phase: 'Phase 4',
    title: 'Prepare for Opportunities',
    duration: 'Weeks 9–10',
    tasks: [
      'Prepare your resume',
      'Practice interview questions',
      'Explore internships and job opportunities',
    ],
  },
];

export default function LearningRoadmapScreen({ navigation, route }) {
  const career = route?.params?.career || 'Your Career';

  const [completedTasks, setCompletedTasks] = useState([]);

  const toggleTask = (task) => {
    setCompletedTasks((previous) =>
      previous.includes(task)
        ? previous.filter((item) => item !== task)
        : [...previous, task]
    );
  };

  const totalTasks = roadmapData.reduce(
    (total, phase) => total + phase.tasks.length,
    0
  );

  const progress = Math.round(
    (completedTasks.length / totalTasks) * 100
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

        <Text style={styles.heading}>Learning Roadmap</Text>
        <Text style={styles.subtitle}>
          Follow your personalized learning journey one step at a time.
        </Text>

        <View style={styles.careerCard}>
          <Text style={styles.careerLabel}>YOUR CAREER GOAL</Text>
          <Text style={styles.careerTitle}>{career}</Text>
          <Text style={styles.careerDescription}>
            A suggested 10-week learning journey to help you get started.
          </Text>
        </View>

        <View style={styles.progressCard}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressTitle}>Roadmap Progress</Text>
            <Text style={styles.progressPercent}>{progress}%</Text>
          </View>

          <View style={styles.progressBackground}>
            <View
              style={[
                styles.progressFill,
                { width: `${progress}%` },
              ]}
            />
          </View>

          <Text style={styles.progressDescription}>
            {completedTasks.length} of {totalTasks} tasks completed
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Your Learning Plan</Text>

        {roadmapData.map((phase) => (
          <View key={phase.phase} style={styles.phaseCard}>
            <View style={styles.phaseHeader}>
              <View>
                <Text style={styles.phaseLabel}>{phase.phase}</Text>
                <Text style={styles.phaseTitle}>{phase.title}</Text>
              </View>

              <View style={styles.durationTag}>
                <Text style={styles.durationText}>{phase.duration}</Text>
              </View>
            </View>

            {phase.tasks.map((task, index) => {
              const completed = completedTasks.includes(task);

              return (
                <Pressable
                  key={task}
                  style={styles.taskRow}
                  onPress={() => toggleTask(task)}
                >
                  <View
                    style={[
                      styles.checkbox,
                      completed && styles.checkedBox,
                    ]}
                  >
                    {completed && (
                      <Text style={styles.checkmark}>✓</Text>
                    )}
                  </View>

                  <Text
                    style={[
                      styles.taskText,
                      completed && styles.completedTask,
                    ]}
                  >
                    {task}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        ))}

        <Pressable
          style={styles.skillButton}
          onPress={() => navigation.navigate('SkillDevelopment', { career })}
        >
          <Text style={styles.skillButtonText}>
            Continue Skill Development →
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
  careerCard: {
    backgroundColor: '#6B4095',
    borderRadius: 18,
    padding: 20,
  },
  careerLabel: {
    color: '#E9DDF1',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
  },
  careerTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
    marginTop: 10,
  },
  careerDescription: {
    color: '#E9DDF1',
    fontSize: 12,
    lineHeight: 18,
    marginTop: 7,
  },
  progressCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    padding: 17,
    marginTop: 18,
    marginBottom: 25,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressTitle: {
    color: INK,
    fontSize: 13,
    fontWeight: '700',
  },
  progressPercent: {
    color: PURPLE,
    fontSize: 17,
    fontWeight: '800',
  },
  progressBackground: {
    height: 9,
    backgroundColor: '#EEE7F2',
    borderRadius: 10,
    marginTop: 14,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: PURPLE,
    borderRadius: 10,
  },
  progressDescription: {
    color: '#8C7B96',
    fontSize: 11,
    marginTop: 9,
  },
  sectionTitle: {
    color: INK,
    fontSize: 17,
    fontWeight: '800',
    marginBottom: 14,
  },
  phaseCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    padding: 17,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#F0EAF2',
  },
  phaseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  phaseLabel: {
    color: PURPLE,
    fontSize: 10,
    fontWeight: '700',
  },
  phaseTitle: {
    color: INK,
    fontSize: 14,
    fontWeight: '800',
    marginTop: 5,
  },
  durationTag: {
    backgroundColor: '#F1E8F7',
    paddingHorizontal: 9,
    paddingVertical: 7,
    borderRadius: 9,
  },
  durationText: {
    color: PURPLE,
    fontSize: 10,
    fontWeight: '700',
  },
  taskRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 13,
  },
  checkbox: {
    width: 21,
    height: 21,
    borderWidth: 1.5,
    borderColor: '#C8B6D5',
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkedBox: {
    backgroundColor: PURPLE,
    borderColor: PURPLE,
  },
  checkmark: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
  },
  taskText: {
    color: '#665570',
    fontSize: 12,
    marginLeft: 11,
    flex: 1,
  },
  completedTask: {
    color: '#A99BB1',
    textDecorationLine: 'line-through',
  },
  skillButton: {
    backgroundColor: PURPLE,
    padding: 15,
    borderRadius: 13,
    alignItems: 'center',
    marginTop: 5,
  },
  skillButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
});
