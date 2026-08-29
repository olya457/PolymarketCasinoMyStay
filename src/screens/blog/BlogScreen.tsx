import React, {useMemo, useState} from 'react';
import {ImageBackground, Pressable, StyleSheet, Text, View} from 'react-native';
import {Screen} from '../../components/Screen';
import {useApp} from '../../contexts/AppContext';
import {FadeInView} from '../../components/FadeInView';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../navigation/MainNavigation';
import {ActionIcon} from '../../components/Icons';
import {theme} from '../../theme/theme';
import {moderateScale, scale, verticalScale} from '../../utils/layout';

export function BlogScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const {catalogs, favorites, toggleFavorite, sharePost} = useApp();
  const filters = ['All', 'Hotel News', 'Local Attractions', 'Dining', 'Wellness'];
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>('All');
  const featured = catalogs.blogPosts[0];
  const filteredPosts = useMemo(() => {
    const posts = catalogs.blogPosts.slice(1);

    if (activeFilter === 'All') {
      return posts;
    }

    return posts.filter(post => post.category === activeFilter);
  }, [activeFilter, catalogs.blogPosts]);

  return (
    <Screen>
      <FadeInView delay={80}>
        <Text style={styles.title}>Hotel Blog</Text>
        <Text style={styles.subtitle}>Stories, guides, and insider knowledge</Text>
      </FadeInView>
      <FadeInView delay={120}>
        <Pressable onPress={() => navigation.navigate('BlogDetails', {postId: featured.id})}>
          <ImageBackground source={featured.image} style={styles.featured} imageStyle={styles.featuredImage}>
            <View style={styles.featuredTop}>
              <View style={styles.badge}><Text style={styles.badgeText}>Featured</Text></View>
              <Text style={styles.readTime}>{featured.readTime}</Text>
            </View>
            <View>
              <Text style={styles.featuredTitle}>{featured.title}</Text>
              <Text style={styles.featuredMeta}>Editorial Team · {featured.date}</Text>
            </View>
          </ImageBackground>
        </Pressable>
      </FadeInView>
      <FadeInView delay={160}>
        <View style={styles.filters}>
          {filters.map(item => (
            <Pressable
              key={item}
              onPress={() => setActiveFilter(item)}
              style={[styles.filterChip, activeFilter === item && styles.filterActive]}>
              <Text style={[styles.filterText, activeFilter === item && styles.filterTextActive]}>{item}</Text>
            </Pressable>
          ))}
        </View>
      </FadeInView>
      <FadeInView delay={200}>
        {filteredPosts.map(post => {
          const active = favorites.includes(post.id);
          return (
            <Pressable key={post.id} style={styles.postCard} onPress={() => navigation.navigate('BlogDetails', {postId: post.id})}>
              <ImageBackground source={post.image} style={styles.postImage} imageStyle={styles.postImageStyle}>
                <View style={styles.postImageTop}>
                  <View style={styles.categoryBadge}><Text style={styles.categoryText}>{post.category}</Text></View>
                  <View style={styles.iconRow}>
                    <Pressable
                      onPress={event => {
                        event.stopPropagation();
                        toggleFavorite(post.id);
                      }}
                      style={styles.iconButton}>
                      <ActionIcon name="bookmark" color={active ? '#d8a826' : '#ffffff'} />
                    </Pressable>
                    <Pressable
                      onPress={event => {
                        event.stopPropagation();
                        void sharePost(post.id);
                      }}
                      style={styles.iconButton}>
                      <ActionIcon name="share" color="#ffffff" />
                    </Pressable>
                  </View>
                </View>
              </ImageBackground>
              <View style={styles.postBody}>
                <Text style={styles.postTitle}>{post.title}</Text>
                <Text style={styles.postExcerpt}>{post.excerpt}</Text>
                <Text style={styles.postMeta}>{post.date} · {post.readTime}</Text>
              </View>
            </Pressable>
          );
        })}
      </FadeInView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {color: '#fff', fontSize: moderateScale(28), fontWeight: '800'},
  subtitle: {color: '#7f8c9d', marginTop: verticalScale(6)},
  featured: {height: verticalScale(220), borderRadius: 24, overflow: 'hidden', padding: scale(16), justifyContent: 'space-between'},
  featuredImage: {borderRadius: 24},
  featuredTop: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'},
  badge: {backgroundColor: theme.colors.blue, borderRadius: 999, paddingHorizontal: scale(14), paddingVertical: verticalScale(9)},
  badgeText: {color: '#fff', fontWeight: '800', fontSize: moderateScale(12)},
  readTime: {color: '#dfe7f4', fontSize: moderateScale(12)},
  featuredTitle: {color: '#fff', fontSize: moderateScale(26), fontWeight: '800', lineHeight: moderateScale(34)},
  featuredMeta: {color: '#d1d8e6', marginTop: verticalScale(8)},
  filters: {flexDirection: 'row', gap: scale(8)},
  filterChip: {backgroundColor: '#121b2b', paddingHorizontal: scale(14), paddingVertical: verticalScale(10), borderRadius: 999, borderWidth: 1, borderColor: theme.colors.line},
  filterActive: {backgroundColor: theme.colors.blue},
  filterText: {color: '#b6c2d3', fontWeight: '600', fontSize: moderateScale(12)},
  filterTextActive: {color: '#fff'},
  postCard: {backgroundColor: '#121b2b', borderRadius: 22, overflow: 'hidden', borderWidth: 1, borderColor: theme.colors.line, marginTop: verticalScale(10)},
  postImage: {height: verticalScale(170), padding: scale(12), justifyContent: 'space-between'},
  postImageStyle: {borderTopLeftRadius: 22, borderTopRightRadius: 22},
  postImageTop: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'},
  categoryBadge: {backgroundColor: 'rgba(216,168,38,0.92)', borderRadius: 999, paddingHorizontal: scale(10), paddingVertical: verticalScale(7)},
  categoryText: {color: '#312605', fontWeight: '700', fontSize: moderateScale(11)},
  iconRow: {flexDirection: 'row', gap: scale(8)},
  iconButton: {backgroundColor: 'rgba(9,12,20,0.45)', borderRadius: 14, padding: scale(6)},
  postBody: {padding: scale(14)},
  postTitle: {color: '#fff', fontSize: moderateScale(24), fontWeight: '800'},
  postExcerpt: {color: '#9aa6b8', lineHeight: moderateScale(22), marginTop: verticalScale(8)},
  postMeta: {color: '#7b879e', marginTop: verticalScale(10), fontSize: moderateScale(12)},
});
