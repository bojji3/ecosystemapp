import Colors from '@/constants/Colors';
import Theme from '@/constants/Theme';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ShelterScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedShelter, setSelectedShelter] = useState<number | null>(null);

  const shelters = [
    { 
      id: 1,
      name: 'Naga City Evacuation Center',
      address: 'City Hall Compound, Naga City',
      distance: '1.2 km away',
      capacity: { current: 150, max: 200 },
      amenities: ['Toilets', 'Food', 'Medical', 'Beds'],
      contact: '+63 912 345 6789',
      description: 'Primary evacuation center with medical facilities and food supplies.'
    },
    { 
      id: 2,
      name: 'Barangay Pacol Shelter',
      address: 'Pacol, Naga City',
      distance: '3.5 km away',
      capacity: { current: 45, max: 80 },
      amenities: ['Toilets', 'Water', 'First Aid'],
      contact: '+63 998 765 4321',
      description: 'Community shelter with basic amenities and first aid.'
    },
    { 
      id: 3,
      name: 'University of Nueva Caceres Gym',
      address: 'UNC, Naga City',
      distance: '2.8 km away',
      capacity: { current: 200, max: 300 },
      amenities: ['Toilets', 'Showers', 'Food', 'WiFi'],
      contact: '+63 917 123 4567',
      description: 'Large shelter with shower facilities and internet access.'
    },
  ];

  const handleSearch = () => {
    if (searchQuery.trim()) {
      Alert.alert('Search Results', `Searching for shelters: "${searchQuery}"`);
    }
  };

  const handleMapView = () => {
    Alert.alert('Map View', 'This would open a map showing all shelter locations');
  };

  const handleShelterPress = (shelter: any) => {
    setSelectedShelter(shelter.id);
    router.push({
      pathname: '/modal',
      params: { 
        screen: 'shelter-details',
        id: shelter.id,
        name: shelter.name,
        address: shelter.address,
        capacity: `${shelter.capacity.current}/${shelter.capacity.max}`,
        amenities: JSON.stringify(shelter.amenities),
        contact: shelter.contact
      }
    });
  };

  const handleDirections = (shelter: any, e: any) => {
    e.stopPropagation();
    Alert.alert(
      'Get Directions',
      `Get directions to ${shelter.name}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Open Maps', 
          onPress: () => Alert.alert('Opening Maps', 'Would open Google/Maps app with directions')
        }
      ]
    );
  };

  const handleContact = (shelter: any, e: any) => {
    e.stopPropagation();
    Alert.alert(
      'Contact Shelter',
      `Contact ${shelter.name}`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Call', 
          onPress: () => Alert.alert('Calling', `Would call: ${shelter.contact}`)
        },
        { 
          text: 'Message', 
          onPress: () => Alert.alert('Messaging', `Would message: ${shelter.contact}`)
        }
      ]
    );
  };

  const handleOfferShelter = () => {
    Alert.alert(
      'Offer Shelter',
      'Register your space as an emergency shelter',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Register Now', 
          onPress: () => router.push({
            pathname: '/modal',
            params: { screen: 'offer-shelter' }
          })
        }
      ]
    );
  };

  const ShelterCard = ({ shelter }: any) => {
    const capacityPercentage = (shelter.capacity.current / shelter.capacity.max) * 100;
    
    return (
      <TouchableOpacity 
        style={[
          styles.shelterCard,
          selectedShelter === shelter.id && styles.shelterCardSelected
        ]}
        onPress={() => handleShelterPress(shelter)}
        accessible={true}
        accessibilityLabel={`Shelter: ${shelter.name}. ${shelter.capacity.current} out of ${shelter.capacity.max} spots available. Distance: ${shelter.distance}`}
        accessibilityHint="Tap to view shelter details and contact information"
      >
        <View style={styles.shelterHeader}>
          <View style={styles.nameContainer}>
            <Text style={styles.shelterIcon}>🏠</Text>
            <Text style={styles.shelterName}>{shelter.name}</Text>
          </View>
          <TouchableOpacity 
            style={styles.distanceBadge}
            onPress={(e) => {
              e.stopPropagation();
              Alert.alert('Distance', shelter.distance);
            }}
            accessible={true}
            accessibilityLabel={`Distance: ${shelter.distance}`}
          >
            <Text style={styles.distanceText}>{shelter.distance}</Text>
          </TouchableOpacity>
        </View>
        
        <TouchableOpacity 
          onPress={(e) => {
            e.stopPropagation();
            Alert.alert('Address', shelter.address);
          }}
          accessible={true}
          accessibilityLabel={`Address: ${shelter.address}`}
        >
          <Text style={styles.shelterAddress}>📍 {shelter.address}</Text>
        </TouchableOpacity>
        
        <View style={styles.capacityContainer}>
          <View style={styles.capacityInfo}>
            <Text style={styles.capacityIcon}>👥</Text>
            <Text style={styles.capacityText}>
              Capacity: {shelter.capacity.current}/{shelter.capacity.max}
            </Text>
          </View>
          <View style={styles.capacityBar}>
            <View 
              style={[
                styles.capacityFill, 
                { 
                  width: `${capacityPercentage}%`,
                  backgroundColor: capacityPercentage > 80 ? Colors.danger : 
                                 capacityPercentage > 50 ? Colors.warning : 
                                 Colors.success
                }
              ]} 
            />
          </View>
        </View>
        
        <Text style={styles.amenitiesTitle}>Available Amenities:</Text>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.amenitiesContainer}
          contentContainerStyle={styles.amenitiesContent}
        >
          {shelter.amenities.map((amenity: string, index: number) => (
            <TouchableOpacity 
              key={index} 
              style={styles.amenityTag}
              onPress={(e) => {
                e.stopPropagation();
                Alert.alert('Amenity', amenity);
              }}
              accessible={true}
              accessibilityLabel={`Amenity: ${amenity}`}
            >
              <Text style={styles.amenityIcon}>✓</Text>
              <Text style={styles.amenityText}>{amenity}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
        
        <View style={styles.actions}>
          <TouchableOpacity 
            style={styles.directionsButton}
            onPress={(e) => handleDirections(shelter, e)}
            accessible={true}
            accessibilityLabel="Get directions to this shelter"
            accessibilityHint="Tap to open directions in maps app"
          >
            <Text style={styles.directionsIcon}>📍</Text>
            <Text style={styles.directionsText}>Directions</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.contactButton}
            onPress={(e) => handleContact(shelter, e)}
            accessible={true}
            accessibilityLabel="Contact this shelter"
            accessibilityHint="Tap to call or message shelter contact"
          >
            <Text style={styles.contactIcon}>📞</Text>
            <Text style={styles.contactText}>Contact</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <LinearGradient colors={Colors.gradientPrimary} style={styles.header}>
        <View>
          <Text style={styles.title}>Emergency Shelter</Text>
          <Text style={styles.subtitle}>Find or offer safe shelter during alerts</Text>
        </View>
      </LinearGradient>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search for shelters..."
            placeholderTextColor={Colors.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
            onSubmitEditing={handleSearch}
            returnKeyType="search"
            accessible={true}
            accessibilityLabel="Search shelters"
            accessibilityHint="Type to search for emergency shelters"
          />
        </View>
        <TouchableOpacity 
          style={styles.mapBtn}
          onPress={handleMapView}
          accessible={true}
          accessibilityLabel="View shelters on map"
          accessibilityHint="Tap to see all shelters on a map"
        >
          <Text style={styles.mapIcon}>🗺️</Text>
        </TouchableOpacity>
      </View>

      {/* Shelter Stats */}
      <View style={styles.statsContainer}>
        <TouchableOpacity 
          style={styles.statItem}
          onPress={() => Alert.alert('Available Shelters', '3 shelters currently available')}
          accessible={true}
          accessibilityLabel="3 shelters available"
        >
          <Text style={styles.statNumber}>3</Text>
          <Text style={styles.statLabel}>Available</Text>
        </TouchableOpacity>
        
        <View style={styles.statDivider} />
        
        <TouchableOpacity 
          style={styles.statItem}
          onPress={() => Alert.alert('Total Capacity', '395 total spots available')}
          accessible={true}
          accessibilityLabel="395 total spots"
        >
          <Text style={styles.statNumber}>395</Text>
          <Text style={styles.statLabel}>Total Spots</Text>
        </TouchableOpacity>
        
        <View style={styles.statDivider} />
        
        <TouchableOpacity 
          style={styles.statItem}
          onPress={() => Alert.alert('Occupied Spots', '395 spots currently occupied')}
          accessible={true}
          accessibilityLabel="395 spots occupied"
        >
          <Text style={styles.statNumber}>395</Text>
          <Text style={styles.statLabel}>Occupied</Text>
        </TouchableOpacity>
      </View>

      {/* Shelter List */}
      <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollView}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Nearby Shelters</Text>
          <TouchableOpacity 
            onPress={() => Alert.alert('All Shelters', 'Showing all available shelters')}
            accessible={true}
            accessibilityLabel="View all shelters"
          >
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>
        
        {shelters.map((shelter) => (
          <ShelterCard key={shelter.id} shelter={shelter} />
        ))}
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity 
        style={styles.fab}
        onPress={handleOfferShelter}
        accessible={true}
        accessibilityLabel="Offer your space as shelter"
        accessibilityHint="Tap to register your home or space as emergency shelter"
      >
        <LinearGradient colors={Colors.gradientPrimary} style={styles.fabGradient}>
          <Text style={styles.fabIcon}>🏠</Text>
          <Text style={styles.fabText}>Offer Shelter</Text>
        </LinearGradient>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingTop: Theme.spacing.xl,
    paddingBottom: Theme.spacing.lg,
    paddingHorizontal: Theme.spacing.lg,
    borderBottomLeftRadius: Theme.borderRadius.xl,
    borderBottomRightRadius: Theme.borderRadius.xl,
  },
  title: {
    ...Theme.typography.h1,
    color: 'white',
  },
  subtitle: {
    ...Theme.typography.caption,
    color: 'rgba(255,255,255,0.9)',
    marginTop: Theme.spacing.xs,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Theme.spacing.lg,
    paddingVertical: Theme.spacing.md,
    backgroundColor: Colors.card,
    marginTop: -Theme.spacing.md,
    marginHorizontal: Theme.spacing.lg,
    borderRadius: Theme.borderRadius.lg,
    ...Theme.shadows.md,
    zIndex: 1,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background,
    borderRadius: Theme.borderRadius.md,
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.sm,
    marginRight: Theme.spacing.md,
  },
  searchIcon: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginRight: Theme.spacing.sm,
  },
  searchInput: {
    flex: 1,
    ...Theme.typography.body,
    color: Colors.text,
  },
  mapBtn: {
    padding: Theme.spacing.sm,
    backgroundColor: Colors.background,
    borderRadius: Theme.borderRadius.md,
  },
  mapIcon: {
    fontSize: 16,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: Theme.spacing.lg,
    paddingHorizontal: Theme.spacing.lg,
    backgroundColor: Colors.card,
    marginHorizontal: Theme.spacing.lg,
    marginTop: Theme.spacing.md,
    borderRadius: Theme.borderRadius.lg,
    ...Theme.shadows.sm,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  statLabel: {
    ...Theme.typography.small,
    color: Colors.text,
    marginTop: Theme.spacing.xs,
  },
  statDivider: {
    width: 1,
    height: '70%',
    backgroundColor: Colors.border,
    alignSelf: 'center',
  },
  scrollView: {
    flex: 1,
    paddingTop: Theme.spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Theme.spacing.lg,
    marginBottom: Theme.spacing.md,
  },
  sectionTitle: {
    ...Theme.typography.h2,
    color: Colors.text,
  },
  seeAll: {
    ...Theme.typography.caption,
    color: Colors.primary,
    fontWeight: '600',
  },
  shelterCard: {
    backgroundColor: Colors.card,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.lg,
    marginHorizontal: Theme.spacing.lg,
    marginBottom: Theme.spacing.lg,
    ...Theme.shadows.md,
  },
  shelterCardSelected: {
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  shelterHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Theme.spacing.sm,
  },
  nameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  shelterIcon: {
    fontSize: 16,
    marginRight: Theme.spacing.sm,
  },
  shelterName: {
    ...Theme.typography.h3,
    color: Colors.text,
    flex: 1,
  },
  distanceBadge: {
    backgroundColor: Colors.primary + '20',
    paddingHorizontal: Theme.spacing.sm,
    paddingVertical: Theme.spacing.xs,
    borderRadius: Theme.borderRadius.sm,
  },
  distanceText: {
    ...Theme.typography.small,
    color: Colors.primary,
    fontWeight: '600',
  },
  shelterAddress: {
    ...Theme.typography.caption,
    color: Colors.textSecondary,
    marginBottom: Theme.spacing.md,
  },
  capacityContainer: {
    marginBottom: Theme.spacing.md,
  },
  capacityInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Theme.spacing.xs,
  },
  capacityIcon: {
    fontSize: 14,
    marginRight: Theme.spacing.sm,
  },
  capacityText: {
    ...Theme.typography.caption,
    color: Colors.text,
  },
  capacityBar: {
    height: 6,
    backgroundColor: Colors.background,
    borderRadius: 3,
    overflow: 'hidden',
  },
  capacityFill: {
    height: '100%',
  },
  amenitiesTitle: {
    ...Theme.typography.caption,
    color: Colors.text,
    fontWeight: '600',
    marginBottom: Theme.spacing.sm,
  },
  amenitiesContainer: {
    marginHorizontal: -Theme.spacing.xs,
    marginBottom: Theme.spacing.lg,
  },
  amenitiesContent: {
    paddingHorizontal: Theme.spacing.xs,
  },
  amenityTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background,
    paddingHorizontal: Theme.spacing.sm,
    paddingVertical: Theme.spacing.xs,
    borderRadius: Theme.borderRadius.sm,
    marginRight: Theme.spacing.sm,
  },
  amenityIcon: {
    fontSize: 12,
    color: Colors.success,
    marginRight: 4,
  },
  amenityText: {
    ...Theme.typography.small,
    color: Colors.text,
  },
  actions: {
    flexDirection: 'row',
    gap: Theme.spacing.md,
  },
  directionsButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary,
    paddingVertical: Theme.spacing.sm,
    borderRadius: Theme.borderRadius.md,
  },
  directionsIcon: {
    fontSize: 14,
    color: 'white',
    marginRight: Theme.spacing.xs,
  },
  directionsText: {
    ...Theme.typography.caption,
    color: 'white',
    fontWeight: '600',
  },
  contactButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.background,
    paddingVertical: Theme.spacing.sm,
    borderRadius: Theme.borderRadius.md,
  },
  contactIcon: {
    fontSize: 14,
    color: Colors.text,
    marginRight: Theme.spacing.xs,
  },
  contactText: {
    ...Theme.typography.caption,
    color: Colors.text,
    fontWeight: '600',
  },
  fab: {
    position: 'absolute',
    right: Theme.spacing.lg,
    bottom: Theme.spacing.xl,
    borderRadius: Theme.borderRadius.round,
    overflow: 'hidden',
    ...Theme.shadows.lg,
  },
  fabGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Theme.spacing.lg,
    paddingVertical: Theme.spacing.md,
    borderRadius: Theme.borderRadius.round,
  },
  fabIcon: {
    fontSize: 16,
    color: 'white',
    marginRight: Theme.spacing.sm,
  },
  fabText: {
    ...Theme.typography.body,
    color: 'white',
    fontWeight: '600',
  },
});