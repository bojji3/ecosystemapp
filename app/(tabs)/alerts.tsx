import Colors from '@/constants/Colors';
import Theme from '@/constants/Theme';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AlertsScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [liveAlerts, setLiveAlerts] = useState(true);

  const alerts = [
    { 
      id: 1,
      type: 'flood', 
      title: 'Severe Flood Warning', 
      location: 'Naga City Center', 
      severity: 'high', 
      time: '2 hours ago',
      description: 'Water levels expected to rise 1.5 meters in low-lying areas. Immediate evacuation recommended.',
      affected: ['Barangay Pacol', 'City Proper', 'Tabuco Area']
    },
    { 
      id: 2,
      type: 'storm', 
      title: 'Tropical Storm Alert', 
      location: 'Camarines Sur Province', 
      severity: 'medium', 
      time: '1 day ago',
      description: 'Strong winds and heavy rainfall expected through tomorrow. Secure outdoor items.',
      affected: ['All coastal areas', 'Low-lying regions']
    },
    { 
      id: 3,
      type: 'earthquake', 
      title: 'Earthquake Advisory', 
      location: 'Bicol Region', 
      severity: 'low', 
      time: '3 days ago',
      description: 'Minor seismic activity detected. No damage reported.',
      affected: ['Monitoring ongoing']
    },
  ];

  const getAlertColor = (type: string) => {
    switch(type) {
      case 'flood': return Colors.flood;
      case 'storm': return Colors.storm;
      case 'earthquake': return Colors.earthquake;
      case 'fire': return Colors.fire;
      default: return Colors.primary;
    }
  };

  const handleSearch = () => {
    if (searchQuery.trim()) {
      Alert.alert('Search Results', `Searching for: "${searchQuery}"`);
    }
  };

  const handleFilter = () => {
    Alert.alert(
      'Filter Alerts',
      'Select alert type to filter:',
      [
        { text: 'All Alerts', onPress: () => setFilterType('all') },
        { text: 'Flood Warnings', onPress: () => setFilterType('flood') },
        { text: 'Storm Alerts', onPress: () => setFilterType('storm') },
        { text: 'Earthquake', onPress: () => setFilterType('earthquake') },
        { text: 'Cancel', style: 'cancel' }
      ]
    );
  };

  const handleLiveToggle = () => {
    setLiveAlerts(!liveAlerts);
    Alert.alert(
      liveAlerts ? 'Live Alerts Disabled' : 'Live Alerts Enabled',
      liveAlerts ? 'You will no longer receive live updates' : 'You will receive live emergency alerts'
    );
  };

  const handleAlertPress = (alert: any) => {
    router.push({
      pathname: '/modal',
      params: { 
        screen: 'alert-details',
        id: alert.id,
        type: alert.type,
        title: alert.title,
        severity: alert.severity,
        location: alert.location,
        description: alert.description,
        affected: JSON.stringify(alert.affected)
      }
    });
  };

  const handleStatusFilter = (status: string) => {
    Alert.alert(`Filtering ${status} alerts`, `Showing ${status.toLowerCase()} alerts only`);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <LinearGradient colors={Colors.gradientPrimary} style={styles.header}>
        <View>
          <Text style={styles.title}>Emergency Alerts</Text>
          <Text style={styles.subtitle}>Real-time warnings & updates</Text>
        </View>
        
        <TouchableOpacity 
          style={[styles.filterBtn, { backgroundColor: liveAlerts ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.2)' }]}
          onPress={handleLiveToggle}
          accessible={true}
          accessibilityLabel={liveAlerts ? 'Live alerts enabled' : 'Live alerts disabled'}
          accessibilityHint="Tap to toggle live alerts"
        >
          <Text style={styles.filterIcon}>⚡</Text>
          <Text style={styles.filterText}>Live</Text>
        </TouchableOpacity>
      </LinearGradient>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search alerts..."
            placeholderTextColor={Colors.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
            onSubmitEditing={handleSearch}
            returnKeyType="search"
            accessible={true}
            accessibilityLabel="Search alerts"
            accessibilityHint="Type to search for specific alerts"
          />
        </View>
        <TouchableOpacity 
          style={styles.filterButton}
          onPress={handleFilter}
          accessible={true}
          accessibilityLabel="Filter alerts"
          accessibilityHint="Tap to filter alerts by type"
        >
          <Text style={styles.filterButtonIcon}>⏰</Text>
        </TouchableOpacity>
      </View>

      {/* Alert Status */}
      <View style={styles.statusContainer}>
        <TouchableOpacity 
          style={styles.statusItem}
          onPress={() => handleStatusFilter('Active')}
          accessible={true}
          accessibilityLabel="2 active alerts"
          accessibilityHint="Tap to view active alerts"
        >
          <View style={[styles.statusDot, { backgroundColor: Colors.danger }]} />
          <Text style={styles.statusText}>Active: 2</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.statusItem}
          onPress={() => handleStatusFilter('Warning')}
          accessible={true}
          accessibilityLabel="1 warning alert"
          accessibilityHint="Tap to view warning alerts"
        >
          <View style={[styles.statusDot, { backgroundColor: Colors.warning }]} />
          <Text style={styles.statusText}>Warning: 1</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.statusItem}
          onPress={() => handleStatusFilter('Resolved')}
          accessible={true}
          accessibilityLabel="8 resolved alerts"
          accessibilityHint="Tap to view resolved alerts"
        >
          <View style={[styles.statusDot, { backgroundColor: Colors.success }]} />
          <Text style={styles.statusText}>Resolved: 8</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollView}>
        {alerts.map((alert) => (
          <TouchableOpacity 
            key={alert.id}
            style={styles.alertCard}
            onPress={() => handleAlertPress(alert)}
            accessible={true}
            accessibilityLabel={`${alert.type} alert: ${alert.title}`}
            accessibilityHint="Tap to view detailed alert information"
          >
            {/* Alert Header */}
            <View style={styles.alertHeader}>
              <View style={styles.alertTypeContainer}>
                <LinearGradient 
                  colors={[getAlertColor(alert.type) + '40', getAlertColor(alert.type) + '20']}
                  style={styles.alertTypeBadge}
                >
                  <Text style={styles.alertTypeIcon}>
                    {alert.type === 'flood' ? '🌊' : 
                     alert.type === 'storm' ? '🌀' : 
                     alert.type === 'earthquake' ? '🌍' : '🔥'}
                  </Text>
                  <Text style={[styles.alertTypeText, { color: getAlertColor(alert.type) }]}>
                    {alert.type.toUpperCase()}
                  </Text>
                </LinearGradient>
              </View>
              
              <View style={[
                styles.severityBadge,
                { backgroundColor: alert.severity === 'high' ? Colors.danger + '20' : 
                                alert.severity === 'medium' ? Colors.warning + '20' : 
                                Colors.success + '20' }
              ]}>
                <View style={[
                  styles.severityDot,
                  { backgroundColor: alert.severity === 'high' ? Colors.danger : 
                                  alert.severity === 'medium' ? Colors.warning : 
                                  Colors.success }
                ]} />
                <Text style={[
                  styles.severityText,
                  { color: alert.severity === 'high' ? Colors.danger : 
                          alert.severity === 'medium' ? Colors.warning : 
                          Colors.success }
                ]}>
                  {alert.severity.toUpperCase()}
                </Text>
              </View>
            </View>

            {/* Alert Content */}
            <Text style={styles.alertTitle}>{alert.title}</Text>
            <Text style={styles.alertDescription}>{alert.description}</Text>
            
            {/* Affected Areas */}
            <View style={styles.affectedContainer}>
              <Text style={styles.affectedTitle}>Affected Areas:</Text>
              <ScrollView 
                horizontal 
                showsHorizontalScrollIndicator={false}
                style={styles.affectedTags}
                contentContainerStyle={styles.affectedTagsContent}
              >
                {alert.affected.map((area, i) => (
                  <TouchableOpacity 
                    key={i} 
                    style={styles.affectedTag}
                    onPress={() => Alert.alert('Area Info', area)}
                  >
                    <Text style={styles.affectedTagText}>{area}</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>

            {/* Footer */}
            <View style={styles.alertFooter}>
              <View style={styles.locationTime}>
                <TouchableOpacity 
                  onPress={() => Alert.alert('Location', alert.location)}
                  accessible={true}
                  accessibilityLabel={`Location: ${alert.location}`}
                >
                  <Text style={styles.location}>📍 {alert.location}</Text>
                </TouchableOpacity>
                <Text style={styles.time}>🕐 {alert.time}</Text>
              </View>
              <TouchableOpacity 
                style={styles.actionButton}
                onPress={() => handleAlertPress(alert)}
                accessible={true}
                accessibilityLabel="View alert details"
                accessibilityHint="Tap to view complete alert information"
              >
                <LinearGradient colors={Colors.gradientPrimary} style={styles.actionButtonGradient}>
                  <Text style={styles.actionButtonText}>View Details</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        ))}

        {/* Refresh Button */}
        <TouchableOpacity 
          style={styles.refreshButton}
          onPress={() => {
            Alert.alert('Refreshing', 'Checking for new alerts...');
            setTimeout(() => Alert.alert('Updated', 'No new alerts found.'), 1000);
          }}
          accessible={true}
          accessibilityLabel="Refresh alerts"
          accessibilityHint="Tap to check for new emergency alerts"
        >
          <Text style={styles.refreshButtonText}>🔄 Refresh Alerts</Text>
        </TouchableOpacity>
      </ScrollView>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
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
  filterBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.sm,
    borderRadius: Theme.borderRadius.round,
  },
  filterIcon: {
    fontSize: 16,
    marginRight: Theme.spacing.xs,
    color: 'white',
  },
  filterText: {
    ...Theme.typography.caption,
    color: 'white',
    fontWeight: '600',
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
  filterButton: {
    padding: Theme.spacing.sm,
    backgroundColor: Colors.background,
    borderRadius: Theme.borderRadius.md,
  },
  filterButtonIcon: {
    fontSize: 16,
  },
  statusContainer: {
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
  statusItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: Theme.spacing.xs,
  },
  statusText: {
    ...Theme.typography.caption,
    color: Colors.text,
    fontWeight: '500',
  },
  scrollView: {
    flex: 1,
    paddingTop: Theme.spacing.lg,
  },
  alertCard: {
    backgroundColor: Colors.card,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.lg,
    marginHorizontal: Theme.spacing.lg,
    marginBottom: Theme.spacing.lg,
    ...Theme.shadows.md,
  },
  alertHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Theme.spacing.md,
  },
  alertTypeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  alertTypeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Theme.spacing.sm,
    paddingVertical: Theme.spacing.xs,
    borderRadius: Theme.borderRadius.sm,
  },
  alertTypeIcon: {
    fontSize: 16,
    marginRight: Theme.spacing.xs,
  },
  alertTypeText: {
    ...Theme.typography.small,
    fontWeight: '600',
  },
  severityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Theme.spacing.sm,
    paddingVertical: Theme.spacing.xs,
    borderRadius: Theme.borderRadius.sm,
  },
  severityDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: Theme.spacing.xs,
  },
  severityText: {
    ...Theme.typography.small,
    fontWeight: '600',
  },
  alertTitle: {
    ...Theme.typography.h3,
    color: Colors.text,
    marginBottom: Theme.spacing.sm,
  },
  alertDescription: {
    ...Theme.typography.body,
    color: Colors.textSecondary,
    lineHeight: 22,
    marginBottom: Theme.spacing.md,
  },
  affectedContainer: {
    marginBottom: Theme.spacing.lg,
  },
  affectedTitle: {
    ...Theme.typography.caption,
    color: Colors.text,
    fontWeight: '600',
    marginBottom: Theme.spacing.sm,
  },
  affectedTags: {
    marginHorizontal: -Theme.spacing.xs,
  },
  affectedTagsContent: {
    paddingHorizontal: Theme.spacing.xs,
  },
  affectedTag: {
    backgroundColor: Colors.background,
    paddingHorizontal: Theme.spacing.sm,
    paddingVertical: Theme.spacing.xs,
    borderRadius: Theme.borderRadius.sm,
    marginRight: Theme.spacing.sm,
  },
  affectedTagText: {
    ...Theme.typography.small,
    color: Colors.text,
  },
  alertFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  locationTime: {
    flex: 1,
  },
  location: {
    ...Theme.typography.small,
    color: Colors.textSecondary,
    marginBottom: Theme.spacing.xs,
    textDecorationLine: 'underline',
  },
  time: {
    ...Theme.typography.small,
    color: Colors.textSecondary,
  },
  actionButton: {
    borderRadius: Theme.borderRadius.md,
    overflow: 'hidden',
  },
  actionButtonGradient: {
    paddingHorizontal: Theme.spacing.lg,
    paddingVertical: Theme.spacing.sm,
    borderRadius: Theme.borderRadius.md,
  },
  actionButtonText: {
    ...Theme.typography.caption,
    color: 'white',
    fontWeight: '600',
  },
  refreshButton: {
    backgroundColor: Colors.primary + '10',
    padding: Theme.spacing.lg,
    marginHorizontal: Theme.spacing.lg,
    marginBottom: Theme.spacing.xl,
    borderRadius: Theme.borderRadius.lg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.primary + '30',
    ...Theme.shadows.sm,
  },
  refreshButtonText: {
    ...Theme.typography.body,
    color: Colors.primary,
    fontWeight: '600',
  },
});