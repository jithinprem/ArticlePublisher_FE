import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { TextInput, Button, HelperText, Title } from 'react-native-paper';
import { articleService } from '../../services/articleService';

const CreateArticleScreen = ({ navigation }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [summary, setSummary] = useState('');
  const [tags, setTags] = useState('');
  const [coverImage, setCoverImage] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if (!title.trim()) {
      newErrors.title = 'Title is required';
    }

    if (!content.trim()) {
      newErrors.content = 'Content is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCreate = async () => {
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    try {
      const articleData = {
        title: title.trim(),
        content: content.trim(),
        summary: summary.trim() || undefined,
        tags: tags.trim() || undefined,
        coverImage: coverImage.trim() || undefined,
      };

      const newArticle = await articleService.createArticle(articleData);
      Alert.alert('Success', 'Article created successfully', [
        {
          text: 'OK',
          onPress: () => navigation.navigate('ArticleDetail', { articleId: newArticle.articleId }),
        },
      ]);
    } catch (error) {
      console.error('Error creating article:', error);
      Alert.alert('Error', 'Failed to create article. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView style={styles.scrollView}>
        <View style={styles.content}>
          <Title style={styles.pageTitle}>Create New Article</Title>

          <TextInput
            label="Title *"
            value={title}
            onChangeText={setTitle}
            mode="outlined"
            style={styles.input}
            error={!!errors.title}
          />
          {errors.title && (
            <HelperText type="error" visible={!!errors.title}>
              {errors.title}
            </HelperText>
          )}

          <TextInput
            label="Summary"
            value={summary}
            onChangeText={setSummary}
            mode="outlined"
            multiline
            numberOfLines={3}
            style={styles.input}
          />

          <TextInput
            label="Content * (Markdown supported)"
            value={content}
            onChangeText={setContent}
            mode="outlined"
            multiline
            numberOfLines={15}
            style={styles.input}
            error={!!errors.content}
          />
          {errors.content && (
            <HelperText type="error" visible={!!errors.content}>
              {errors.content}
            </HelperText>
          )}

          <TextInput
            label="Tags (comma-separated)"
            value={tags}
            onChangeText={setTags}
            mode="outlined"
            placeholder="react, javascript, tutorial"
            style={styles.input}
          />

          <TextInput
            label="Cover Image URL"
            value={coverImage}
            onChangeText={setCoverImage}
            mode="outlined"
            placeholder="https://example.com/image.jpg"
            style={styles.input}
          />

          <Button
            mode="contained"
            onPress={handleCreate}
            loading={loading}
            disabled={loading}
            style={styles.button}
          >
            Create Article
          </Button>

          <Button
            mode="outlined"
            onPress={() => navigation.goBack()}
            disabled={loading}
            style={styles.button}
          >
            Cancel
          </Button>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  pageTitle: {
    fontSize: 24,
    marginBottom: 16,
  },
  input: {
    marginBottom: 12,
  },
  button: {
    marginTop: 8,
    paddingVertical: 6,
  },
});

export default CreateArticleScreen;
