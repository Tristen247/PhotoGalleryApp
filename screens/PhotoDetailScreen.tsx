import { useLayoutEffect } from 'react';
import { ScrollView, View, Image, Text, Pressable, StyleSheet } from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { StackParamList } from '../utils/stackParamList';

type Props = StackScreenProps<StackParamList, 'PhotoDetail'>;

export default function PhotoDetailScreen({ route, navigation }: Props) {
  const { url } = route.params;

  useLayoutEffect(() => {
    navigation.setOptions({
      headerTitle: () => (
        <Text numberOfLines={1} ellipsizeMode="middle" style={styles.headerTitle}>
          {url}
        </Text>
      ),
      headerShadowVisible: false,
    });
  }, [navigation, url]);

  const openModal = () => navigation.navigate('FullScreenModal', { url });

  return (
    <ScrollView contentContainerStyle={styles.content}>
      {/* Image card */}
      <Pressable onPress={openModal} style={styles.card} android_ripple={{ color: '#00000022' }}>
        <Image source={{ uri: url }} style={styles.image} resizeMode="cover" />
      </Pressable>

      {/* Details section */}
      <Text style={styles.title}>{url}</Text>
      <Text style={styles.body}>
        Some made up details about the image.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 16,
    backgroundColor: '#F2F2F7',
  },
  card: {
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#E5E5EA',
    marginBottom: 16,
  },
  image: {
    width: '100%',
    aspectRatio: 1.6, 
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 6,
  },
  body: {
    fontSize: 14,
    color: '#555',
  },
  headerTitle: {
    color: 'black',
    fontSize: 16,
    maxWidth: 260,
  },
});
