import Colors from '@/constants/Colors';
import Theme from '@/constants/Theme';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ModalScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { screen, ...otherParams } = params;

  const handleClose = () => {
    router.back();
  };

  const handleCall = (phoneNumber: string) => {
    Alert.alert(
      'Call',
      `Call ${phoneNumber}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Call', 
          onPress: () => {
            // In a real app: Linking.openURL(`tel:${phoneNumber}`);
            Alert.alert('Calling', `Would call: ${phoneNumber}`);
          }
        }
      ]
    );
  };

  const handleMessage = (phoneNumber: string) => {
    Alert.alert(
      'Message',
      `Message ${phoneNumber}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Message', 
          onPress: () => {
            // In a real app: Linking.openURL(`sms:${phoneNumber}`);
            Alert.alert('Messaging', `Would message: ${phoneNumber}`);
          }
        }
      ]
    );
  };

  const renderAlertDetails = () => {
    const severityColor = otherParams.severity === 'high' ? Colors.danger : 
                         otherParams.severity === 'medium' ? Colors.warning : 
                         Colors.success;

    const affectedAreas = otherParams.affected ? JSON.parse(otherParams.affected as string) : [];

    return (
      <ScrollView style={styles.content}>
        <View style={styles.headerSection}>
          <View style={[
            styles.typeBadge,
            { backgroundColor: severityColor + '20' }
          ]}>
            <Text style={[
              styles.typeText,
              { color: severityColor }
            ]}>
              {otherParams.type?.toString().toUpperCase() || 'ALERT'}
            </Text>
          </View>
          
          <Text style={styles.detailTitle}>{otherParams.title}</Text>
          
          <View style={styles.locationContainer}>
            <Text style={styles.locationIcon}>📍</Text>
            <Text style={styles.locationText}>{otherParams.location}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>
            {otherParams.description || 'No description available.'}
          </Text>
        </View>

        {affectedAreas.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Affected Areas</Text>
            {affectedAreas.map((area: string, index: number) => (
              <View key={index} style={styles.itemRow}>
                <Text style={styles.itemBullet}>•</Text>
                <Text style={styles.itemText}>{area}</Text>
              </View>
            ))}
          </View>
        )}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Safety Instructions</Text>
          <View style={styles.instructionsList}>
            <View style={styles.instructionItem}>
              <Text style={styles.instructionNumber}>1</Text>
              <Text style={styles.instructionText}>Stay indoors and avoid unnecessary travel</Text>
            </View>
            <View style={styles.instructionItem}>
              <Text style={styles.instructionNumber}>2</Text>
              <Text style={styles.instructionText}>Keep emergency supplies ready</Text>
            </View>
            <View style={styles.instructionItem}>
              <Text style={styles.instructionNumber}>3</Text>
              <Text style={styles.instructionText}>Follow official updates</Text>
            </View>
            <View style={styles.instructionItem}>
              <Text style={styles.instructionNumber}>4</Text>
              <Text style={styles.instructionText}>Check on neighbors if safe</Text>
            </View>
          </View>
        </View>

        <View style={styles.actions}>
          <TouchableOpacity 
            style={styles.primaryButton}
            onPress={() => Alert.alert('Emergency Info', 'Showing emergency information')}
          >
            <LinearGradient colors={Colors.gradientPrimary} style={styles.buttonGradient}>
              <Text style={styles.buttonText}>Emergency Info</Text>
            </LinearGradient>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.secondaryButton}
            onPress={() => Alert.alert('Share Alert', 'Alert shared with contacts')}
          >
            <Text style={styles.secondaryButtonText}>Share Alert</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  };

  const renderResourceDetails = () => {
    const isRequest = otherParams.type === 'request';
    const items = otherParams.items ? JSON.parse(otherParams.items as string) : [];

    return (
      <ScrollView style={styles.content}>
        <View style={styles.headerSection}>
          <View style={[
            styles.typeBadge,
            { backgroundColor: isRequest ? Colors.danger + '20' : Colors.success + '20' }
          ]}>
            <Text style={[
              styles.typeText,
              { color: isRequest ? Colors.danger : Colors.success }
            ]}>
              {isRequest ? 'REQUEST' : 'DONATION'}
            </Text>
          </View>
          
          <Text style={styles.detailTitle}>{otherParams.title}</Text>
          
          <View style={styles.userInfo}>
            <View style={styles.userAvatar}>
              <Text style={styles.userInitial}>
                {(otherParams.user as string)?.split(' ').map((n: string) => n[0]).join('') || 'U'}
              </Text>
            </View>
            <View>
              <Text style={styles.userName}>{otherParams.user || 'User'}</Text>
              <Text style={styles.userLocation}>📍 {otherParams.location || 'Location not specified'}</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>
            {otherParams.description || 'No description provided.'}
          </Text>
        </View>

        {items.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              {isRequest ? 'Items Needed' : 'Items Available'}
            </Text>
            {items.map((item: string, index: number) => (
              <View key={index} style={styles.itemRow}>
                <Text style={styles.itemBullet}>•</Text>
                <Text style={styles.itemText}>{item}</Text>
              </View>
            ))}
          </View>
        )}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Contact Information</Text>
          {otherParams.contact ? (
            <View style={styles.contactButtons}>
              <TouchableOpacity 
                style={styles.contactButton}
                onPress={() => handleCall(otherParams.contact as string)}
              >
                <Text style={styles.contactButtonText}>📞 Call</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.contactButton}
                onPress={() => handleMessage(otherParams.contact as string)}
              >
                <Text style={styles.contactButtonText}>💬 Message</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <Text style={styles.noContact}>Contact information not available</Text>
          )}
        </View>

        <View style={styles.actions}>
          {isRequest ? (
            <>
              <TouchableOpacity 
                style={styles.primaryButton}
                onPress={() => Alert.alert('Thank You!', 'You have offered to help. The requester will be notified.')}
              >
                <LinearGradient colors={Colors.gradientPrimary} style={styles.buttonGradient}>
                  <Text style={styles.buttonText}>Offer Help</Text>
                </LinearGradient>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.secondaryButton}
                onPress={() => Alert.alert('Message', 'Opening messaging app...')}
              >
                <Text style={styles.secondaryButtonText}>Message Requester</Text>
              </TouchableOpacity>
            </>
          ) : (
            <>
              <TouchableOpacity 
                style={styles.primaryButton}
                onPress={() => Alert.alert('Success!', 'You have claimed these items. The donor will contact you.')}
              >
                <LinearGradient colors={Colors.gradientSuccess} style={styles.buttonGradient}>
                  <Text style={styles.buttonText}>Claim Items</Text>
                </LinearGradient>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.secondaryButton}
                onPress={() => Alert.alert('Message', 'Opening messaging app...')}
              >
                <Text style={styles.secondaryButtonText}>Contact Donor</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </ScrollView>
    );
  };

  const renderShelterDetails = () => {
    const amenities = otherParams.amenities ? JSON.parse(otherParams.amenities as string) : [];
    const capacity = otherParams.capacity || '0/0';

    return (
      <ScrollView style={styles.content}>
        <View style={styles.headerSection}>
          <Text style={styles.detailTitle}>{otherParams.name}</Text>
          
          <View style={styles.locationContainer}>
            <Text style={styles.locationIcon}>📍</Text>
            <Text style={styles.locationText}>{otherParams.address}</Text>
          </View>

          <View style={styles.capacityContainer}>
            <Text style={styles.capacityLabel}>Capacity:</Text>
            <Text style={styles.capacityValue}>{capacity}</Text>
          </View>
        </View>

        {amenities.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Available Amenities</Text>
            <View style={styles.amenitiesGrid}>
              {amenities.map((amenity: string, index: number) => (
                <View key={index} style={styles.amenityItem}>
                  <Text style={styles.amenityIcon}>✓</Text>
                  <Text style={styles.amenityText}>{amenity}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Shelter Rules</Text>
          <View style={styles.rulesList}>
            <View style={styles.ruleItem}>
              <Text style={styles.ruleNumber}>1</Text>
              <Text style={styles.ruleText}>Respect other shelter residents</Text>
            </View>
            <View style={styles.ruleItem}>
              <Text style={styles.ruleNumber}>2</Text>
              <Text style={styles.ruleText}>Keep the space clean and organized</Text>
            </View>
            <View style={styles.ruleItem}>
              <Text style={styles.ruleNumber}>3</Text>
              <Text style={styles.ruleText}>Follow staff instructions</Text>
            </View>
            <View style={styles.ruleItem}>
              <Text style={styles.ruleNumber}>4</Text>
              <Text style={styles.ruleText}>Report any issues to shelter staff</Text>
            </View>
          </View>
        </View>

        {otherParams.contact && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Contact Information</Text>
            <View style={styles.contactButtons}>
              <TouchableOpacity 
                style={styles.contactButton}
                onPress={() => handleCall(otherParams.contact as string)}
              >
                <Text style={styles.contactButtonText}>📞 Call Shelter</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.contactButton}
                onPress={() => handleMessage(otherParams.contact as string)}
              >
                <Text style={styles.contactButtonText}>💬 Message</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        <View style={styles.actions}>
          <TouchableOpacity 
            style={styles.primaryButton}
            onPress={() => Alert.alert('Directions', 'Opening maps with directions...')}
          >
            <LinearGradient colors={Colors.gradientPrimary} style={styles.buttonGradient}>
              <Text style={styles.buttonText}>Get Directions</Text>
            </LinearGradient>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.secondaryButton}
            onPress={() => Alert.alert('Check In', 'Checking into shelter...')}
          >
            <Text style={styles.secondaryButtonText}>Check In to Shelter</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  };

  const renderDefaultModal = () => {
    return (
      <View style={styles.content}>
        <Text style={styles.detailTitle}>Modal Content</Text>
        <Text style={styles.description}>
          This modal screen would show detailed information based on what was clicked.
        </Text>
        
        <TouchableOpacity 
          style={styles.primaryButton}
          onPress={handleClose}
        >
          <LinearGradient colors={Colors.gradientPrimary} style={styles.buttonGradient}>
            <Text style={styles.buttonText}>Close</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    );
  };

  const getModalTitle = () => {
    switch(screen) {
      case 'alert-details': return 'Alert Details';
      case 'resource-details': return 'Item Details';
      case 'shelter-details': return 'Shelter Details';
      case 'emergency-alert': return 'Emergency Alert';
      case 'edit-profile': return 'Edit Profile';
      case 'settings': return 'Settings';
      case 'help-support': return 'Help & Support';
      case 'offer-shelter': return 'Offer Shelter';
      case 'emergency-contact': return 'Emergency Contact';
      default: return 'Details';
    }
  };

  const renderContent = () => {
    switch(screen) {
      case 'alert-details':
        return renderAlertDetails();
      case 'resource-details':
        return renderResourceDetails();
      case 'shelter-details':
        return renderShelterDetails();
      default:
        return renderDefaultModal();
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{getModalTitle()}</Text>
        <TouchableOpacity 
          onPress={handleClose}
          accessible={true}
          accessibilityLabel="Close modal"
          accessibilityHint="Tap to close this details screen"
        >
          <Text style={styles.closeIcon}>✕</Text>
        </TouchableOpacity>
      </View>
      
      {renderContent()}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Theme.spacing.lg,
    paddingVertical: Theme.spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  title: {
    ...Theme.typography.h2,
    color: Colors.text,
  },
  closeIcon: {
    fontSize: 24,
    color: Colors.textSecondary,
    padding: Theme.spacing.xs,
  },
  content: {
    flex: 1,
    padding: Theme.spacing.lg,
  },
  headerSection: {
    marginBottom: Theme.spacing.xl,
  },
  typeBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.xs,
    borderRadius: Theme.borderRadius.sm,
    marginBottom: Theme.spacing.md,
  },
  typeText: {
    ...Theme.typography.caption,
    fontWeight: '600',
  },
  detailTitle: {
    ...Theme.typography.h1,
    color: Colors.text,
    marginBottom: Theme.spacing.md,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Theme.spacing.sm,
  },
  locationIcon: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginRight: Theme.spacing.sm,
  },
  locationText: {
    ...Theme.typography.body,
    color: Colors.text,
  },
  capacityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  capacityLabel: {
    ...Theme.typography.body,
    color: Colors.text,
    fontWeight: '600',
    marginRight: Theme.spacing.sm,
  },
  capacityValue: {
    ...Theme.typography.body,
    color: Colors.primary,
    fontWeight: '600',
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Theme.spacing.md,
  },
  userAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.primary + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Theme.spacing.md,
  },
  userInitial: {
    ...Theme.typography.h3,
    color: Colors.primary,
  },
  userName: {
    ...Theme.typography.body,
    color: Colors.text,
    fontWeight: '600',
    marginBottom: Theme.spacing.xs,
  },
  userLocation: {
    ...Theme.typography.caption,
    color: Colors.textSecondary,
  },
  section: {
    marginBottom: Theme.spacing.xl,
  },
  sectionTitle: {
    ...Theme.typography.h3,
    color: Colors.text,
    marginBottom: Theme.spacing.md,
  },
  description: {
    ...Theme.typography.body,
    color: Colors.text,
    lineHeight: 24,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: Theme.spacing.sm,
  },
  itemBullet: {
    fontSize: 16,
    color: Colors.primary,
    marginRight: Theme.spacing.sm,
    lineHeight: 24,
  },
  itemText: {
    ...Theme.typography.body,
    color: Colors.text,
    flex: 1,
    lineHeight: 24,
  },
  instructionsList: {
    gap: Theme.spacing.md,
  },
  instructionItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  instructionNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.primary,
    color: 'white',
    textAlign: 'center',
    lineHeight: 24,
    marginRight: Theme.spacing.md,
    fontWeight: '600',
  },
  instructionText: {
    ...Theme.typography.body,
    color: Colors.text,
    flex: 1,
    lineHeight: 24,
  },
  amenitiesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Theme.spacing.sm,
  },
  amenityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background,
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.sm,
    borderRadius: Theme.borderRadius.md,
    minWidth: '45%',
  },
  amenityIcon: {
    fontSize: 14,
    color: Colors.success,
    marginRight: Theme.spacing.sm,
  },
  amenityText: {
    ...Theme.typography.caption,
    color: Colors.text,
  },
  rulesList: {
    gap: Theme.spacing.md,
  },
  ruleItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  ruleNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.primary + '20',
    color: Colors.primary,
    textAlign: 'center',
    lineHeight: 24,
    marginRight: Theme.spacing.md,
    fontWeight: '600',
  },
  ruleText: {
    ...Theme.typography.body,
    color: Colors.text,
    flex: 1,
    lineHeight: 24,
  },
  contactButtons: {
    flexDirection: 'row',
    gap: Theme.spacing.md,
  },
  contactButton: {
    flex: 1,
    backgroundColor: Colors.primary + '10',
    padding: Theme.spacing.md,
    borderRadius: Theme.borderRadius.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.primary + '30',
  },
  contactButtonText: {
    ...Theme.typography.body,
    color: Colors.primary,
    fontWeight: '600',
  },
  noContact: {
    ...Theme.typography.body,
    color: Colors.textSecondary,
    fontStyle: 'italic',
  },
  actions: {
    gap: Theme.spacing.md,
    marginTop: Theme.spacing.xl,
  },
  primaryButton: {
    borderRadius: Theme.borderRadius.md,
    overflow: 'hidden',
  },
  buttonGradient: {
    paddingVertical: Theme.spacing.lg,
    alignItems: 'center',
    borderRadius: Theme.borderRadius.md,
  },
  buttonText: {
    ...Theme.typography.body,
    color: 'white',
    fontWeight: '600',
  },
  secondaryButton: {
    paddingVertical: Theme.spacing.lg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Theme.borderRadius.md,
  },
  secondaryButtonText: {
    ...Theme.typography.body,
    color: Colors.text,
    fontWeight: '600',
  },
});