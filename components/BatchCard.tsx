import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');

interface Instructor {
  name: string;
}

interface Batch {
  _id: string;
  title: string;
  instructors?: Instructor[];
  instructor?: Instructor[];
  startDate?: string;
  discountedPrice?: number;
  actualPrice?: number;
  courseThumbnail?: string;
}

interface Props {
  batch: Batch;
}

export default function BatchCard({ batch }: Props) {
  const router = useRouter();

  const handleBatchPress = (batchId: string) => {
    router.push({ pathname: '/batch/[id]', params: { id: batchId } });
  };

  const instructorNames = Array.isArray(batch.instructors)
    ? batch.instructors.map((i) => i.name).join(', ')
    : Array.isArray(batch.instructor)
    ? batch.instructor.map((i) => i.name).join(', ')
    : '';

  const price = batch.discountedPrice
    ? `₹${batch.discountedPrice}`
    : batch.actualPrice
    ? `₹${batch.actualPrice}`
    : 'N/A';

  let startDate = '';
  if (batch.startDate) {
    try {
      const d = new Date(batch.startDate);
      startDate = d.toLocaleDateString();
    } catch {
      startDate = batch.startDate;
    }
  }

  return (
    <View style={styles.cardOuter}>
      <View style={styles.cardInner}>
        <View style={styles.imageWrapper}>
          <Image
            source={{ uri: batch.courseThumbnail || '' }}
            style={styles.image}
            resizeMode="cover"
          />
        </View>
        <View style={styles.content}>
          <Text style={styles.title} numberOfLines={1} ellipsizeMode="tail">
            {batch.title}
          </Text>
          <View style={styles.metaRow}>
            <View style={styles.metaLeft}>
              <Text style={styles.instructor}>{instructorNames}</Text>
              <Text style={styles.date}>{startDate}</Text>
            </View>
            <Text style={styles.price}>{price}</Text>
          </View>
          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={[styles.button, styles.outlineButton]}
              onPress={() => handleBatchPress(batch._id)}
            >
              <Text style={styles.outlineButtonText}>Explore</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.button, styles.filledButton]} onPress={() => {}}>
              <Text style={styles.filledButtonText}>Buy Now</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  cardOuter: {
    width: width - 32,
    backgroundColor: 'white',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  cardInner: {
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: 'white',
  },
  imageWrapper: {
    height: 200,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: 8,
  },
  content: {
    padding: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: '900',
    maxWidth: 180,
    flexShrink: 1,
    color: '#111827',
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  metaLeft: {
    flexDirection: 'column',
    gap: 4,
  },
  instructor: {
    fontSize: 14,
    color: '#6B7280',
  },
  date: {
    fontSize: 14,
    color: '#6B7280',
  },
  price: {
    fontSize: 16,
    fontWeight: '900',
    color: 'red',
  },
  buttonRow: {
    flexDirection: 'row',
    marginTop: 12,
    gap: 8,
  },
  button: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
  outlineButton: {
    borderWidth: 2,
    borderColor: '#2563EB',
    backgroundColor: 'transparent',
  },
  filledButton: {
    backgroundColor: '#2563EB',
  },
  outlineButtonText: {
    color: '#2563EB',
    fontWeight: '700',
  },
  filledButtonText: {
    color: 'white',
    fontWeight: '700',
  },
});
