import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { List, Switch, Title } from 'react-native-paper';

const SettingsScreen = () => {
  const [notifications, setNotifications] = React.useState(true);
  const [autoSave, setAutoSave] = React.useState(true);
  const [darkMode, setDarkMode] = React.useState(false);

  return (
    <ScrollView style={styles.container}>
      <List.Section>
        <List.Subheader>General</List.Subheader>
        
        <List.Item
          title="Notifications"
          description="Enable push notifications"
          right={() => (
            <Switch
              value={notifications}
              onValueChange={setNotifications}
            />
          )}
        />

        <List.Item
          title="Auto-save Drafts"
          description="Automatically save article drafts"
          right={() => (
            <Switch
              value={autoSave}
              onValueChange={setAutoSave}
            />
          )}
        />

        <List.Item
          title="Dark Mode"
          description="Use dark theme"
          right={() => (
            <Switch
              value={darkMode}
              onValueChange={setDarkMode}
            />
          )}
        />
      </List.Section>

      <List.Section>
        <List.Subheader>Editor</List.Subheader>
        
        <List.Item
          title="Default Format"
          description="Markdown"
          left={props => <List.Icon {...props} icon="format-text" />}
        />

        <List.Item
          title="Preview Mode"
          description="Show live preview while editing"
          right={() => <Switch value={true} />}
        />
      </List.Section>

      <List.Section>
        <List.Subheader>Privacy</List.Subheader>
        
        <List.Item
          title="Analytics"
          description="Help improve the app"
          right={() => <Switch value={true} />}
        />
      </List.Section>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
});

export default SettingsScreen;
