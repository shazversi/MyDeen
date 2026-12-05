import { View, Text, StyleSheet } from 'react-native';
export default function ExploreScreen() {
  return <View style={styles.container}><Text style={styles.title}>Explore MyDeen</Text><Text style={styles.subtitle}>More Islamic learning and resources coming soon.</Text></View>;
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F6F0', padding: 25, justifyContent: 'center', alignItems: 'center' },
  title: { color: '#123C32', fontSize: 26, fontWeight: 'bold' },
  subtitle: { color: '#68776E', fontSize: 15, marginTop: 12, textAlign: 'center' },
});
