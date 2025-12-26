import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Card, Title, Paragraph } from 'react-native-paper';

const ArticleCard = ({ article, onPress }) => {
  return (
    <Card style={styles.card} onPress={onPress}>
      <Card.Content>
        <Title numberOfLines={2}>{article.title}</Title>
        <Paragraph numberOfLines={3} style={styles.summary}>
          {article.content ? article.content.substring(0, 150) : 'No content available'}
        </Paragraph>
        <Paragraph style={styles.date}>
          {article.createdAt ? new Date(article.createdAt).toLocaleDateString() : 'Unknown date'}
        </Paragraph>
      </Card.Content>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: 12,
    elevation: 2,
  },
  summary: {
    marginTop: 8,
    color: '#666',
  },
  date: {
    marginTop: 8,
    fontSize: 12,
    color: '#999',
  },
});

export default ArticleCard;
