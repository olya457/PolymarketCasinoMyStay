import React from 'react';
import {ImageBackground, Pressable, StyleSheet, Text, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../navigation/MainNavigation';
import {Screen} from '../../components/Screen';
import {useApp} from '../../contexts/AppContext';
import {ActionIcon} from '../../components/Icons';
import {theme} from '../../theme/theme';
import {moderateScale, scale, verticalScale} from '../../utils/layout';

type Props = NativeStackScreenProps<RootStackParamList, 'BlogDetails'>;

export function BlogDetailsScreen({navigation, route}: Props) {
  const {catalogs, favorites, toggleFavorite, sharePost, sharedPostId} = useApp();
  const post = catalogs.blogPosts.find(item => item.id === route.params.postId) || catalogs.blogPosts[0];
  const isFavorite = favorites.includes(post.id);

  return (
    <Screen>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()}>
          <ActionIcon name="back" color="#fff" />
        </Pressable>
        <View style={styles.actions}>
          <Pressable onPress={() => toggleFavorite(post.id)}>
            <ActionIcon name="bookmark" color={isFavorite ? '#d8a826' : '#fff'} />
          </Pressable>
          <Pressable onPress={() => void sharePost(post.id)}>
            <ActionIcon name="share" color="#fff" />
          </Pressable>
        </View>
      </View>
      <ImageBackground source={post.image} style={styles.image} imageStyle={styles.imageStyle}>
        <View style={styles.category}><Text style={styles.categoryText}>{post.category}</Text></View>
      </ImageBackground>
      <Text style={styles.title}>{post.title}</Text>
      <Text style={styles.meta}>{post.date} · {post.readTime}</Text>
      {sharedPostId === post.id ? <Text style={styles.shared}>Share action prepared for this article.</Text> : null}
      <Text style={styles.body}>{post.body}</Text>
      <Text style={styles.related}>Related Articles</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'},
  actions: {flexDirection: 'row', gap: scale(14)},
  image: {height: verticalScale(240), borderRadius: 24, overflow: 'hidden'},
  imageStyle: {borderRadius: 24},
  category: {alignSelf: 'flex-start', margin: scale(12), backgroundColor: 'rgba(216,168,38,0.92)', borderRadius: 999, paddingHorizontal: scale(10), paddingVertical: verticalScale(7)},
  categoryText: {color: '#312605', fontWeight: '700'},
  title: {color: '#fff', fontSize: moderateScale(30), fontWeight: '800', lineHeight: moderateScale(36)},
  meta: {color: '#8e9aac'},
  shared: {color: theme.colors.blue, fontWeight: '700'},
  body: {color: '#c6d0de', fontSize: moderateScale(17), lineHeight: moderateScale(31)},
  related: {color: '#fff', fontSize: moderateScale(26), fontWeight: '800', marginTop: verticalScale(8)},
});
