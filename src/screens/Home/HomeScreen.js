import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Card, Title, Paragraph, Button } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';

const HomeScreen = ({ navigation }) => {
  const { user } = useAuth();

  const features = [
    {
      icon: 'file-document-edit',
      title: 'Create Articles',
      description: 'Write and manage your articles with markdown support',
      action: () => navigation.navigate('Articles', { screen: 'CreateArticle' }),
    },
    {
      icon: 'publish',
      title: 'Publish Everywhere',
      description: 'Share your content across multiple platforms',
      action: () => navigation.navigate('Publish'),
    },
    {
      icon: 'view-list',
      title: 'My Articles',
      description: 'View and edit your published articles',
      action: () => navigation.navigate('Articles'),
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Title style={styles.welcomeText}>Welcome back, {user?.username || user?.email}!</Title>
        <Paragraph style={styles.subtitle}>
          Manage and publish your articles to multiple platforms
        </Paragraph>
      </View>

      <View style={styles.cardsContainer}>
        {features.map((feature, index) => (
          <Card key={index} style={styles.card} onPress={feature.action}>
            <Card.Content>
              <View style={styles.cardHeader}>
                <MaterialCommunityIcons
                  name={feature.icon}
                  size={32}
                  color="#6200EE"
                />
                <Title style={styles.cardTitle}>{feature.title}</Title>
              </View>
              <Paragraph>{feature.description}</Paragraph>
            </Card.Content>
          </Card>
        ))}
      </View>

      <View style={styles.statsContainer}>
        <Card style={styles.statsCard}>
          <Card.Content>
            <Title>Quick Stats</Title>
            <Paragraph>View your publishing statistics and activity</Paragraph>
            <Button mode="outlined" style={styles.statsButton}>
              View Stats
            </Button>
          </Card.Content>
        </Card>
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
    padding: 20,
    backgroundColor: '#fff',
    marginBottom: 16,
  },
  welcomeText: {
    fontSize: 24,
    marginBottom: 8,
  },
  subtitle: {
    color: '#666',
  },
  cardsContainer: {
    paddingHorizontal: 16,
  },
  card: {
    marginBottom: 16,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  cardTitle: {
    marginLeft: 12,
    fontSize: 18,
  },
  statsContainer: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  statsCard: {
    elevation: 2,
  },
  statsButton: {
    marginTop: 12,
  },
});

export default HomeScreen;
