
import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    FlatList,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

interface Verse {
  verse_key: string;
  ayah: number;
  arabic: string;
  transliteration: string;
  translations: {
    sahih_international: string;
  };
  audio: {
    ayah_audio: string;
  };
}

export default function QuranReader() {
  const { surahId } = useLocalSearchParams();

  const [verses, setVerses] = useState<Verse[]>([]);
  const [surahName, setSurahName] = useState('');
  const [arabicName, setArabicName] = useState('');
  const [meaning, setMeaning] = useState('');

  const [showArabic, setShowArabic] = useState(true);
  const [showEnglish, setShowEnglish] = useState(true);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchSurah = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await fetch(
          `https://ummahapi.com/api/quran/surah/${surahId}`
        );

        if (!response.ok) {
          throw new Error('Unable to load surah');
        }

        const result = await response.json();
        const data = result.data;

        if (!Array.isArray(data?.verses)) {
          throw new Error('Verses not found');
        }

        setVerses(data.verses);

        const info = data.surah || data;

        setSurahName(
          info.name_english || `Surah ${surahId}`
        );
        setArabicName(info.name_arabic || '');
        setMeaning(info.name_translation || '');

      } catch (error) {
        console.error(error);
        setError('Unable to load this surah.');
      } finally {
        setLoading(false);
      }
    };

    if (surahId) {
      fetchSurah();
    }
  }, [surahId]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator
          size="large"
          color="#123C32"
        />
        <Text style={styles.loadingText}>
          Loading surah...
        </Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.loadingText}>
          {error}
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={verses}
        keyExtractor={(item) => item.verse_key}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}

        ListHeaderComponent={
          <>
            <View style={styles.header}>
              <Text style={styles.arabicTitle}>
                {arabicName}
              </Text>

              <Text style={styles.title}>
                {surahName}
              </Text>

              <Text style={styles.meaning}>
                {meaning}
              </Text>

              <Text style={styles.verseCount}>
                {verses.length} verses
              </Text>
            </View>

            <View style={styles.toggleContainer}>
              <TouchableOpacity
                style={[
                  styles.toggle,
                  showArabic && styles.activeToggle,
                ]}
                onPress={() => {
                  if (showEnglish || !showArabic) {
                    setShowArabic(!showArabic);
                  }
                }}
              >
                <Text
                  style={[
                    styles.toggleText,
                    showArabic && styles.activeToggleText,
                  ]}
                >
                  Arabic {showArabic ? '✓' : ''}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.toggle,
                  showEnglish && styles.activeToggle,
                ]}
                onPress={() => {
                  if (showArabic || !showEnglish) {
                    setShowEnglish(!showEnglish);
                  }
                }}
              >
                <Text
                  style={[
                    styles.toggleText,
                    showEnglish && styles.activeToggleText,
                  ]}
                >
                  English {showEnglish ? '✓' : ''}
                </Text>
              </TouchableOpacity>
            </View>
          </>
        }

        renderItem={({ item }) => (
          <View style={styles.verseCard}>

            <View style={styles.verseNumber}>
              <Text style={styles.verseNumberText}>
                {item.ayah}
              </Text>
            </View>

            {showArabic && (
              <Text style={styles.arabicVerse}>
                {item.arabic}
              </Text>
            )}

            {showArabic && showEnglish && (
              <View style={styles.divider} />
            )}

            {showEnglish && (
              <Text style={styles.englishVerse}>
                {item.translations?.sahih_international}
              </Text>
            )}

          </View>
        )}

        ListFooterComponent={
          showEnglish ? (
            <Text style={styles.credit}>
              English translation: Sahih International
            </Text>
          ) : null
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F6F0',
  },

  list: {
    padding: 16,
    paddingBottom: 40,
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8F6F0',
  },

  loadingText: {
    marginTop: 12,
    color: '#123C32',
    fontSize: 15,
  },

  header: {
    backgroundColor: '#123C32',
    borderRadius: 20,
    padding: 26,
    alignItems: 'center',
    marginBottom: 20,
  },

  arabicTitle: {
    fontSize: 36,
    color: '#E5C88C',
    marginBottom: 10,
  },

  title: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: 'bold',
  },

  meaning: {
    color: '#D7E6DB',
    fontSize: 15,
    marginTop: 6,
  },

  verseCount: {
    color: '#E5C88C',
    fontSize: 13,
    marginTop: 12,
  },

  toggleContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
    marginBottom: 20,
  },

  toggle: {
    backgroundColor: '#E8EDE7',
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 25,
  },

  activeToggle: {
    backgroundColor: '#123C32',
  },

  toggleText: {
    color: '#123C32',
    fontWeight: '600',
    fontSize: 14,
  },

  activeToggleText: {
    color: '#FFFFFF',
  },

  verseCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    marginBottom: 14,
  },

  verseNumber: {
    backgroundColor: '#E8EDE7',
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },

  verseNumberText: {
    color: '#123C32',
    fontWeight: 'bold',
    fontSize: 13,
  },

  arabicVerse: {
    fontSize: 28,
    lineHeight: 52,
    color: '#123C32',
    textAlign: 'right',
    writingDirection: 'rtl',
  },

  divider: {
    height: 1,
    backgroundColor: '#E8EDE7',
    marginVertical: 16,
  },

  englishVerse: {
    color: '#525852',
    fontSize: 16,
    lineHeight: 26,
  },

  credit: {
    textAlign: 'center',
    color: '#758078',
    fontSize: 12,
    marginTop: 10,
  },
});
