import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Paragraph } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const EmptyState = ({ icon = 'inbox', message = 'No items found', iconSize = 64 }) => {
  return (
    <View style={styles.container}>
      <MaterialCommunityIcons name={icon} size={iconSize} color="#ccc" />
      <Paragraph style={styles.message}>{message}</Paragraph>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  message: {
    marginTop: 16,
    color: '#999',
    textAlign: 'center',
  },
});

export default EmptyState;
