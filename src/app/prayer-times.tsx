import {
    ActivityIndicator,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { usePrayer } from '../context/PrayerContext';

const prayers = [
  { name: 'Fajr', arabic: 'الفجر', icon: '🌙' },
  { name: 'Sunrise', arabic: 'الشروق', icon: '🌅' },
  { name: 'Dhuhr', arabic: 'الظهر', icon: '☀️' },
  { name: 'Asr', arabic: 'العصر', icon: '🌤️' },
  { name: 'Maghrib', arabic: 'المغرب', icon: '🌇' },
  { name: 'Isha', arabic: 'العشاء', icon: '🌙' },
];

export default function PrayerTimes() {
  const {
    method,
    setMethod,
    timings,
    city,
    hijriDate,
    loading,
    error,
    refresh,
  } = usePrayer();

  const formatTime = (time: string) => {
    if (!time) return '--:--';

    const [hours, minutes] = time
      .split(' ')[0]
      .split(':')
      .map(Number);

    const period = hours >= 12 ? 'PM' : 'AM';
    const formattedHours = hours % 12 || 12;

    return `${formattedHours}:${String(minutes).padStart(2, '0')} ${period}`;
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.brand}>MYDEEN</Text>

        <Text style={styles.title}>Prayer Times</Text>

        <Text style={styles.location}>
          📍 {city || (loading ? 'Finding location...' : 'Location unavailable')}
        </Text>

        <Text style={styles.hijriDate}>
          {hijriDate}
        </Text>
      </View>

      {/* Calculation Method */}
      <Text style={styles.sectionTitle}>
        Calculation Method
      </Text>

      <View style={styles.methodContainer}>
        <TouchableOpacity
          style={[
            styles.methodButton,
            method === 2 && styles.activeMethod,
          ]}
          onPress={() => setMethod(2)}
        >
          <Text
            style={[
              styles.methodText,
              method === 2 && styles.activeMethodText,
            ]}
          >
            Sunni
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.methodButton,
            method === 0 && styles.activeMethod,
          ]}
          onPress={() => setMethod(0)}
        >
          <Text
            style={[
              styles.methodText,
              method === 0 && styles.activeMethodText,
            ]}
          >
            Shia
          </Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.methodDescription}>
        {method === 2
          ? 'Islamic Society of North America (ISNA)'
          : 'Shia Ithna-Ashari (Jafari)'}
      </Text>

      {/* Daily Prayer Schedule */}
      <Text style={styles.sectionTitle}>
        Today's Prayer Times
      </Text>

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator
            size="large"
            color="#123C32"
          />

          <Text style={styles.loadingText}>
            Loading prayer times...
          </Text>
        </View>
      ) : error ? (
        <View style={styles.errorContainer}>
          <Text style={styles.error}>
            {error}
          </Text>

          <TouchableOpacity
            style={styles.retryButton}
            onPress={refresh}
          >
            <Text style={styles.retryText}>
              Try Again
            </Text>
          </TouchableOpacity>
        </View>
      ) : (
        prayers.map((prayer) => (
          <View
            key={prayer.name}
            style={styles.prayerCard}
          >
            <View style={styles.iconContainer}>
              <Text style={styles.icon}>
                {prayer.icon}
              </Text>
            </View>

            <View style={styles.prayerInfo}>
              <Text style={styles.prayerName}>
                {prayer.name}
              </Text>

              <Text style={styles.arabicName}>
                {prayer.arabic}
              </Text>
            </View>

            <Text style={styles.prayerTime}>
              {formatTime(timings[prayer.name])}
            </Text>
          </View>
        ))
      )}

      {/* Refresh */}
      {!loading && !error && (
        <TouchableOpacity
          style={styles.refreshButton}
          onPress={refresh}
        >
          <Text style={styles.refreshText}>
            ↻ Refresh Location & Prayer Times
          </Text>
        </TouchableOpacity>
      )}

      <Text style={styles.footer}>
        Prayer times may vary depending on your
        calculation method and local mosque.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F6F0',
  },

  content: {
    padding: 16,
    paddingBottom: 40,
  },

  header: {
    backgroundColor: '#123C32',
    padding: 24,
    borderRadius: 20,
    marginBottom: 24,
  },

  brand: {
    color: '#E5C88C',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 4,
    marginBottom: 12,
  },

  title: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
  },

  location: {
    color: '#D6E5DB',
    fontSize: 14,
    marginTop: 10,
  },

  hijriDate: {
    color: '#E5C88C',
    fontSize: 14,
    marginTop: 12,
  },

  sectionTitle: {
    color: '#123C32',
    fontSize: 19,
    fontWeight: 'bold',
    marginBottom: 14,
  },

  methodContainer: {
    flexDirection: 'row',
    gap: 12,
  },

  methodButton: {
    flex: 1,
    backgroundColor: '#E8EDE7',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
  },

  activeMethod: {
    backgroundColor: '#123C32',
  },

  methodText: {
    color: '#123C32',
    fontSize: 15,
    fontWeight: '600',
  },

  activeMethodText: {
    color: '#FFFFFF',
  },

  methodDescription: {
    color: '#777777',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 24,
  },

  prayerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },

  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#E8EDE7',
    justifyContent: 'center',
    alignItems: 'center',
  },

  icon: {
    fontSize: 22,
  },

  prayerInfo: {
    flex: 1,
    marginLeft: 14,
  },

  prayerName: {
    color: '#123C32',
    fontSize: 16,
    fontWeight: '600',
  },

  arabicName: {
    color: '#777777',
    fontSize: 14,
    marginTop: 4,
  },

  prayerTime: {
    color: '#123C32',
    fontSize: 16,
    fontWeight: '600',
  },

  loadingContainer: {
    alignItems: 'center',
    marginTop: 30,
    marginBottom: 30,
  },

  loadingText: {
    color: '#777777',
    fontSize: 14,
    marginTop: 12,
  },

  errorContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
  },

  error: {
    color: '#B00020',
    textAlign: 'center',
    fontSize: 14,
    lineHeight: 22,
  },

  retryButton: {
    backgroundColor: '#123C32',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 12,
    marginTop: 18,
  },

  retryText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
  },

  refreshButton: {
    backgroundColor: '#E8EDE7',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
    marginTop: 8,
  },

  refreshText: {
    color: '#123C32',
    fontWeight: '600',
    fontSize: 13,
  },

  footer: {
    color: '#777777',
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 20,
    marginTop: 16,
  },
});
