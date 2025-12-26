import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { List, Avatar, Title, Paragraph, Divider, Button } from 'react-native-paper';
import { useAuth } from '../../context/AuthContext';

const ProfileScreen = ({ navigation }) => {
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Avatar.Text
          size={80}
          label={user?.username?.[0]?.toUpperCase() || user?.email?.[0]?.toUpperCase() || 'U'}
          style={styles.avatar}
        />
        <Title style={styles.name}>{user?.username || 'User'}</Title>
        <Paragraph style={styles.email}>{user?.email}</Paragraph>
      </View>

      <Divider style={styles.divider} />

      <List.Section>
        <List.Subheader>Account</List.Subheader>
        
        <List.Item
          title="Settings"
          description="Manage your preferences"
          left={props => <List.Icon {...props} icon="cog" />}
          onPress={() => navigation.navigate('Settings')}
        />

        <List.Item
          title="Platform Connections"
          description="Configure publishing platforms"
          left={props => <List.Icon {...props} icon="link-variant" />}
          onPress={() => {/* Navigate to platforms config */}}
        />

        <List.Item
          title="Statistics"
          description="View your publishing stats"
          left={props => <List.Icon {...props} icon="chart-bar" />}
          onPress={() => {/* Navigate to stats */}}
        />
      </List.Section>

      <Divider style={styles.divider} />

      <List.Section>
        <List.Subheader>Support</List.Subheader>
        
        <List.Item
          title="Help & FAQ"
          left={props => <List.Icon {...props} icon="help-circle" />}
          onPress={() => {/* Navigate to help */}}
        />

        <List.Item
          title="About"
          left={props => <List.Icon {...props} icon="information" />}
          onPress={() => {/* Navigate to about */}}
        />
      </List.Section>

      <View style={styles.logoutContainer}>
        <Button
          mode="outlined"
          icon="logout"
          onPress={handleLogout}
          textColor="#B00020"
          style={styles.logoutButton}
        >
          Logout
        </Button>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#fff',
  },
  avatar: {
    backgroundColor: '#6200EE',
  },
  name: {
    marginTop: 12,
    fontSize: 24,
  },
  email: {
    color: '#666',
  },
  divider: {
    marginVertical: 8,
  },
  logoutContainer: {
    padding: 16,
    marginTop: 24,
  },
  logoutButton: {
    borderColor: '#B00020',
  },
});

export default ProfileScreen;
