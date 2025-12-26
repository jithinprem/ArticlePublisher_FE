import React, { useState, useEffect, useCallback } from 'react';
import { View, StyleSheet, FlatList, RefreshControl } from 'react-native';
import { FAB, Searchbar, Card, Title, Paragraph, Chip, ActivityIndicator } from 'react-native-paper';
import { articleService } from '../../services/articleService';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const ArticleListScreen = ({ navigation }) => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadArticles();
  }, []);

  const loadArticles = async () => {
    try {
      setLoading(true);
      const data = await articleService.getAllArticles();
      setArticles(data);
    } catch (error) {
      console.error('Error loading articles:', error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await loadArticles();
    setRefreshing(false);
  }, []);

  const handleSearch = async (query) => {
    setSearchQuery(query);
    if (query.trim()) {
      try {
        const results = await articleService.searchArticles(query);
        setArticles(results);
      } catch (error) {
        console.error('Search error:', error);
      }
    } else {
      loadArticles();
    }
  };

  const renderArticleItem = ({ item }) => {
    const publishedPlatforms = [
      item.publishedToMedium && 'Medium',
      item.publishedToDevTo && 'Dev.to',
      item.publishedToHashnode && 'Hashnode',
      item.publishedToLinkedIn && 'LinkedIn',
    ].filter(Boolean);

    return (
      <Card
        style={styles.card}
        onPress={() => navigation.navigate('ArticleDetail', { articleId: item.articleId })}
      >
        <Card.Content>
          <Title numberOfLines={2}>{item.title}</Title>
          <Paragraph numberOfLines={3} style={styles.summary}>
            {item.content ? item.content.substring(0, 150) : 'No content available'}
          </Paragraph>
          
          {publishedPlatforms.length > 0 && (
            <View style={styles.platformsContainer}>
              {publishedPlatforms.map((platform, index) => (
                <Chip key={index} mode="outlined" style={styles.chip} compact>
                  {platform}
                </Chip>
              ))}
            </View>
          )}

          <Paragraph style={styles.date}>
            Created: {item.createdAt ? new Date(item.createdAt).toLocaleDateString() : 'Unknown date'}
          </Paragraph>
        </Card.Content>
      </Card>
    );
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Searchbar
        placeholder="Search articles..."
        onChangeText={handleSearch}
        value={searchQuery}
        style={styles.searchbar}
      />

      <FlatList
        data={articles}
        renderItem={renderArticleItem}
        keyExtractor={(item) => item.articleId.toString()}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <MaterialCommunityIcons name="file-document-outline" size={64} color="#ccc" />
            <Paragraph style={styles.emptyText}>No articles yet</Paragraph>
          </View>
        }
      />

      <FAB
        icon="plus"
        style={styles.fab}
        onPress={() => navigation.navigate('CreateArticle')}
      />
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
  searchbar: {
    margin: 16,
    marginBottom: 8,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 80,
  },
  card: {
    marginBottom: 12,
    elevation: 2,
  },
  summary: {
    marginTop: 8,
    color: '#666',
  },
  platformsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8,
  },
  chip: {
    marginRight: 4,
    marginBottom: 4,
  },
  date: {
    marginTop: 8,
    fontSize: 12,
    color: '#999',
  },
  emptyContainer: {
    alignItems: 'center',
    marginTop: 60,
  },
  emptyText: {
    marginTop: 16,
    color: '#999',
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: '#6200EE',
  },
});

export default ArticleListScreen;
