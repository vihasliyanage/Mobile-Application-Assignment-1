import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>

        {/* Top Header */}
        <View style={styles.header}>
          <View style={styles.statusBadge}>
            <Text style={styles.greenDot}>●</Text>
            <Text style={styles.statusText}>Available for projects</Text>
          </View>
        </View>

        {/* Profile Image */}
        <Image
          source={{
            uri: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500',
          }}
          style={styles.profileImage}
        />

        {/* Name & Role */}
        <Text style={styles.name}>Vihas Liyanage</Text>
        <Text style={styles.role}>Product Designer</Text>

        {/* Details Box */}
        <View style={styles.infoBox}>
          <Text style={styles.infoText}>@ vihas.liyanage@example.com</Text>
          <Text style={styles.infoText}>☎ +94 77 248 5496</Text>
          <Text style={styles.infoText}>✥ Colombo, Sri Lanka</Text>
          <Text style={styles.infoText}>★ 4 years experience</Text>
        </View>

        {/* Stats Section */}
        <View style={styles.statsContainer}>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>42</Text>
            <Text style={styles.statLabel}>Designs</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.statBox}>
            <Text style={styles.statNumber}>18</Text>
            <Text style={styles.statLabel}>Clients</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.statBox}>
            <Text style={styles.statNumber}>4.9</Text>
            <Text style={styles.statLabel}>Rating</Text>
          </View>
        </View>

        {/* Buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.primaryButton}>
            <Text style={styles.primaryButtonText}>View Work</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.secondaryButton}>
            <Text style={styles.secondaryButtonText}>Contact</Text>
          </TouchableOpacity>
        </View>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 50,
    marginBottom: 50,
    flex: 1,
    backgroundColor: '#EEF3F6',
    justifyContent: 'center',
    alignItems: 'center',
  },

  card: {
    width: 340,
    backgroundColor: '#FFFFFF',
    borderRadius: 28,
    overflow: 'hidden',
    elevation: 8,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 10,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    paddingBottom: 24,
  },

  header: {
    height: 150,
    backgroundColor: '#133F63',
    alignItems: 'flex-end',
    paddingTop: 20,
    paddingRight: 20,
  },

  statusBadge: {
    backgroundColor: '#3E5E7C',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },

  greenDot: {
    color: '#2ECC71',
    fontSize: 14,
    marginRight: 6,
  },

  statusText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },

  profileImage: {
    width: 95,
    height: 95,
    borderRadius: 50,
    borderWidth: 5,
    borderColor: '#FFFFFF',
    alignSelf: 'center',
    marginTop: -48,
  },

  name: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0D2238',
    textAlign: 'center',
    marginTop: 16,
  },

  role: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1FA39A',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 22,
  },

  infoBox: {
    backgroundColor: '#F4F6FA',
    marginHorizontal: 24,
    borderRadius: 18,
    padding: 10,
    marginBottom: 10,
  },

  infoText: {
    fontSize: 16,
    color: '#5B6775',
    fontWeight: '500',
    marginBottom: 14,
  },

  statsContainer: {
    flexDirection: 'row',
    marginHorizontal: 24,
    borderWidth: 1,
    borderColor: '#E1E6EA',
    borderRadius: 18,
    paddingVertical: 10,
    justifyContent: 'space-around',
    alignItems: 'center',
    marginBottom: 22,
  },

  statBox: {
    alignItems: 'center',
    flex: 1,
  },

  statNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0D2238',
  },

  statLabel: {
    fontSize: 15,
    color: '#7A8794',
    marginTop: 6,
    fontWeight: '500',
  },

  divider: {
    width: 1,
    height: 45,
    backgroundColor: '#E1E6EA',
  },

  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 24,
  },

  primaryButton: {
    backgroundColor: '#22A699',
    flex: 1,
    paddingVertical: 16,
    borderRadius: 18,
    alignItems: 'center',
    marginRight: 10,
  },

  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },

  secondaryButton: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 18,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#D5DDE3',
    marginLeft: 10,
    backgroundColor: '#FFFFFF',
  },

  secondaryButtonText: {
    color: '#163B5C',
    fontSize: 18,
    fontWeight: '700',
  },
});