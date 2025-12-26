import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Title, Paragraph, Button, Card, Chip, ActivityIndicator } from 'react-native-paper';
import { articleService } from '../../services/articleService';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Markdown from 'react-native-markdown-display';

const ArticleDetailScreen = ({ route, navigation }) => {
  const { articleId } = route.params;
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadArticle();
  }, [articleId]);

  const loadArticle = async () => {
    try {
      setLoading(true);
      const data = await articleService.getArticle(articleId);
      setArticle(data);
    } catch (error) {
      console.error('Error loading article:', error);
      Alert.alert('Error', 'Failed to load article');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Article',
      'Are you sure you want to delete this article?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await articleService.deleteArticle(articleId);
              navigation.goBack();
            } catch (error) {
              Alert.alert('Error', 'Failed to delete article');
            }
          },
        },
      ]
    );
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!article) {
    return (
      <View style={styles.centerContainer}>
        <Paragraph>Article not found</Paragraph>
      </View>
    );
  }

  const publishedPlatforms = [
    article.publishedToMedium && { name: 'Medium', icon: 'medium' },
    article.publishedToDevTo && { name: 'Dev.to', icon: 'dev-to' },
    article.publishedToHashnode && { name: 'Hashnode', icon: 'hexagon-multiple' },
    article.publishedToLinkedIn && { name: 'LinkedIn', icon: 'linkedin' },
    article.publishedToWordPress && { name: 'WordPress', icon: 'wordpress' },
    article.publishedToBlogger && { name: 'Blogger', icon: 'blogger' },
    article.publishedToTumblr && { name: 'Tumblr', icon: 'tumblr' },
  ].filter(Boolean);

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <Card style={styles.card}>
          <Card.Content>
            <Title style={styles.title}>{article.title}</Title>

            {article.tags && (
              <View style={styles.tagsContainer}>
                {article.tags.split(',').map((tag, index) => (
                  <Chip key={index} mode="outlined" style={styles.tag}>
                    {tag.trim()}
                  </Chip>
                ))}
              </View>
            )}

            {publishedPlatforms.length > 0 && (
              <View style={styles.platformsSection}>
                <Paragraph style={styles.sectionTitle}>Published on:</Paragraph>
                <View style={styles.platformsList}>
                  {publishedPlatforms.map((platform, index) => (
                    <Chip
                      key={index}
                      icon={() => <MaterialCommunityIcons name={platform.icon} size={16} />}
                      style={styles.platformChip}
                    >
                      {platform.name}
                    </Chip>
                  ))}
                </View>
              </View>
            )}

            <View style={styles.contentSection}>
              <Markdown>{article.content}</Markdown>
            </View>

            <Paragraph style={styles.metadata}>
              Created: {new Date(article.createdAt).toLocaleString()}
            </Paragraph>
          </Card.Content>
        </Card>
      </ScrollView>

      <View style={styles.actionsContainer}>
        <Button
          mode="contained"
          icon="pencil"
          onPress={() => navigation.navigate('EditArticle', { articleId: article.articleId })}
          style={styles.actionButton}
        >
          Edit
        </Button>
        <Button
          mode="outlined"
          icon="publish"
          onPress={() => navigation.navigate('Publish', { articleId: article.articleId })}
          style={styles.actionButton}
        >
          Publish
        </Button>
        <Button
          mode="outlined"
          icon="delete"
          onPress={handleDelete}
          style={styles.actionButton}
          textColor="#B00020"
        >
          Delete
        </Button>
      </View>
    </View>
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
  },
  scrollView: {
    flex: 1,
  },
  card: {
    margin: 16,
  },
  title: {
    fontSize: 24,
    marginBottom: 16,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 16,
  },
  tag: {
    marginRight: 8,
    marginBottom: 8,
  },
  platformsSection: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontWeight: 'bold',
    marginBottom: 8,
  },
  platformsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  platformChip: {
    marginRight: 8,
    marginBottom: 8,
  },
  contentSection: {
    marginVertical: 16,
  },
  metadata: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  actionsContainer: {
    flexDirection: 'row',
    padding: 16,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  actionButton: {
    flex: 1,
    marginHorizontal: 4,
  },
});

export default ArticleDetailScreen;
