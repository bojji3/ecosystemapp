import Colors from '@/constants/Colors';
import Theme from '@/constants/Theme';
import { FontAwesome, FontAwesome5, Ionicons, MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  const router = useRouter();
  const [notificationCount, setNotificationCount] = useState(3);

  // Enhanced quick actions with high-quality icons
  const quickActions = [
    { 
      id: 1, 
      icon: 'package-variant-closed' as keyof typeof MaterialCommunityIcons.glyphMap, 
      iconSet: 'MaterialCommunityIcons',
      title: 'Share Goods', 
      subtitle: 'Donate or request items', 
      screen: 'share',
      color: Colors.primary
    },
    { 
      id: 2, 
      icon: 'home-heart' as keyof typeof MaterialCommunityIcons.glyphMap,
      iconSet: 'MaterialCommunityIcons',
      title: 'Emergency Shelter', 
      subtitle: 'Find or offer shelter', 
      screen: 'shelter',
      color: Colors.success
    },
    { 
      id: 3, 
      icon: 'alert-circle-outline' as keyof typeof MaterialCommunityIcons.glyphMap,
      iconSet: 'MaterialCommunityIcons',
      title: 'Community Alerts', 
      subtitle: 'Latest announcements', 
      screen: 'alerts',
      color: Colors.warning
    },
    { 
      id: 4, 
      icon: 'hands-helping' as keyof typeof FontAwesome5.glyphMap,
      iconSet: 'FontAwesome5',
      title: 'Volunteer', 
      subtitle: 'Join relief efforts', 
      screen: 'profile',
      color: Colors.secondary
    },
    { 
      id: 5, 
      icon: 'map-marker-radius' as keyof typeof MaterialCommunityIcons.glyphMap,
      iconSet: 'MaterialCommunityIcons',
      title: 'Safe Routes', 
      subtitle: 'Find safe pathways', 
      screen: 'modal',
      params: { screen: 'safe-routes' },
      color: Colors.info
    },
  ];

  const recentAlerts = [
    { 
      id: 1, 
      type: 'flood', 
      title: 'Flood Warning', 
      location: 'Naga City Center', 
      severity: 'high', 
      time: '2h ago',
      icon: 'weather-pouring' as keyof typeof MaterialCommunityIcons.glyphMap
    },
    { 
      id: 2, 
      type: 'storm', 
      title: 'Storm Alert', 
      location: 'Camarines Sur', 
      severity: 'medium', 
      time: '1d ago',
      icon: 'weather-hurricane' as keyof typeof MaterialCommunityIcons.glyphMap
    },
    { 
      id: 3, 
      type: 'earthquake', 
      title: 'Earthquake Advisory', 
      location: 'Bicol Region', 
      severity: 'low', 
      time: '3d ago',
      icon: 'earth' as keyof typeof MaterialCommunityIcons.glyphMap
    },
  ];

  const topHelpers = [
    { id: 1, name: 'Maria Santos', donations: 12, shelters: 5, initials: 'MS', rank: 1 },
    { id: 2, name: 'Juan Dela Cruz', donations: 8, shelters: 3, initials: 'JD', rank: 2 },
    { id: 3, name: 'Pedro Reyes', donations: 6, shelters: 2, initials: 'PR', rank: 3 },
  ];

  const handleNotificationPress = () => {
    router.push('/(tabs)/alerts');
  };

  const handleQuickAction = (action: any) => {
    if (action.params) {
      router.push({
        pathname: action.screen,
        params: action.params
      });
    } else {
      router.push(`/(tabs)/${action.screen}`);
    }
  };

  const handleAlertPress = (alert: any) => {
    router.push({
      pathname: '/modal',
      params: { 
        screen: 'alert-details',
        id: alert.id,
        type: alert.type,
        title: alert.title,
        severity: alert.severity
      }
    });
  };

  const handleEmergencyAlert = () => {
    router.push({
      pathname: '/modal',
      params: { 
        screen: 'emergency-alert',
        title: 'Severe Weather Alert',
        type: 'weather'
      }
    });
  };

  const handleSeeAll = (type: 'alerts' | 'actions' | 'helpers') => {
    if (type === 'alerts') {
      router.push('/(tabs)/alerts');
    } else if (type === 'helpers') {
      router.push('/modal?screen=top-helpers');
    } else {
      Alert.alert('All Actions', 'This would show all quick actions');
    }
  };

  const renderIcon = (iconSet: string, iconName: any, color: string, size: number = 24) => {
    switch (iconSet) {
      case 'Ionicons':
        return <Ionicons name={iconName} size={size} color={color} />;
      case 'MaterialCommunityIcons':
        return <MaterialCommunityIcons name={iconName} size={size} color={color} />;
      case 'FontAwesome5':
        return <FontAwesome5 name={iconName} size={size} color={color} />;
      case 'MaterialIcons':
        return <MaterialIcons name={iconName} size={size} color={color} />;
      case 'FontAwesome':
        return <FontAwesome name={iconName} size={size} color={color} />;
      default:
        return <MaterialCommunityIcons name="help-circle" size={size} color={color} />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return Colors.danger;
      case 'medium': return Colors.warning;
      case 'low': return Colors.success;
      default: return Colors.textSecondary;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollView}>
        {/* Header Section */}
        <LinearGradient 
          colors={Colors.gradientPrimary} 
          style={styles.header}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
        >
          <View style={styles.headerTop}>
            <View style={styles.userInfo}>
              <Text style={styles.welcome}>Welcome back,</Text>
              <Text style={styles.userName}>Juan Dela Cruz</Text>
              <View style={styles.locationContainer}>
                <Ionicons name="location-sharp" size={14} color="rgba(255,255,255,0.9)" />
                <Text style={styles.location}>Naga City, Camarines Sur</Text>
              </View>
            </View>
            <TouchableOpacity 
              style={styles.notificationBtn}
              onPress={handleNotificationPress}
              accessible={true}
              accessibilityLabel={`Notifications, ${notificationCount} unread`}
            >
              <Ionicons name="notifications-outline" size={24} color="white" />
              {notificationCount > 0 && (
                <View style={styles.notificationBadge}>
                  <Text style={styles.notificationBadgeText}>
                    {notificationCount > 9 ? '9+' : notificationCount}
                  </Text>
                </View>
              )}
            </TouchableOpacity>
          </View>
          
          {/* Stats Cards */}
          <View style={styles.statsContainer}>
            <TouchableOpacity 
              style={styles.statCard}
              onPress={() => router.push('/(tabs)/share')}
            >
              <View style={[styles.statIconContainer, { backgroundColor: Colors.primary + '20' }]}>
                <FontAwesome5 name="hands-helping" size={20} color={Colors.primary} />
              </View>
              <Text style={styles.statNumber}>12</Text>
              <Text style={styles.statLabel}>People Helped</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.statCard}
              onPress={() => router.push('/(tabs)/share')}
            >
              <View style={[styles.statIconContainer, { backgroundColor: Colors.success + '20' }]}>
                <MaterialIcons name="request-page" size={20} color={Colors.success} />
              </View>
              <Text style={styles.statNumber}>5</Text>
              <Text style={styles.statLabel}>Active Requests</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.statCard}
              onPress={() => router.push('/(tabs)/shelter')}
            >
              <View style={[styles.statIconContainer, { backgroundColor: Colors.secondary + '20' }]}>
                <Ionicons name="home-outline" size={20} color={Colors.secondary} />
              </View>
              <Text style={styles.statNumber}>3</Text>
              <Text style={styles.statLabel}>Shelters Open</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* Emergency Alert Banner */}
        <TouchableOpacity 
          style={styles.emergencyAlert}
          onPress={handleEmergencyAlert}
          activeOpacity={0.9}
        >
          <LinearGradient
            colors={['#FF6B6B', '#FF8E8E']}
            style={styles.emergencyAlertGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <View style={styles.alertContent}>
              <View style={styles.alertIconContainer}>
                <Ionicons name="warning" size={24} color="white" />
              </View>
              <View style={styles.alertTextContainer}>
                <Text style={styles.emergencyTitle}>Severe Weather Alert</Text>
                <Text style={styles.emergencySubtitle}>
                  Heavy rainfall expected in next 24 hours. Prepare emergency supplies.
                </Text>
                <Text style={styles.emergencyTime}>Updated 2 hours ago</Text>
              </View>
              <MaterialIcons name="chevron-right" size={24} color="white" />
            </View>
          </LinearGradient>
        </TouchableOpacity>

        {/* Quick Actions */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Quick Actions</Text>
            <TouchableOpacity onPress={() => handleSeeAll('actions')}>
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>
          
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false} 
            style={styles.actionsContainer}
            contentContainerStyle={styles.actionsContent}
          >
            {quickActions.map((action) => (
              <TouchableOpacity 
                key={action.id}
                style={styles.actionCard}
                onPress={() => handleQuickAction(action)}
              >
                <View style={[styles.actionIconContainer, { backgroundColor: action.color + '15' }]}>
                  {renderIcon(action.iconSet, action.icon, action.color, 28)}
                </View>
                <Text style={styles.actionTitle}>{action.title}</Text>
                <Text style={styles.actionSubtitle}>{action.subtitle}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Recent Alerts */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Alerts</Text>
            <TouchableOpacity onPress={() => handleSeeAll('alerts')}>
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.alertsContainer}>
            {recentAlerts.map((alert) => (
              <TouchableOpacity 
                key={alert.id}
                style={styles.alertCard}
                onPress={() => handleAlertPress(alert)}
                activeOpacity={0.8}
              >
                <View style={styles.alertCardHeader}>
                  <View style={styles.alertType}>
                    <View style={[styles.alertIconCircle, { backgroundColor: getSeverityColor(alert.severity) + '20' }]}>
                      <MaterialCommunityIcons name={alert.icon} size={20} color={getSeverityColor(alert.severity)} />
                    </View>
                    <View>
                      <Text style={styles.alertCardTitle}>{alert.title}</Text>
                      <Text style={styles.alertCardLocation}>
                        <Ionicons name="location-sharp" size={12} color={Colors.textSecondary} /> {alert.location}
                      </Text>
                    </View>
                  </View>
                  <View style={[styles.severityBadge, { backgroundColor: getSeverityColor(alert.severity) + '20' }]}>
                    <Text style={[styles.severityText, { color: getSeverityColor(alert.severity) }]}>
                      {alert.severity.toUpperCase()}
                    </Text>
                  </View>
                </View>
                
                <View style={styles.alertCardFooter}>
                  <Text style={styles.alertCardTime}>
                    <Ionicons name="time-outline" size={12} color={Colors.textSecondary} /> {alert.time}
                  </Text>
                  <View style={styles.viewDetails}>
                    <Text style={styles.viewDetailsText}>Details</Text>
                    <MaterialIcons name="chevron-right" size={16} color={Colors.primary} />
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Community Highlights */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Community Heroes</Text>
            <TouchableOpacity onPress={() => handleSeeAll('helpers')}>
              <Text style={styles.seeAll}>View All</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.communityCard}>
            <View style={styles.communityHeader}>
              <View style={styles.communityIconContainer}>
                <FontAwesome5 name="crown" size={20} color={Colors.warning} />
              </View>
              <Text style={styles.communityTitle}>Top Helpers This Week</Text>
            </View>
            
            <View style={styles.helpersList}>
              {topHelpers.map((helper, index) => (
                <TouchableOpacity 
                  key={helper.id}
                  style={styles.helperItem}
                  onPress={() => {
                    Alert.alert(
                      helper.name,
                      `${helper.donations} donations • ${helper.shelters} shelters offered\nRank #${helper.rank} this week!`
                    );
                  }}
                >
                  <View style={styles.helperRank}>
                    <Text style={styles.helperRankText}>#{helper.rank}</Text>
                  </View>
                  <View style={styles.helperAvatar}>
                    <Text style={styles.helperInitial}>{helper.initials}</Text>
                  </View>
                  <View style={styles.helperInfo}>
                    <Text style={styles.helperName}>{helper.name}</Text>
                    <Text style={styles.helperStats}>
                      <MaterialCommunityIcons name="package-variant-closed" size={12} color={Colors.primary} /> {helper.donations} donations • 
                      <Ionicons name="home-outline" size={12} color={Colors.secondary} /> {helper.shelters} shelters
                    </Text>
                  </View>
                  <View style={styles.helperPoints}>
                    <Text style={styles.helperPointsText}>{helper.donations + helper.shelters * 2}</Text>
                    <Text style={styles.helperPointsLabel}>pts</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
            
            <TouchableOpacity 
              style={styles.communityCta}
              onPress={() => router.push('/(tabs)/share')}
            >
              <Text style={styles.communityCtaText}>Become a Helper Today</Text>
              <MaterialIcons name="arrow-forward" size={16} color={Colors.primary} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Safety Tips */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Safety Tips</Text>
          </View>
          
          <View style={styles.tipsContainer}>
            <TouchableOpacity style={styles.tipCard}>
              <View style={styles.tipIconContainer}>
                <MaterialCommunityIcons name="water-alert" size={24} color={Colors.info} />
              </View>
              <Text style={styles.tipTitle}>Flood Preparedness</Text>
              <Text style={styles.tipDescription}>Know your evacuation routes</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.tipCard}>
              <View style={styles.tipIconContainer}>
                <MaterialCommunityIcons name="first-aid-kit" size={24} color={Colors.danger} />
              </View>
              <Text style={styles.tipTitle}>Emergency Kit</Text>
              <Text style={styles.tipDescription}>Always have supplies ready</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    paddingTop: Theme.spacing.xxl,
    paddingBottom: Theme.spacing.xxl,
    paddingHorizontal: Theme.spacing.lg,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Theme.spacing.xl,
  },
  userInfo: {
    flex: 1,
  },
  welcome: {
    ...Theme.typography.caption,
    color: 'rgba(255,255,255,0.9)',
    marginBottom: 2,
  },
  userName: {
    ...Theme.typography.h1,
    color: 'white',
    fontSize: 28,
    marginBottom: Theme.spacing.xs,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  location: {
    ...Theme.typography.small,
    color: 'rgba(255,255,255,0.8)',
    marginLeft: 4,
  },
  notificationBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  notificationBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: Colors.danger,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.gradientPrimary[0],
  },
  notificationBadgeText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
    paddingHorizontal: 4,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: Theme.spacing.md,
  },
  statCard: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.md,
    alignItems: 'center',
  },
  statIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Theme.spacing.xs,
  },
  statNumber: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 2,
  },
  statLabel: {
    ...Theme.typography.small,
    color: 'rgba(255,255,255,0.9)',
    textAlign: 'center',
  },
  emergencyAlert: {
    marginHorizontal: Theme.spacing.lg,
    marginTop: -Theme.spacing.xl,
    marginBottom: Theme.spacing.xl,
    borderRadius: Theme.borderRadius.lg,
    overflow: 'hidden',
    ...Theme.shadows.lg,
  },
  emergencyAlertGradient: {
    padding: Theme.spacing.lg,
  },
  alertContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  alertIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Theme.spacing.md,
  },
  alertTextContainer: {
    flex: 1,
  },
  emergencyTitle: {
    ...Theme.typography.h3,
    color: 'white',
    marginBottom: 4,
  },
  emergencySubtitle: {
    ...Theme.typography.caption,
    color: 'rgba(255,255,255,0.9)',
    marginBottom: 4,
  },
  emergencyTime: {
    ...Theme.typography.small,
    color: 'rgba(255,255,255,0.8)',
    fontSize: 12,
  },
  section: {
    marginBottom: Theme.spacing.xl,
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
    fontSize: 20,
  },
  seeAll: {
    ...Theme.typography.caption,
    color: Colors.primary,
    fontWeight: '600',
  },
  actionsContainer: {
    marginLeft: Theme.spacing.lg,
  },
  actionsContent: {
    paddingRight: Theme.spacing.lg,
  },
  actionCard: {
    width: 150,
    backgroundColor: Colors.card,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.lg,
    marginRight: Theme.spacing.md,
    ...Theme.shadows.sm,
  },
  actionIconContainer: {
    width: 60,
    height: 60,
    borderRadius: Theme.borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Theme.spacing.md,
  },
  actionTitle: {
    ...Theme.typography.h3,
    color: Colors.text,
    fontSize: 16,
    marginBottom: 4,
  },
  actionSubtitle: {
    ...Theme.typography.small,
    color: Colors.textSecondary,
    fontSize: 12,
  },
  alertsContainer: {
    paddingHorizontal: Theme.spacing.lg,
    gap: Theme.spacing.md,
  },
  alertCard: {
    backgroundColor: Colors.card,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.lg,
    ...Theme.shadows.sm,
  },
  alertCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Theme.spacing.md,
  },
  alertType: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  alertIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Theme.spacing.md,
  },
  alertCardTitle: {
    ...Theme.typography.h3,
    color: Colors.text,
    fontSize: 16,
    marginBottom: 4,
  },
  alertCardLocation: {
    ...Theme.typography.small,
    color: Colors.textSecondary,
    fontSize: 12,
  },
  severityBadge: {
    paddingHorizontal: Theme.spacing.sm,
    paddingVertical: 4,
    borderRadius: Theme.borderRadius.sm,
    marginLeft: Theme.spacing.sm,
  },
  severityText: {
    ...Theme.typography.small,
    fontWeight: '700',
    fontSize: 10,
  },
  alertCardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingTop: Theme.spacing.md,
  },
  alertCardTime: {
    ...Theme.typography.small,
    color: Colors.textSecondary,
    fontSize: 12,
  },
  viewDetails: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  viewDetailsText: {
    ...Theme.typography.caption,
    color: Colors.primary,
    fontWeight: '600',
    fontSize: 12,
    marginRight: 2,
  },
  communityCard: {
    backgroundColor: Colors.card,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.lg,
    marginHorizontal: Theme.spacing.lg,
    ...Theme.shadows.sm,
  },
  communityHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Theme.spacing.lg,
  },
  communityIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.warning + '15',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Theme.spacing.sm,
  },
  communityTitle: {
    ...Theme.typography.h3,
    color: Colors.text,
    fontSize: 16,
  },
  helpersList: {
    gap: Theme.spacing.md,
    marginBottom: Theme.spacing.lg,
  },
  helperItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  helperRank: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.primary + '10',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Theme.spacing.sm,
  },
  helperRankText: {
    ...Theme.typography.small,
    color: Colors.primary,
    fontWeight: 'bold',
    fontSize: 12,
  },
  helperAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.primary + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Theme.spacing.md,
  },
  helperInitial: {
    ...Theme.typography.h3,
    color: Colors.primary,
    fontSize: 16,
    fontWeight: 'bold',
  },
  helperInfo: {
    flex: 1,
  },
  helperName: {
    ...Theme.typography.body,
    color: Colors.text,
    fontWeight: '600',
    marginBottom: 2,
  },
  helperStats: {
    ...Theme.typography.small,
    color: Colors.textSecondary,
    fontSize: 11,
  },
  helperPoints: {
    alignItems: 'center',
  },
  helperPointsText: {
    ...Theme.typography.h3,
    color: Colors.primary,
    fontSize: 16,
    fontWeight: 'bold',
  },
  helperPointsLabel: {
    ...Theme.typography.small,
    color: Colors.textSecondary,
    fontSize: 10,
  },
  communityCta: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: Theme.spacing.md,
    backgroundColor: Colors.primary + '10',
    borderRadius: Theme.borderRadius.md,
    borderWidth: 1,
    borderColor: Colors.primary + '30',
  },
  communityCtaText: {
    ...Theme.typography.caption,
    color: Colors.primary,
    fontWeight: '600',
    marginRight: Theme.spacing.xs,
  },
  tipsContainer: {
    flexDirection: 'row',
    gap: Theme.spacing.md,
    paddingHorizontal: Theme.spacing.lg,
  },
  tipCard: {
    flex: 1,
    backgroundColor: Colors.card,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.lg,
    ...Theme.shadows.sm,
  },
  tipIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.info + '15',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Theme.spacing.md,
  },
  tipTitle: {
    ...Theme.typography.h3,
    color: Colors.text,
    fontSize: 15,
    marginBottom: 4,
  },
  tipDescription: {
    ...Theme.typography.small,
    color: Colors.textSecondary,
    fontSize: 12,
  },
});