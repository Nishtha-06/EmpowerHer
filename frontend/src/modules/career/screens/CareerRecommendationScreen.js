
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

const careers = [
  {
    title: 'Software Developer',
    category: 'Technology',
    description: 'Build websites, mobile applications and software.',
    skills: 'Programming, Problem Solving, Data Structures',
  },
  {
    title: 'Data Analyst',
    category: 'Technology',
    description: 'Analyze data and find useful business insights.',
    skills: 'Python, SQL, Excel, Statistics',
  },
  {
    title: 'UI/UX Designer',
    category: 'Design',
    description: 'Design user-friendly websites and applications.',
    skills: 'Creativity, Figma, Wireframing',
  },
  {
    title: 'Digital Marketing Specialist',
    category: 'Business',
    description: 'Promote products and services through digital platforms.',
    skills: 'Communication, SEO, Social Media',
  },
  {
    title: 'Financial Analyst',
    category: 'Finance',
    description: 'Analyze financial information and support decisions.',
    skills: 'Excel, Finance, Analytical Thinking',
  },
  {
    title: 'Teacher / Educator',
    category: 'Education',
    description: 'Help others learn and develop new skills.',
    skills: 'Communication, Subject Knowledge, Patience',
  },
  {
    title: 'Healthcare Professional',
    category: 'Healthcare',
    description: 'Support people through healthcare and wellness services.',
    skills: 'Communication, Healthcare Knowledge, Empathy',
  },
];

export default function CareerRecommendationScreen({ navigation, route }) {
  const assessment = route?.params?.assessment;

  const recommendedCareers = assessment
    ? careers.filter(
        (career) =>
          career.category === assessment.interest ||
          assessment.interest === 'Other'
      )
    : careers;

  const displayedCareers =
    recommendedCareers.length > 0 ? recommendedCareers : careers;

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <Pressable onPress={() => navigation.goBack()}>
          <Text style={styles.back}>← Back</Text>
        </Pressable>

        <Text style={styles.heading}>Explore Career Paths</Text>
        <Text style={styles.subtitle}>
          Explore different career opportunities and find a path that matches your interests.
        </Text>

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>Your Career Journey</Text>
          <Text style={styles.infoDescription}>
            These career options are based on your selected interests.
            Explore the skills required for each role.
          </Text>
          {assessment?.interest ? (
            <Text style={styles.interest}>
              Your interest: {assessment.interest}
            </Text>
          ) : null}
        </View>

        {displayedCareers.map((career) => (
          <View key={career.title} style={styles.card}>
            <View style={styles.categoryTag}>
              <Text style={styles.categoryText}>{career.category}</Text>
            </View>

            <Text style={styles.cardTitle}>{career.title}</Text>
            <Text style={styles.description}>{career.description}</Text>

            <Text style={styles.skillsHeading}>Skills to develop</Text>
            <Text style={styles.skills}>{career.skills}</Text>

            <Pressable
              style={styles.button}
              onPress={() =>
                navigation.navigate('SkillDevelopment', {
                  career: career.title,
                })
              }
            >
              <Text style={styles.buttonText}>Explore Skills →</Text>
            </Pressable>
          </View>
        ))}

        <Pressable
          style={styles.roadmapButton}
          onPress={() => navigation.navigate('LearningRoadmap')}
        >
          <Text style={styles.roadmapText}>View Learning Roadmap →</Text>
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
    marginBottom: 20,
  },
  infoCard: {
    backgroundColor: '#F0E7F6',
    borderRadius: 16,
    padding: 17,
    marginBottom: 20,
  },
  infoTitle: {
    color: INK,
    fontSize: 15,
    fontWeight: '800',
  },
  infoDescription: {
    color: '#786783',
    fontSize: 12,
    lineHeight: 19,
    marginTop: 7,
  },
  interest: {
    color: PURPLE,
    fontSize: 12,
    fontWeight: '700',
    marginTop: 10,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    padding: 17,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#F0EAF2',
  },
  categoryTag: {
    backgroundColor: '#F1E8F7',
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  categoryText: {
    color: PURPLE,
    fontSize: 10,
    fontWeight: '700',
  },
  cardTitle: {
    color: INK,
    fontSize: 16,
    fontWeight: '800',
    marginTop: 12,
  },
  description: {
    color: '#8C7B96',
    fontSize: 12,
    lineHeight: 18,
    marginTop: 6,
  },
  skillsHeading: {
    color: INK,
    fontSize: 12,
    fontWeight: '700',
    marginTop: 15,
  },
  skills: {
    color: '#786783',
    fontSize: 11,
    lineHeight: 18,
    marginTop: 5,
  },
  button: {
    backgroundColor: '#F1E8F7',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 15,
  },
  buttonText: {
    color: PURPLE,
    fontSize: 12,
    fontWeight: '700',
  },
  roadmapButton: {
    backgroundColor: PURPLE,
    padding: 16,
    borderRadius: 13,
    alignItems: 'center',
    marginTop: 10,
  },
  roadmapText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
});
