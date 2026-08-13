import React, {useMemo, useState} from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import {Screen} from '../../components/Screen';
import {useApp} from '../../contexts/AppContext';
import {FadeInView} from '../../components/FadeInView';
import {theme} from '../../theme/theme';
import {
  isSmallScreen,
  moderateScale,
  scale,
  verticalScale,
} from '../../utils/layout';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../navigation/MainNavigation';

export function RequestsScreen() {
  const {catalogs, requests, roomNumber, createRequest} = useApp();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [isModalOpen, setModalOpen] = useState(false);
  const [categoryId, setCategoryId] = useState(catalogs.requestCategories[2].id);
  const [room, setRoom] = useState(roomNumber);
  const [description, setDescription] = useState('');

  const selectedCategory = useMemo(
    () =>
      catalogs.requestCategories.find(category => category.id === categoryId) ||
      catalogs.requestCategories[0],
    [catalogs.requestCategories, categoryId],
  );

  const canSubmit = room.trim().length > 0 && description.trim().length > 2;

  const openModal = (preselectedCategoryId?: string) => {
    setCategoryId(preselectedCategoryId || catalogs.requestCategories[2].id);
    setRoom(roomNumber);
    setDescription('');
    setModalOpen(true);
  };

  const closeModal = () => setModalOpen(false);

  const submit = () => {
    if (!canSubmit) {
      return;
    }

    const item = createRequest({
      categoryId,
      roomNumber: room,
      description,
    });

    setModalOpen(false);
    navigation.navigate('RequestSuccess', {requestId: item.id});
  };

  return (
    <>
      <Screen>
        <FadeInView delay={80}>
          <Text style={styles.title}>Guest Requests</Text>
          <Text style={styles.subtitle}>
            Personalized hotel services at your fingertips
          </Text>
        </FadeInView>
        <FadeInView delay={120}>
          <View style={styles.banner}>
            <View>
              <Text style={styles.bannerTitle}>How can we assist you?</Text>
              <Text style={styles.bannerText}>Select a service category below</Text>
            </View>
            <Text style={styles.bannerEmoji}>🛎️</Text>
          </View>
        </FadeInView>
        <FadeInView delay={160}>
          <Text style={styles.sectionTitle}>Service Categories</Text>
          <View style={styles.grid}>
            {catalogs.requestCategories.map(category => (
              <Pressable
                key={category.id}
                style={styles.categoryCard}
                onPress={() => openModal(category.id)}>
                <View
                  style={[
                    styles.categoryIcon,
                    {backgroundColor: `${category.color}22`},
                  ]}>
                  <Text style={styles.categoryEmoji}>{category.emoji}</Text>
                </View>
                <Text style={styles.categoryTitle}>{category.title}</Text>
                <Text style={styles.categorySubtitle}>{category.subtitle}</Text>
              </Pressable>
            ))}
          </View>
        </FadeInView>
        <FadeInView delay={200}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>My Requests</Text>
            <Text style={styles.filter}>Filter</Text>
          </View>
          {requests.map(item => (
            <View key={item.id} style={styles.requestCard}>
              <View style={styles.requestTop}>
                <Text style={styles.requestId}>{item.id}</Text>
                <View
                  style={[
                    styles.statusChip,
                    item.status === 'Completed'
                      ? styles.completed
                      : item.status === 'Assigned'
                        ? styles.assigned
                        : styles.accepted,
                  ]}>
                  <Text style={styles.statusText}>{item.status}</Text>
                </View>
              </View>
              <Text style={styles.requestTitle}>{item.categoryTitle}</Text>
              <Text style={styles.requestDesc}>{item.description}</Text>
              <View style={styles.progressTrack}>
                <View
                  style={[
                    styles.progressFill,
                    {
                      width:
                        item.status === 'Completed'
                          ? '100%'
                          : item.status === 'Assigned'
                            ? '82%'
                            : '56%',
                    },
                  ]}
                />
              </View>
              <Text style={styles.requestMeta}>
                {item.createdAt} · Room {item.roomNumber}
              </Text>
            </View>
          ))}
        </FadeInView>
        <Pressable style={styles.fab} onPress={() => openModal()}>
          <Text style={styles.fabText}>+ New Request</Text>
        </Pressable>
      </Screen>

      <Modal
        visible={isModalOpen}
        animationType="slide"
        transparent
        onRequestClose={closeModal}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>New Request</Text>
              <Pressable style={styles.closeButton} onPress={closeModal}>
                <Text style={styles.closeText}>Close</Text>
              </Pressable>
            </View>
            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.modalContent}>
              <Text style={styles.modalSubtitle}>
                Select a service category and describe your needs
              </Text>
              <Text style={styles.label}>Service Category</Text>
              <View style={styles.modalGrid}>
                {catalogs.requestCategories.map(category => (
                  <Pressable
                    key={category.id}
                    style={[
                      styles.modalCategoryCard,
                      category.id === categoryId && styles.modalCategoryActive,
                    ]}
                    onPress={() => setCategoryId(category.id)}>
                    <View style={styles.modalCategoryHeader}>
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
                <Text style={styles.selectionSubtitle}>
                  {selectedCategory.subtitle}
                </Text>
              </View>
              <Text style={styles.label}>Room Number</Text>
              <TextInput
                value={room}
                onChangeText={setRoom}
                style={styles.input}
                placeholder="2847"
                placeholderTextColor="#68788f"
              />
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
                  <Pressable
                    key={hint}
                    style={styles.helperChip}
                    onPress={() => setDescription(hint)}>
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
            </ScrollView>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  title: {color: '#fff', fontSize: moderateScale(28), fontWeight: '800'},
  subtitle: {
    color: '#7f8c9d',
    marginTop: verticalScale(6),
    fontSize: moderateScale(14),
  },
  banner: {
    backgroundColor: '#224ea7',
    borderRadius: 24,
    padding: scale(18),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bannerTitle: {
    color: '#fff',
    fontSize: moderateScale(24),
    fontWeight: '800',
    maxWidth: '70%',
  },
  bannerText: {color: '#d7e6ff', marginTop: verticalScale(6)},
  bannerEmoji: {fontSize: moderateScale(30)},
  sectionTitle: {color: '#fff', fontSize: moderateScale(20), fontWeight: '800'},
  grid: {flexDirection: 'row', flexWrap: 'wrap', gap: scale(10)},
  categoryCard: {
    width: '48.5%',
    backgroundColor: '#121b2b',
    borderWidth: 1,
    borderColor: theme.colors.line,
    borderRadius: 20,
    padding: scale(14),
    minHeight: verticalScale(126),
  },
  categoryIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryEmoji: {fontSize: moderateScale(18)},
  categoryTitle: {
    color: '#fff',
    fontSize: moderateScale(15),
    fontWeight: '700',
    marginTop: verticalScale(12),
  },
  categorySubtitle: {
    color: '#7f8c9d',
    fontSize: moderateScale(12),
    lineHeight: moderateScale(18),
    marginTop: verticalScale(6),
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  filter: {color: theme.colors.blue, fontWeight: '700'},
  requestCard: {
    backgroundColor: '#121b2b',
    borderWidth: 1,
    borderColor: theme.colors.line,
    borderRadius: 20,
    padding: scale(14),
    marginTop: verticalScale(10),
  },
  requestTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  requestId: {color: '#72829b', fontSize: moderateScale(11)},
  statusChip: {
    paddingHorizontal: scale(10),
    paddingVertical: verticalScale(6),
    borderRadius: 999,
  },
  completed: {backgroundColor: 'rgba(24,198,127,0.18)'},
  assigned: {backgroundColor: 'rgba(63,152,255,0.18)'},
  accepted: {backgroundColor: 'rgba(216,168,38,0.18)'},
  statusText: {
    color: '#dce8fc',
    fontSize: moderateScale(11),
    fontWeight: '700',
  },
  requestTitle: {
    color: '#fff',
    fontSize: moderateScale(20),
    fontWeight: '700',
    marginTop: verticalScale(10),
  },
  requestDesc: {
    color: '#9ba7bb',
    fontSize: moderateScale(13),
    lineHeight: moderateScale(19),
    marginTop: verticalScale(6),
  },
  progressTrack: {
    height: 6,
    borderRadius: 999,
    overflow: 'hidden',
    backgroundColor: '#23324b',
    marginTop: verticalScale(14),
  },
  progressFill: {height: '100%', backgroundColor: '#18c67f'},
  requestMeta: {
    color: '#7f8c9d',
    fontSize: moderateScale(12),
    marginTop: verticalScale(10),
  },
  fab: {
    backgroundColor: theme.colors.blue,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: verticalScale(16),
    marginTop: verticalScale(4),
  },
  fabText: {color: '#fff', fontWeight: '800', fontSize: moderateScale(16)},
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(2,8,18,0.72)',
    justifyContent: 'flex-end',
  },
  modalCard: {
    maxHeight: '90%',
    backgroundColor: '#0a1220',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    borderWidth: 1,
    borderColor: 'rgba(63,152,255,0.18)',
    overflow: 'hidden',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: scale(20),
    paddingTop: verticalScale(18),
    paddingBottom: verticalScale(14),
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.06)',
  },
  modalTitle: {color: '#fff', fontSize: moderateScale(24), fontWeight: '800'},
  closeButton: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 999,
    paddingHorizontal: scale(14),
    paddingVertical: verticalScale(8),
  },
  closeText: {color: '#d6ddeb', fontWeight: '700'},
  modalContent: {
    paddingHorizontal: scale(20),
    paddingBottom: verticalScale(34),
    gap: verticalScale(14),
  },
  modalSubtitle: {color: '#7f8c9d', marginTop: verticalScale(2)},
  label: {
    color: '#fff',
    fontWeight: '700',
    fontSize: moderateScale(isSmallScreen ? 16 : 18),
    marginTop: verticalScale(4),
  },
  modalGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: verticalScale(10),
  },
  modalCategoryCard: {
    width: '48.5%',
    backgroundColor: '#121b2b',
    borderWidth: 1,
    borderColor: theme.colors.line,
    borderRadius: 20,
    padding: scale(14),
    minHeight: verticalScale(isSmallScreen ? 112 : 122),
  },
  modalCategoryActive: {
    borderColor: '#d8a826',
    backgroundColor: 'rgba(216,168,38,0.1)',
  },
  modalCategoryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  selectedBadge: {
    backgroundColor: 'rgba(216,168,38,0.18)',
    paddingHorizontal: scale(8),
    paddingVertical: verticalScale(5),
    borderRadius: 999,
  },
  selectedBadgeText: {
    color: '#e3bd58',
    fontSize: moderateScale(10),
    fontWeight: '700',
  },
  selectionCard: {
    backgroundColor: '#121b2b',
    borderWidth: 1,
    borderColor: 'rgba(216,168,38,0.28)',
    borderRadius: 18,
    padding: scale(14),
  },
  selectionLabel: {
    color: '#8f9aae',
    fontSize: moderateScale(11),
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  selectionTitle: {
    color: '#fff',
    fontSize: moderateScale(isSmallScreen ? 16 : 18),
    fontWeight: '800',
    marginTop: verticalScale(8),
  },
  selectionSubtitle: {
    color: '#92a0b5',
    marginTop: verticalScale(6),
    lineHeight: moderateScale(18),
  },
  input: {
    backgroundColor: '#121b2b',
    borderWidth: 1,
    borderColor: theme.colors.line,
    borderRadius: 16,
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(16),
    color: '#fff',
    fontSize: moderateScale(16),
  },
  textArea: {
    minHeight: verticalScale(isSmallScreen ? 104 : 120),
    textAlignVertical: 'top',
  },
  helperRow: {flexDirection: 'row', flexWrap: 'wrap', gap: scale(8)},
  helperChip: {
    backgroundColor: '#121b2b',
    borderWidth: 1,
    borderColor: theme.colors.line,
    borderRadius: 999,
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(10),
  },
  helperChipText: {color: '#b7c3d4', fontSize: moderateScale(12)},
  button: {
    marginTop: verticalScale(4),
    backgroundColor: theme.colors.blue,
    borderRadius: 18,
    alignItems: 'center',
    paddingVertical: verticalScale(17),
  },
  buttonDisabled: {backgroundColor: '#24466f'},
  buttonText: {color: '#fff', fontWeight: '800', fontSize: moderateScale(16)},
  validationText: {
    color: '#8f9aae',
    fontSize: moderateScale(12),
    textAlign: 'center',
    marginTop: verticalScale(6),
  },
});
