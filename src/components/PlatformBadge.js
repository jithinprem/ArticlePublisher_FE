import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Card, Chip } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { PLATFORM_COLORS, PLATFORM_ICONS } from '../config/constants';

const PlatformBadge = ({ platform, published = false, onPress, style }) => {
  const platformKey = platform.toLowerCase();
  const icon = PLATFORM_ICONS[platformKey] || 'web';
  const color = PLATFORM_COLORS[platformKey] || '#000';

  return (
    <Chip
      mode={published ? 'flat' : 'outlined'}
      selected={published}
      icon={() => <MaterialCommunityIcons name={icon} size={16} color={published ? '#fff' : color} />}
      onPress={onPress}
      style={[
        styles.chip,
        published && { backgroundColor: color },
        style,
      ]}
      textStyle={published && { color: '#fff' }}
    >
      {platform}
    </Chip>
  );
};

const styles = StyleSheet.create({
  chip: {
    marginRight: 8,
    marginBottom: 8,
  },
});

export default PlatformBadge;
