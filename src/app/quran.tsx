
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

type Surah = {
  id: number;
  name: string;
  arabicName: string;
  meaning: string;
  verses: number;
};

export default function QuranScreen() {
  const [search, setSearch] = useState('');
  const [surahs, setSurahs] = useState<Surah[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchSurahs = async () => {
      try {
        const response = await fetch(
          'https://ummahapi.com/api/quran/surahs'
        );

        if (!response.ok) {
          throw new Error('Unable to load surahs');
        }

        const result = await response.json();

        console.log(
  'First Surah:',
  JSON.stringify(result.data.surahs[0], null, 2)
);

const formattedSurahs = result.data.surahs.map((surah: any) => ({
  id: surah.number,
  name: surah.name_english,
  arabicName: surah.name_arabic,
  meaning: surah.name_translation,
  verses: surah.verses_count,
  }));

  setSurahs(formattedSurahs);
        setSurahs(formattedSurahs);
      } catch (error) {
        console.error(error);
        setError('Unable to load the Quran. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchSurahs();
  }, []);

  const filteredSurahs = surahs.filter(
  (surah) =>
    (surah.name || '').toLowerCase().includes(search.toLowerCase()) ||
    (surah.meaning || '').toLowerCase().includes(search.toLowerCase()) ||
    (surah.arabicName || '').includes(search) ||
    String(surah.id) === search.trim()
);

  return (
    <View style={styles.container}>
      <FlatList
        data={filteredSurahs}
        keyExtractor={(item) => item.id.toString()}
        ListHeaderComponent={
          <>
            <View style={styles.header}>
              <Text style={styles.brand}>MYDEEN</Text>
              <Text style={styles.title}>The Holy Quran</Text>
              <Text style={styles.subtitle}>
                Read, reflect, and connect.
              </Text>
            </View>

            <TextInput
              style={styles.search}
              placeholder="Search surahs..."
              placeholderTextColor="#8A968E"
              value={search}
              onChangeText={setSearch}
              autoCorrect={false}
            />

            <Text style={styles.sectionTitle}>Surahs</Text>
          </>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.surahCard}
            onPress={() =>
              router.push({
                pathname: '/reader',
                params: {
                  surahId: item.id.toString(),
                },
              })
            }
            activeOpacity={0.7}
          >
            <View style={styles.numberBox}>
              <Text style={styles.number}>
                {item.id.toString().padStart(2, '0')}
              </Text>
            </View>

            <View style={styles.surahInfo}>
              <Text style={styles.surahName}>
                {item.name}
              </Text>

              <Text style={styles.surahMeaning}>
                {item.meaning ? `${item.meaning} · ` : ''}
                {item.verses} verses
              </Text>
            </View>

            <Text style={styles.arabicName}>
              {item.arabicName}
            </Text>

            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          loading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator
                size="large"
                color="#194B36"
              />
              <Text style={styles.empty}>
                Loading Quran...
              </Text>
            </View>
          ) : (
            <Text style={styles.empty}>
              {error || 'No matching surahs found.'}
            </Text>
          )
        }
        contentContainerStyle={styles.listContent}
        keyboardShouldPersistTaps="handled"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F6F0',
  },
  listContent: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    backgroundColor: '#194B36',
    borderRadius: 20,
    padding: 25,
    marginBottom: 22,
  },
  brand: {
    color: '#E7C580',
    fontSize: 12,
    letterSpacing: 3,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  subtitle: {
    fontSize: 14,
    color: '#D7E6DB',
    marginTop: 8,
  },
  search: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    fontSize: 15,
    color: '#194B36',
    borderWidth: 1,
    borderColor: '#E4E8E2',
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#194B36',
    marginBottom: 15,
  },
  surahCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 15,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  numberBox: {
    backgroundColor: '#EEF3ED',
    borderRadius: 10,
    width: 45,
    height: 45,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  number: {
    color: '#194B36',
    fontWeight: 'bold',
    fontSize: 15,
  },
  surahInfo: {
    flex: 1,
  },
  surahName: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#194B36',
  },
  surahMeaning: {
    fontSize: 12,
    color: '#78867C',
    marginTop: 5,
  },
  arabicName: {
    fontSize: 20,
    color: '#194B36',
    marginRight: 12,
  },
  arrow: {
    fontSize: 28,
    color: '#A0ADA4',
  },
  empty: {
    textAlign: 'center',
    color: '#78867C',
    marginTop: 20,
  },
  loadingContainer: {
    alignItems: 'center',
    marginTop: 30,
  },
});
