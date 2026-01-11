import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal, FlatList, Button } from 'react-native';
import { useEnvironment } from '../context/EnvironmentContext';
import { ChevronDown, Plus } from 'lucide-react-native';

export const EnvironmentSwitcher = () => {
  const { environments, currentEnvironment, setCurrentEnvironment, createEnvironment } = useEnvironment();
  const [modalVisible, setModalVisible] = useState(false);

  const handleSelect = (env: any) => {
    setCurrentEnvironment(env);
    setModalVisible(false);
  };

  const handleCreate = () => {
    // For now, just a dummy create
    createEnvironment(`Env ${environments.length + 1}`, 'IC');
    setModalVisible(false);
  };

  return (
    <View>
      <TouchableOpacity 
        style={styles.selector} 
        onPress={() => setModalVisible(true)}
        testID="envSelector"
      >
        <Text style={styles.selectorText}>{currentEnvironment?.name || 'Select Environment'}</Text>
        <ChevronDown size={20} color="#666" />
      </TouchableOpacity>

      <Modal visible={modalVisible} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Switch Environment</Text>
            <FlatList
              data={environments}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <TouchableOpacity 
                  style={[
                    styles.envItem, 
                    item.id === currentEnvironment?.id && styles.selectedEnvItem
                  ]} 
                  onPress={() => handleSelect(item)}
                  testID={`envItem-${item.name}`}
                >
                  <Text style={styles.envName}>{item.name}</Text>
                  <Text style={styles.envRole}>{item.roleTemplate}</Text>
                </TouchableOpacity>
              )}
            />
            <TouchableOpacity 
              style={styles.addButton} 
              onPress={handleCreate}
              testID="addNewEnvButton"
            >
              <Plus size={20} color="#fff" />
              <Text style={styles.addButtonText}>New Environment</Text>
            </TouchableOpacity>
            <Button title="Close" onPress={() => setModalVisible(false)} />
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  selector: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  selectorText: {
    fontSize: 16,
    fontWeight: '500',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    maxHeight: '80%',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  envItem: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  selectedEnvItem: {
    backgroundColor: '#f0f7ff',
  },
  envName: {
    fontSize: 16,
    fontWeight: '600',
  },
  envRole: {
    fontSize: 12,
    color: '#888',
  },
  addButton: {
    flexDirection: 'row',
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
    marginBottom: 10,
  },
  addButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    marginLeft: 10,
  }
});