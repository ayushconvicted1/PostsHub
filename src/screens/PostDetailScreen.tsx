import React, { useEffect, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { getPostDetails, clearCurrentPost } from '../store/slices/postsSlice';
import CommentCard from '../components/CommentCard';
import LoadingIndicator from '../components/LoadingIndicator';
import ErrorMessage from '../components/ErrorMessage';
import { RootStackParamList, Comment } from '../types';

type PostDetailScreenRouteProp = RouteProp<RootStackParamList, 'PostDetail'>;
type PostDetailScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'PostDetail'>;

interface PostDetailScreenProps {
  route: PostDetailScreenRouteProp;
  navigation: PostDetailScreenNavigationProp;
}

const PostDetailScreen = ({ route, navigation }: PostDetailScreenProps) => {
  const { postId } = route.params;
  const dispatch = useAppDispatch();
  const { currentPost, comments, loading, error } = useAppSelector((state) => state.posts);

  useEffect(() => {
    dispatch(getPostDetails(postId));

    return () => {
      dispatch(clearCurrentPost());
    };
  }, [dispatch, postId]);

  const handleRetry = useCallback(() => {
    dispatch(getPostDetails(postId));
  }, [dispatch, postId]);

  const renderComment = useCallback(
    ({ item }: { item: Comment }) => <CommentCard comment={item} />,
    []
  );

  const keyExtractor = useCallback((item: Comment) => item.id.toString(), []);

  const renderHeader = () => {
    if (!currentPost) return null;

    return (
      <View style={styles.postContainer}>
        <View style={styles.postIdBadge}>
          <Text style={styles.postIdText}>Post #{currentPost.id}</Text>
        </View>
        <Text style={styles.postTitle}>{currentPost.title}</Text>
        <Text style={styles.postBody}>{currentPost.body}</Text>
        <View style={styles.divider} />
        <Text style={styles.commentsTitle}>
          Comments ({comments.length})
        </Text>
      </View>
    );
  };

  if (loading && !currentPost) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Text style={styles.backText}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Post Details</Text>
          <View style={styles.placeholder} />
        </View>
        <LoadingIndicator message="Loading post..." />
      </SafeAreaView>
    );
  }

  if (error && !currentPost) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Text style={styles.backText}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Post Details</Text>
          <View style={styles.placeholder} />
        </View>
        <ErrorMessage message={error} onRetry={handleRetry} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Post Details</Text>
        <View style={styles.placeholder} />
      </View>
      <FlatList
        data={comments}
        renderItem={renderComment}
        keyExtractor={keyExtractor}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backText: {
    fontSize: 24,
    color: '#1F2937',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
  },
  placeholder: {
    width: 40,
  },
  listContent: {
    paddingBottom: 24,
  },
  postContainer: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    marginBottom: 12,
  },
  postIdBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#6366F1',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginBottom: 16,
  },
  postIdText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  postTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1F2937',
    lineHeight: 30,
    marginBottom: 16,
  },
  postBody: {
    fontSize: 16,
    color: '#4B5563',
    lineHeight: 26,
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginVertical: 20,
  },
  commentsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
  },
});

export default PostDetailScreen;
