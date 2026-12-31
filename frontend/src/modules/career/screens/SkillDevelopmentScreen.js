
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

const skillData = {
  'Software Developer': [
    { name: 'Programming Fundamentals', level: 'Beginner', duration: '2 weeks' },
    { name: 'Data Structures and Algorithms', level: 'Intermediate', duration: '4 weeks' },
    { name: 'Database Management', level: 'Beginner', duration: '2 weeks' },
    { name: 'Web Development', level: 'Intermediate', duration: '4 weeks' },
    { name: 'Problem Solving', level: 'Intermediate', duration: '3 weeks' },
  ],
  'Data Analyst': [
    { name: 'Python', level: 'Beginner', duration: '3 weeks' },
    { name: 'SQL', level: 'Beginner', duration: '2 weeks' },
    { name: 'Excel', level: 'Beginner', duration: '2 weeks' },
    { name: 'Statistics', level: 'Intermediate', duration: '3 weeks' },
    { name: 'Data Visualization', level: 'Intermediate', duration: '3 weeks' },
  ],
  'UI/UX Designer': [
    { name: 'Design Principles', level: 'Beginner', duration: '2 weeks' },
    { name: 'Figma', level: 'Beginner', duration: '3 weeks' },
    { name: 'Wireframing', level: 'Intermediate', duration: '2 weeks' },
    { name: 'Prototyping', level: 'Intermediate', duration: '3 weeks' },
  ],
  'Digital Marketing Specialist': [
    { name: 'SEO Fundamentals', level: 'Beginner', duration: '2 weeks' },
    { name: 'Content Marketing', level: 'Beginner', duration: '2 weeks' },
    { name: 'Social Media Marketing', level: 'Beginner', duration: '3 weeks' },
    { name: 'Analytics', level: 'Intermediate', duration: '3 weeks' },
  ],
  'Financial Analyst': [
    { name: 'Financial Accounting', level: 'Beginner', duration: '3 weeks' },
    { name: 'Excel', level: 'Beginner', duration: '2 weeks' },
    { name: 'Financial Modelling', level: 'Intermediate', duration: '4 weeks' },
  ],
  'Teacher / Educator': [
    { name: 'Communication Skills', level: 'Beginner', duration: '2 weeks' },
    { name: 'Lesson Planning', level: 'Beginner', duration: '2 weeks' },
    { name: 'Classroom Management', level: 'Intermediate', duration: '3 weeks' },
  ],
  'Healthcare Professional': [
    { name: 'Healthcare Fundamentals', level: 'Beginner', duration: '4 weeks' },
    { name: 'Communication Skills', level: 'Beginner', duration: '2 weeks' },
    { name: 'Patient Care', level: 'Intermediate', duration: '4 weeks' },
  ],
};

export default function SkillDevelopmentScreen({ navigation, route }) {
  const career = route?.params?.career || 'Software Developer';

  const skills = skillData[career] || skillData['Software Developer'];

  const [completedSkills, setCompletedSkills] = useState([]);

  const toggleSkill = (skillName) => {
    setCompletedSkills((previous) =>
      previous.includes(skillName)
        ? previous.filter((item) => item !== skillName)
        : [...previous, skillName]
    );
  };

  const progress = Math.round(
    (completedSkills.length / skills.length) * 100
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

        <Text style={styles.heading}>Skill Development</Text>
        <Text style={styles.subtitle}>
          Build the skills needed to move closer to your career goals.
        </Text>

        <View style={styles.careerCard}>
          <Text style={styles.cardLabel}>YOUR SELECTED CAREER</Text>
          <Text style={styles.careerTitle}>{career}</Text>
          <Text style={styles.careerDescription}>
            Follow this skill list to prepare for your career.
          </Text>
        </View>

        <View style={styles.progressCard}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressTitle}>Your Skill Progress</Text>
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
            {completedSkills.length} of {skills.length} skills completed
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Skills to Learn</Text>

        {skills.map((skill, index) => {
          const completed = completedSkills.includes(skill.name);

          return (
            <View key={skill.name} style={styles.skillCard}>
              <View style={styles.skillHeader}>
                <View style={styles.numberCircle}>
                  <Text style={styles.numberText}>{index + 1}</Text>
                </View>

                <View style={styles.skillInfo}>
                  <Text style={styles.skillName}>{skill.name}</Text>
                  <Text style={styles.skillDetails}>
                    {skill.level} · {skill.duration}
                  </Text>
                </View>
              </View>

              <Pressable
                style={[
                  styles.completeButton,
                  completed && styles.completedButton,
                ]}
                onPress={() => toggleSkill(skill.name)}
              >
                <Text
                  style={[
                    styles.completeButtonText,
                    completed && styles.completedButtonText,
                  ]}
                >
                  {completed ? 'Completed ✓' : 'Mark as Completed'}
                </Text>
              </Pressable>
            </View>
          );
        })}

        <Pressable
          style={styles.roadmapButton}
          onPress={() => navigation.navigate('LearningRoadmap', { career })}
        >
          <Text style={styles.roadmapButtonText}>
            View Learning Roadmap →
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
  cardLabel: {
    color: '#E9DDF1',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
  },
  careerTitle: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: '800',
    marginTop: 10,
  },
  careerDescription: {
    color: '#E9DDF1',
    fontSize: 12,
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
    marginBottom: 13,
  },
  skillCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#F0EAF2',
  },
  skillHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  numberCircle: {
    width: 34,
    height: 34,
    borderRadius: 12,
    backgroundColor: '#F1E8F7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  numberText: {
    color: PURPLE,
    fontWeight: '800',
  },
  skillInfo: {
    flex: 1,
    marginLeft: 12,
  },
  skillName: {
    color: INK,
    fontSize: 13,
    fontWeight: '700',
  },
  skillDetails: {
    color: '#8C7B96',
    fontSize: 11,
    marginTop: 5,
  },
  completeButton: {
    backgroundColor: '#F1E8F7',
    padding: 11,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 14,
  },
  completedButton: {
    backgroundColor: '#E9F5EE',
  },
  completeButtonText: {
    color: PURPLE,
    fontSize: 11,
    fontWeight: '700',
  },
  completedButtonText: {
    color: '#397A50',
  },
  roadmapButton: {
    backgroundColor: PURPLE,
    padding: 15,
    borderRadius: 13,
    alignItems: 'center',
    marginTop: 10,
  },
  roadmapButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
});
