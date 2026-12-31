
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const PURPLE = '#6C3B9C';
const INK = '#38214F';

const educationOptions = [
  'School Student',
  'Diploma',
  'Undergraduate',
  'Postgraduate',
  'Other',
];

const interestOptions = [
  'Technology',
  'Business',
  'Design',
  'Healthcare',
  'Education',
  'Finance',
  'Other',
];

export default function CareerAssessmentScreen({ navigation }) {
  const [education, setEducation] = useState('');
  const [interest, setInterest] = useState('');
  const [skills, setSkills] = useState('');
  const [goal, setGoal] = useState('');
  const [time, setTime] = useState('');

  const handleSubmit = () => {
    if (!education || !interest || !goal || !time) {
      alert('Please complete all required fields.');
      return;
    }

    navigation.navigate('CareerPaths', {
      assessment: {
        education,
        interest,
        skills,
        goal,
        time,
      },
    });
  };

  const OptionButton = ({ label, selected, onPress }) => (
    <Pressable
      onPress={onPress}
      style={[
        styles.option,
        selected && styles.selectedOption,
      ]}
    >
      <Text
        style={[
          styles.optionText,
          selected && styles.selectedOptionText,
        ]}
      >
        {label}
      </Text>
    </Pressable>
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

        <Text style={styles.heading}>Career Assessment</Text>
        <Text style={styles.subtitle}>
          Tell us about yourself so we can help you plan your career journey.
        </Text>

        <Text style={styles.label}>1. What is your education level? *</Text>
        <View style={styles.optionsContainer}>
          {educationOptions.map((item) => (
            <OptionButton
              key={item}
              label={item}
              selected={education === item}
              onPress={() => setEducation(item)}
            />
          ))}
        </View>

        <Text style={styles.label}>2. What field interests you? *</Text>
        <View style={styles.optionsContainer}>
          {interestOptions.map((item) => (
            <OptionButton
              key={item}
              label={item}
              selected={interest === item}
              onPress={() => setInterest(item)}
            />
          ))}
        </View>

        <Text style={styles.label}>3. What skills do you currently have?</Text>
        <TextInput
          style={styles.input}
          placeholder="Example: Communication, Python, Design"
          placeholderTextColor="#A99BB1"
          value={skills}
          onChangeText={setSkills}
          multiline
        />

        <Text style={styles.label}>4. What is your career goal? *</Text>
        <TextInput
          style={styles.input}
          placeholder="Example: Become a software developer"
          placeholderTextColor="#A99BB1"
          value={goal}
          onChangeText={setGoal}
        />

        <Text style={styles.label}>5. How much time can you learn daily? *</Text>
        <View style={styles.optionsContainer}>
          {['30 minutes', '1 hour', '2 hours', '3+ hours'].map((item) => (
            <OptionButton
              key={item}
              label={item}
              selected={time === item}
              onPress={() => setTime(item)}
            />
          ))}
        </View>

        <Pressable
          style={styles.submitButton}
          onPress={handleSubmit}
        >
          <Text style={styles.submitText}>Submit Assessment →</Text>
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
    marginBottom: 25,
  },
  label: {
    color: INK,
    fontSize: 14,
    fontWeight: '700',
    marginTop: 20,
    marginBottom: 12,
  },
  optionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  option: {
    paddingVertical: 11,
    paddingHorizontal: 15,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E9DDF1',
  },
  selectedOption: {
    backgroundColor: '#E9DDF1',
    borderColor: PURPLE,
  },
  optionText: {
    color: '#786783',
    fontSize: 12,
    fontWeight: '600',
  },
  selectedOptionText: {
    color: PURPLE,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E9DDF1',
    borderRadius: 12,
    padding: 14,
    color: INK,
    fontSize: 13,
    minHeight: 48,
    textAlignVertical: 'top',
  },
  submitButton: {
    backgroundColor: PURPLE,
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 30,
  },
  submitText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
});
