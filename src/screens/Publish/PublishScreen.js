import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Title, Card, Button, ActivityIndicator, Paragraph } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { articleService } from '../../services/articleService';
import { publishService } from '../../services/publishService';
import { PLATFORM_COLORS, PLATFORM_ICONS } from '../../config/constants';

const PublishScreen = ({ route, navigation }) => {
  const articleId = route.params?.articleId;
  const [articles, setArticles] = useState([]);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [publishing, setPublishing] = useState({});

  const platforms = [
    { id: 'medium', name: 'Medium', service: publishService.publishToMedium },
    { id: 'devto', name: 'Dev.to', service: publishService.publishToDevTo },
    { id: 'hashnode', name: 'Hashnode', service: publishService.publishToHashnode },
    { id: 'linkedin', name: 'LinkedIn', service: publishService.publishToLinkedIn },
    { id: 'wordpress', name: 'WordPress', service: publishService.publishToWordPress },
    { id: 'blogger', name: 'Blogger', service: publishService.publishToBlogger },
    { id: 'tumblr', name: 'Tumblr', service: publishService.publishToTumblr },
  ];

  useEffect(() => {
    loadArticles();
  }, []);

  useEffect(() => {
    if (articleId && articles.length > 0) {
      const article = articles.find(a => a.articleId === articleId);
      setSelectedArticle(article);
    }
  }, [articleId, articles]);

  const loadArticles = async () => {
    try {
      const data = await articleService.getAllArticles();
      setArticles(data);
      if (!articleId && data.length > 0) {
        setSelectedArticle(data[0]);
      }
    } catch (error) {
      console.error('Error loading articles:', error);
      Alert.alert('Error', 'Failed to load articles');
    } finally {
      setLoading(false);
    }
  };

  const handlePublish = async (platform) => {
    if (!selectedArticle) {
      Alert.alert('Error', 'Please select an article to publish');
      return;
    }

    setPublishing({ ...publishing, [platform.id]: true });

    try {
      await platform.service(selectedArticle.articleId);
      Alert.alert('Success', `Article published to ${platform.name} successfully!`);
      
      // Reload article to update publish status
      const updatedArticle = await articleService.getArticle(selectedArticle.articleId);
      setSelectedArticle(updatedArticle);
      
      // Update articles list
      setArticles(prevArticles =>
        prevArticles.map(a => a.articleId === updatedArticle.articleId ? updatedArticle : a)
      );
    } catch (error) {
      console.error(`Error publishing to ${platform.name}:`, error);
      Alert.alert(
        'Error',
        error.response?.data?.message || `Failed to publish to ${platform.name}`
      );
    } finally {
      setPublishing({ ...publishing, [platform.id]: false });
    }
  };

  const isPublished = (platformId) => {
    if (!selectedArticle) return false;
    
    const statusMap = {
      medium: selectedArticle.publishedToMedium,
      devto: selectedArticle.publishedToDevTo,
      hashnode: selectedArticle.publishedToHashnode,
      linkedin: selectedArticle.publishedToLinkedIn,
      wordpress: selectedArticle.publishedToWordPress,
      blogger: selectedArticle.publishedToBlogger,
      tumblr: selectedArticle.publishedToTumblr,
    };

    return statusMap[platformId];
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (articles.length === 0) {
    return (
      <View style={styles.centerContainer}>
        <MaterialCommunityIcons name="file-document-outline" size={64} color="#ccc" />
        <Paragraph style={styles.emptyText}>No articles to publish</Paragraph>
        <Button
          mode="contained"
          onPress={() => navigation.navigate('Articles', { screen: 'CreateArticle' })}
          style={styles.createButton}
        >
          Create Article
        </Button>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Title style={styles.pageTitle}>Publish Article</Title>

        <Card style={styles.articleCard}>
          <Card.Content>
            <Title numberOfLines={2}>{selectedArticle?.title || 'Select an article'}</Title>
            {selectedArticle && (
              <Paragraph numberOfLines={3} style={styles.summary}>
                {selectedArticle.summary || selectedArticle.content.substring(0, 150)}
              </Paragraph>
            )}
          </Card.Content>
          <Card.Actions>
            <Button onPress={() => navigation.navigate('Articles')}>
              Change Article
            </Button>
          </Card.Actions>
        </Card>

        <Title style={styles.sectionTitle}>Select Platform</Title>

        {platforms.map((platform) => {
          const published = isPublished(platform.id);
          const isPublishingThis = publishing[platform.id];

          return (
            <Card key={platform.id} style={styles.platformCard}>
              <Card.Content>
                <View style={styles.platformHeader}>
                  <View style={styles.platformInfo}>
                    <MaterialCommunityIcons
                      name={PLATFORM_ICONS[platform.id] || 'web'}
                      size={32}
                      color={PLATFORM_COLORS[platform.id] || '#000'}
                    />
                    <Title style={styles.platformName}>{platform.name}</Title>
                  </View>
                  
                  {published && (
                    <View style={styles.publishedBadge}>
                      <MaterialCommunityIcons name="check-circle" size={20} color="#4CAF50" />
                      <Paragraph style={styles.publishedText}>Published</Paragraph>
                    </View>
                  )}
                </View>
              </Card.Content>
              <Card.Actions>
                <Button
                  mode={published ? 'outlined' : 'contained'}
                  onPress={() => handlePublish(platform)}
                  loading={isPublishingThis}
                  disabled={isPublishingThis}
                  icon={published ? 'refresh' : 'publish'}
                >
                  {published ? 'Republish' : 'Publish'}
                </Button>
              </Card.Actions>
            </Card>
          );
        })}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  content: {
    padding: 16,
  },
  pageTitle: {
    fontSize: 24,
    marginBottom: 16,
  },
  articleCard: {
    marginBottom: 24,
    elevation: 2,
  },
  summary: {
    marginTop: 8,
    color: '#666',
  },
  sectionTitle: {
    fontSize: 20,
    marginBottom: 12,
  },
  platformCard: {
    marginBottom: 12,
    elevation: 2,
  },
  platformHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  platformInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  platformName: {
    marginLeft: 12,
    fontSize: 18,
  },
  publishedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  publishedText: {
    marginLeft: 4,
    color: '#4CAF50',
    fontWeight: 'bold',
  },
  emptyText: {
    marginTop: 16,
    marginBottom: 24,
    color: '#999',
  },
  createButton: {
    marginTop: 8,
  },
});

export default PublishScreen;
