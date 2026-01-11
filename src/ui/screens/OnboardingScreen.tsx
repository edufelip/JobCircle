import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, SafeAreaView } from 'react-native';
import { useEnvironment } from '../context/EnvironmentContext';
import { Briefcase, User, CheckCircle2 } from 'lucide-react-native';

export const OnboardingScreen = () => {
  const [step, setStep] = useState(1);
  const [envName, setEnvName] = useState('');
  const [roleTemplate, setRoleTemplate] = useState<'IC' | 'Manager-lite'>('IC');
  const { createEnvironment } = useEnvironment();

  const handleNext = () => {
    if (step === 1 && envName.trim()) {
      setStep(2);
    } else if (step === 2) {
      createEnvironment(envName, roleTemplate);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.progressContainer}>
          <View style={[styles.progressBar, { width: `${(step / 2) * 100}%` }]} />
        </View>

        {step === 1 ? (
          <View style={styles.stepContainer}>
            <Text style={styles.title}>Welcome to Job Circle</Text>
            <Text style={styles.subtitle}>First, let's name your work environment. You can create more later (e.g., "Main Job", "Side Project").</Text>
            
            <TextInput
              style={styles.input}
              placeholder="e.g. Acme Corp"
              value={envName}
              onChangeText={setEnvName}
              autoFocus
              testID="envNameInput"
            />
          </View>
        ) : (
          <View style={styles.stepContainer}>
            <Text style={styles.title}>Choose your role</Text>
            <Text style={styles.subtitle}>This helps us tailor the experience and daily tips for you.</Text>
            
            <TouchableOpacity 
              style={[styles.roleCard, roleTemplate === 'IC' && styles.selectedRole]} 
              onPress={() => setRoleTemplate('IC')}
              testID="role-IC"
            >
              <User size={32} color={roleTemplate === 'IC' ? '#6200EE' : '#666'} />
              <View style={styles.roleInfo}>
                <Text style={styles.roleTitle}>Individual Contributor</Text>
                <Text style={styles.roleDesc}>Focus on daily tasks, wins, and blockers.</Text>
              </View>
              {roleTemplate === 'IC' && <CheckCircle2 size={24} color="#6200EE" />}
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.roleCard, roleTemplate === 'Manager-lite' && styles.selectedRole]} 
              onPress={() => setRoleTemplate('Manager-lite')}
              testID="role-Manager"
            >
              <Briefcase size={32} color={roleTemplate === 'Manager-lite' ? '#6200EE' : '#666'} />
              <View style={styles.roleInfo}>
                <Text style={styles.roleTitle}>Manager-Lite</Text>
                <Text style={styles.roleDesc}>Focus on team impact, meetings, and coaching.</Text>
              </View>
              {roleTemplate === 'Manager-lite' && <CheckCircle2 size={24} color="#6200EE" />}
            </TouchableOpacity>
          </View>
        )}

        <TouchableOpacity 
          style={[styles.button, step === 1 && !envName.trim() && styles.buttonDisabled]} 
          onPress={handleNext}
          disabled={step === 1 && !envName.trim()}
          testID="onboardingNextButton"
        >
          <Text style={styles.buttonText}>{step === 1 ? 'Continue' : 'Get Started'}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    flex: 1,
    padding: 30,
    justifyContent: 'center',
  },
  progressContainer: {
    height: 4,
    backgroundColor: '#f0f0f0',
    borderRadius: 2,
    marginBottom: 60,
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#6200EE',
    borderRadius: 2,
  },
  stepContainer: {
    flex: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
    marginBottom: 40,
  },
  input: {
    fontSize: 20,
    borderBottomWidth: 2,
    borderBottomColor: '#6200EE',
    paddingVertical: 10,
    color: '#333',
  },
  roleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#f0f0f0',
    marginBottom: 16,
  },
  selectedRole: {
    borderColor: '#6200EE',
    backgroundColor: '#f8f4ff',
  },
  roleInfo: {
    flex: 1,
    marginLeft: 16,
  },
  roleTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  roleDesc: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  button: {
    backgroundColor: '#6200EE',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonDisabled: {
    backgroundColor: '#ccc',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  }
});
