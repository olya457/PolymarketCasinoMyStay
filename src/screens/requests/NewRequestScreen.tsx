import React, {useMemo, useState} from 'react';
import {Pressable, StyleSheet, Text, TextInput, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../navigation/MainNavigation';
import {Screen} from '../../components/Screen';
import {useApp} from '../../contexts/AppContext';
import {theme} from '../../theme/theme';
import {isSmallScreen, moderateScale, scale, verticalScale} from '../../utils/layout';

type Props = NativeStackScreenProps<RootStackParamList, 'NewRequest'>;

export function NewRequestScreen({navigation, route}: Props) {
  const {catalogs, roomNumber, createRequest} = useApp();
  const [categoryId, setCategoryId] = useState(
    routeCategory(route.params?.preselectedCategoryId, catalogs.requestCategories[2].id),
  );
  const [room, setRoom] = useState(roomNumber);
  const [description, setDescription] = useState('');
  const selectedCategory = useMemo(
    () => catalogs.requestCategories.find(category => category.id === categoryId) || catalogs.requestCategories[0],
    [catalogs.requestCategories, categoryId],
  );
  const canSubmit = room.trim().length > 0 && description.trim().length > 2;

  const submit = () => {
    if (!canSubmit) {
      return;
    }
    const item = createRequest({
      categoryId,
      roomNumber: room,
      description,
    });
    navigation.replace('RequestSuccess', {requestId: item.id});
  };

  return (
    <Screen>
      <Pressable onPress={() => navigation.goBack()}>
        <Text style={styles.back}>← Back</Text>
      </Pressable>
      <Text style={styles.title}>New Request</Text>
      <Text style={styles.subtitle}>Select a service category and describe your needs</Text>
      <Text style={styles.label}>Service Category</Text>
      <View style={styles.grid}>
        {catalogs.requestCategories.map(category => (
          <Pressable
            key={category.id}
            style={[
              styles.categoryCard,
              category.id === categoryId && {
                borderColor: '#d8a826',
                backgroundColor: 'rgba(216,168,38,0.1)',
              },
            ]}
            onPress={() => setCategoryId(category.id)}>
            <View style={styles.categoryHeader}>
              <Text style={styles.categoryEmoji}>{category.emoji}</Text>
              {category.id === categoryId ? (
                <View style={styles.selectedBadge}>
                  <Text style={styles.selectedBadgeText}>Selected</Text>
                </View>
              ) : null}
            </View>
            <Text style={styles.categoryTitle}>{category.title}</Text>
            <Text style={styles.categorySubtitle}>{category.subtitle}</Text>
          </Pressable>
        ))}
      </View>
      <View style={styles.selectionCard}>
        <Text style={styles.selectionLabel}>Selected Service</Text>
        <Text style={styles.selectionTitle}>
          {selectedCategory.emoji} {selectedCategory.title}
        </Text>
        <Text style={styles.selectionSubtitle}>{selectedCategory.subtitle}</Text>
      </View>
      <Text style={styles.label}>Room Number</Text>
      <TextInput value={room} onChangeText={setRoom} style={styles.input} placeholder="2847" placeholderTextColor="#68788f" />
      <Text style={styles.label}>Description</Text>
      <TextInput
        value={description}
        onChangeText={setDescription}
        style={[styles.input, styles.textArea]}
        placeholder="Describe your request in detail..."
        placeholderTextColor="#68788f"
        multiline
      />
      <View style={styles.helperRow}>
        {[
          'Need extra pillows',
          'Room cleaning at 8 PM',
          'Mini bar refill',
        ].map(hint => (
          <Pressable key={hint} style={styles.helperChip} onPress={() => setDescription(hint)}>
            <Text style={styles.helperChipText}>{hint}</Text>
          </Pressable>
        ))}
      </View>
      <Pressable
        style={[styles.button, !canSubmit && styles.buttonDisabled]}
        onPress={submit}
        disabled={!canSubmit}>
        <Text style={styles.buttonText}>Submit Request</Text>
      </Pressable>
      {!canSubmit ? (
        <Text style={styles.validationText}>
          Add room number and a short request description to continue.
        </Text>
      ) : null}
    </Screen>
  );
}

function routeCategory(
  preselectedCategoryId: string | undefined,
  fallback: string,
) {
  return preselectedCategoryId || fallback;
}

const styles = StyleSheet.create({
  back: {color: theme.colors.blue, fontSize: moderateScale(16), fontWeight: '600'},
  title: {color: '#fff', fontSize: moderateScale(isSmallScreen ? 24 : 28), fontWeight: '800', marginTop: verticalScale(10)},
  subtitle: {color: '#7f8c9d', marginTop: verticalScale(6)},
  label: {color: '#fff', fontWeight: '700', fontSize: moderateScale(isSmallScreen ? 16 : 18), marginTop: verticalScale(6)},
  grid: {flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: verticalScale(10)},
  categoryCard: {width: '48.5%', backgroundColor: '#121b2b', borderWidth: 1, borderColor: theme.colors.line, borderRadius: 20, padding: scale(14), minHeight: verticalScale(isSmallScreen ? 112 : 122)},
  categoryHeader: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'},
  categoryEmoji: {fontSize: moderateScale(18)},
  selectedBadge: {backgroundColor: 'rgba(216,168,38,0.18)', paddingHorizontal: scale(8), paddingVertical: verticalScale(5), borderRadius: 999},
  selectedBadgeText: {color: '#e3bd58', fontSize: moderateScale(10), fontWeight: '700'},
  categoryTitle: {color: '#fff', fontSize: moderateScale(isSmallScreen ? 14 : 15), fontWeight: '700', marginTop: verticalScale(12)},
  categorySubtitle: {color: '#7f8c9d', fontSize: moderateScale(11), marginTop: verticalScale(6), lineHeight: moderateScale(17)},
  selectionCard: {backgroundColor: '#121b2b', borderWidth: 1, borderColor: 'rgba(216,168,38,0.28)', borderRadius: 18, padding: scale(14)},
  selectionLabel: {color: '#8f9aae', fontSize: moderateScale(11), textTransform: 'uppercase', letterSpacing: 1},
  selectionTitle: {color: '#fff', fontSize: moderateScale(isSmallScreen ? 16 : 18), fontWeight: '800', marginTop: verticalScale(8)},
  selectionSubtitle: {color: '#92a0b5', marginTop: verticalScale(6), lineHeight: moderateScale(18)},
  input: {backgroundColor: '#121b2b', borderWidth: 1, borderColor: theme.colors.line, borderRadius: 16, paddingHorizontal: scale(16), paddingVertical: verticalScale(16), color: '#fff', fontSize: moderateScale(16)},
  textArea: {minHeight: verticalScale(isSmallScreen ? 104 : 120), textAlignVertical: 'top'},
  helperRow: {flexDirection: 'row', flexWrap: 'wrap', gap: scale(8)},
  helperChip: {backgroundColor: '#121b2b', borderWidth: 1, borderColor: theme.colors.line, borderRadius: 999, paddingHorizontal: scale(12), paddingVertical: verticalScale(10)},
  helperChipText: {color: '#b7c3d4', fontSize: moderateScale(12)},
  button: {marginTop: verticalScale(10), backgroundColor: theme.colors.blue, borderRadius: 18, alignItems: 'center', paddingVertical: verticalScale(17)},
  buttonDisabled: {backgroundColor: '#24466f'},
  buttonText: {color: '#fff', fontWeight: '800', fontSize: moderateScale(16)},
  validationText: {color: '#8f9aae', fontSize: moderateScale(12), textAlign: 'center', marginTop: verticalScale(6)},
});
