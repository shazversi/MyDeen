
import { router } from 'expo-router';
import {
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import {
  formatPrayerTime,
  usePrayer,
} from '../../context/PrayerContext';

export default function HomeScreen() {
  const {
    nextPrayer,
    countdown,
    city,
    loading,
    error,
  } = usePrayer();

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <StatusBar barStyle="light-content" />

      {/* Header */}
      <View style={styles.header}>
        <Image
          source={require('../../../assets/images/MyDeen.png')}
          style={styles.logoImage}
          resizeMode="contain"
        />

        <Text style={styles.greeting}>
          Assalamun Alaykum
        </Text>

        <Text style={styles.subtitle}>
          Your faith. Your journey.
        </Text>
      </View>

      <View style={styles.content}>

        {/* Next Prayer Card */}
        <TouchableOpacity
          style={styles.prayerCard}
          onPress={() => router.push('/prayer-times')}
          activeOpacity={0.8}
        >
          <Text style={styles.cardLabel}>
            NEXT PRAYER
          </Text>

          {loading ? (
            <Text style={styles.placeholder}>
              Loading prayer times...
            </Text>
          ) : error ? (
            <Text style={styles.placeholder}>
              {error}
            </Text>
          ) : nextPrayer ? (
            <>
              <Text style={styles.prayerName}>
                {nextPrayer.name} · {nextPrayer.arabic}
              </Text>

              <Text style={styles.prayerTime}>
                {formatPrayerTime(nextPrayer.time)}
                {nextPrayer.tomorrow ? ' (Tomorrow)' : ''}
              </Text>

              <Text style={styles.countdown}>
                {countdown}
              </Text>

              <Text style={styles.countdownLabel}>
                Time remaining until {nextPrayer.name}
              </Text>

              <Text style={styles.placeholder}>
                📍 {city}
              </Text>
            </>
          ) : (
            <Text style={styles.placeholder}>
              Prayer times unavailable
            </Text>
          )}
        </TouchableOpacity>

        {/* Explore Section */}
        <Text style={styles.sectionTitle}>
          Explore MyDeen
        </Text>

        <View style={styles.grid}>

          {/* Quran */}
          <TouchableOpacity
            style={styles.featureCard}
            onPress={() => router.push('/quran')}
            activeOpacity={0.7}
          >
            <Text style={styles.featureIcon}>📖</Text>

            <Text style={styles.featureTitle}>
              Quran
            </Text>

            <Text style={styles.featureSubtitle}>
              Read and reflect
            </Text>
          </TouchableOpacity>

          {/* Prayer Times */}
          <TouchableOpacity
            style={styles.featureCard}
            onPress={() => router.push('/prayer-times')}
            activeOpacity={0.7}
          >
            <Text style={styles.featureIcon}>🕌</Text>

            <Text style={styles.featureTitle}>
              Prayer Times
            </Text>

            <Text style={styles.featureSubtitle}>
              Your daily salah
            </Text>
          </TouchableOpacity>

          {/* Hadith */}
          <View style={styles.featureCard}>
            <Text style={styles.featureIcon}>📚</Text>

            <Text style={styles.featureTitle}>
              Hadith
            </Text>

            <Text style={styles.featureSubtitle}>
              Explore collections
            </Text>
          </View>

          {/* Learn */}
          <View style={styles.featureCard}>
            <Text style={styles.featureIcon}>✨</Text>

            <Text style={styles.featureTitle}>
              Learn
            </Text>

            <Text style={styles.featureSubtitle}>
              Grow your knowledge
            </Text>
          </View>

        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F6F0',
  },

  header: {
    backgroundColor: '#123C32',
    paddingTop: 75,
    paddingBottom: 45,
    paddingHorizontal: 25,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },

  logoImage: {
    width: 180,
    height: 100,
    alignSelf: 'center',
    marginBottom: 20,
  },

  greeting: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 15,
    color: '#D7E5DE',
    marginTop: 8,
    textAlign: 'center',
  },

  content: {
    padding: 20,
    paddingBottom: 40,
  },

  prayerCard: {
    backgroundColor: '#123C32',
    padding: 25,
    borderRadius: 20,
    marginBottom: 30,
  },

  cardLabel: {
    fontSize: 12,
    color: '#E5C88C',
    letterSpacing: 3,
  },

  prayerName: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 12,
  },

  prayerTime: {
    fontSize: 20,
    color: '#D7E5DE',
    marginTop: 5,
  },

  countdown: {
    fontSize: 38,
    fontWeight: 'bold',
    color: '#E5C88C',
    marginTop: 22,
    fontVariant: ['tabular-nums'],
  },

  countdownLabel: {
    fontSize: 12,
    color: '#D7E5DE',
    marginTop: 5,
  },

  placeholder: {
    fontSize: 12,
    color: '#D7E5DE',
    marginTop: 18,
  },

  sectionTitle: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#123C32',
    marginBottom: 18,
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  featureCard: {
    backgroundColor: '#FFFFFF',
    width: '48%',
    padding: 20,
    borderRadius: 18,
    marginBottom: 15,
    minHeight: 145,
    borderWidth: 1,
    borderColor: '#EEEEEE',
  },

  featureIcon: {
    fontSize: 27,
    marginBottom: 12,
  },

  featureTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#123C32',
  },

  featureSubtitle: {
    fontSize: 12,
    color: '#777777',
    marginTop: 6,
  },
});
