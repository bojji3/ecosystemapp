import Colors from '@/constants/Colors';
import Theme from '@/constants/Theme';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import {
  AlertCircle,
  Bell,
  CheckCircle,
  ChevronRight,
  Edit2,
  Eye,
  EyeOff,
  FileText,
  Gift,
  Heart,
  HeartHandshake,
  HelpCircle,
  Home,
  LogOut,
  MapPin,
  MoreVertical,
  Package,
  Settings,
  Shield,
  Smartphone,
  Star,
  Trophy,
  User,
  Users
} from 'lucide-react-native';
import React, { useState } from 'react';
import { Alert, Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function ProfileScreen() {
  const router = useRouter();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [privacyMode, setPrivacyMode] = useState(false);
  const [showFullStats, setShowFullStats] = useState(false);

  const menuItems = [
    { id: 1, icon: Bell, title: 'Notifications', badge: 3 },
    { id: 2, icon: Shield, title: 'Privacy & Safety' },
    { id: 3, icon: Settings, title: 'Settings' },
    { id: 5, icon: Smartphone, title: 'App Preferences' },
    { id: 6, icon: HelpCircle, title: 'Help & Support' },
    { id: 7, icon: FileText, title: 'Terms & Privacy' },
  ];

  const recentActivities = [
    { 
      id: 1, 
      type: 'donation', 
      title: 'Donated canned goods', 
      description: 'To Barangay Concepcion',
      time: '2 hours ago',
      icon: Package
    },
    { 
      id: 2, 
      type: 'request', 
      title: 'Requested baby formula', 
      description: 'Urgent need for infant',
      time: '1 day ago',
      icon: Heart
    },
    { 
      id: 3, 
      type: 'shelter', 
      title: 'Offered shelter space', 
      description: '3 rooms available',
      time: '3 days ago',
      icon: Home
    },
  ];

  const badges = [
    { 
      id: 1, 
      icon: Star, 
      title: 'First Helper', 
      description: 'Completed first help request',
      color: Colors.warning
    },
    { 
      id: 2, 
      icon: Trophy, 
      title: 'Top Volunteer', 
      description: 'Top 5 helper this month',
      color: Colors.success
    },
    { 
      id: 3, 
      icon: HeartHandshake, 
      title: 'Kind Heart', 
      description: 'Helped 10+ people',
      color: Colors.danger
    },
  ];

  const stats = [
    { id: 1, icon: Gift, label: 'Donations', value: 12, color: Colors.success },
    { id: 2, icon: Heart, label: 'Requests', value: 3, color: Colors.danger },
    { id: 3, icon: Home, label: 'Shelters', value: 5, color: Colors.warning },
    { id: 4, icon: Users, label: 'Helped', value: 42, color: Colors.info },
  ];

  // Calculate dynamic stat width based on screen size
  const STAT_ITEM_WIDTH = (SCREEN_WIDTH - (Theme.spacing.lg * 2) - (Theme.spacing.md * 3)) / 4;

  const handleEditProfile = () => {
    router.push({
      pathname: '/modal',
      params: { screen: 'edit-profile' }
    });
  };

  const handleNotificationToggle = () => {
    setNotificationsEnabled(!notificationsEnabled);
    Alert.alert(
      notificationsEnabled ? 'Notifications Disabled' : 'Notifications Enabled',
      notificationsEnabled ? 
        'You will no longer receive push notifications' : 
        'You will receive push notifications for alerts and updates',
      [{ text: 'OK', style: 'default' }]
    );
  };

  const handlePrivacyToggle = () => {
    setPrivacyMode(!privacyMode);
    Alert.alert(
      privacyMode ? 'Privacy Mode Off' : 'Privacy Mode On',
      privacyMode ? 
        'Your profile is now visible to others' : 
        'Your profile is now hidden from public view',
      [{ text: 'OK', style: 'default' }]
    );
  };

  const handleMenuItemPress = (item: any) => {
    switch(item.id) {
      case 1:
        Alert.alert(
          'Notifications',
          'Manage your notification preferences',
          [
            { text: 'Cancel', style: 'cancel' },
            { 
              text: notificationsEnabled ? 'Disable All' : 'Enable All', 
              onPress: handleNotificationToggle 
            },
            { 
              text: 'View All', 
              onPress: () => router.push({
                pathname: '/modal',
                params: { screen: 'notifications' }
              })
            }
          ]
        );
        break;
      case 2:
        Alert.alert(
          'Privacy & Safety',
          'Manage your privacy settings',
          [
            { text: 'Cancel', style: 'cancel' },
            { 
              text: privacyMode ? 'Make Profile Public' : 'Make Profile Private', 
              onPress: handlePrivacyToggle 
            },
            { 
              text: 'View Settings', 
              onPress: () => router.push({
                pathname: '/modal',
                params: { screen: 'privacy-settings' }
              })
            }
          ]
        );
        break;
      case 3:
        router.push({
          pathname: '/modal',
          params: { screen: 'settings' }
        });
        break;
      case 6:
        router.push({
          pathname: '/modal',
          params: { screen: 'help-support' }
        });
        break;
      default:
        router.push({
          pathname: '/modal',
          params: { screen: item.title.toLowerCase().replace(/\s+/g, '-') }
        });
    }
  };

  const handleActivityPress = (activity: any) => {
    Alert.alert(
      'Activity Details',
      `${activity.title}\n${activity.description}`,
      [
        { text: 'Close', style: 'cancel' },
        { 
          text: 'Share', 
          onPress: () => Alert.alert('Shared!', 'Activity shared with community'),
          style: 'default'
        }
      ]
    );
  };

  const handleBadgePress = (badge: any) => {
    Alert.alert(
      badge.title,
      badge.description,
      [{ text: 'OK', style: 'default' }]
    );
  };

  const handleStatPress = (stat: any) => {
    Alert.alert(
      `${stat.label} Details`,
      `You have ${stat.value} ${stat.label.toLowerCase()}${stat.value !== 1 ? 's' : ''}`,
      [
        { 
          text: 'View History', 
          onPress: () => router.push({
            pathname: '/modal',
            params: { screen: `${stat.label.toLowerCase()}-history` }
          })
        },
        { text: 'OK', style: 'cancel' }
      ]
    );
  };

  const handleLogout = () => {
    Alert.alert(
      'Log Out',
      'Are you sure you want to log out?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Log Out', 
          style: 'destructive',
          onPress: () => {
            Alert.alert('Logged Out', 'You have been logged out successfully');
            // In a real app, you would navigate to login screen
            // router.replace('/login');
          }
        }
      ]
    );
  };

  const handleEmergencyContact = () => {
    router.push({
      pathname: '/modal',
      params: { screen: 'emergency-contact' }
    });
  };

  const handleViewAllActivities = () => {
    router.push({
      pathname: '/modal',
      params: { screen: 'activity-history' }
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Profile Header with Gradient */}
        <LinearGradient 
          colors={Colors.gradientPrimary} 
          style={styles.header}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.profileHeader}>
            {/* Avatar */}
            <TouchableOpacity 
              style={styles.avatarContainer}
              onPress={handleEditProfile}
              accessible={true}
              accessibilityLabel="Profile picture"
              accessibilityHint="Tap to edit profile picture"
            >
              <LinearGradient 
                colors={['rgba(255,255,255,0.9)', 'rgba(255,255,255,0.2)']} 
                style={styles.avatarGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <User size={36} color={Colors.primary} />
              </LinearGradient>
              <View style={styles.onlineStatus} />
            </TouchableOpacity>

            {/* User Info */}
            <View style={styles.userInfo}>
              <Text style={styles.userName}>Juan Dela Cruz</Text>
              <View style={styles.locationContainer}>
                <MapPin size={14} color="rgba(255,255,255,0.9)" />
                <Text style={styles.userLocation}>Naga City, Camarines Sur</Text>
              </View>
              <Text style={styles.userBio}>Community volunteer since 2023</Text>
              
              <TouchableOpacity 
                style={styles.emergencyContactBtn}
                onPress={handleEmergencyContact}
                accessible={true}
                accessibilityLabel="Emergency contact"
                accessibilityHint="Tap to set up emergency contact"
              >
                <AlertCircle size={16} color="white" />
                <Text style={styles.emergencyContactText}>Set Emergency Contact</Text>
              </TouchableOpacity>
            </View>

            {/* Edit Button */}
            <TouchableOpacity 
              style={styles.editButton}
              onPress={handleEditProfile}
              accessible={true}
              accessibilityLabel="Edit profile"
              accessibilityHint="Tap to edit your profile information"
            >
              <Edit2 size={16} color="white" />
              <Text style={styles.editButtonText}>Edit</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* Stats Cards - IMPROVED LAYOUT */}
        <View style={styles.statsContainer}>
          {stats.slice(0, showFullStats ? stats.length : 4).map((stat) => (
            <TouchableOpacity 
              key={stat.id}
              style={[styles.statCard, { width: STAT_ITEM_WIDTH }]}
              onPress={() => handleStatPress(stat)}
              accessible={true}
              accessibilityLabel={`${stat.value} ${stat.label}`}
              accessibilityHint={`Tap to view ${stat.label.toLowerCase()} history`}
            >
              <View style={[
                styles.statIconContainer,
                { backgroundColor: stat.color + '20' }
              ]}>
                <stat.icon size={20} color={stat.color} />
              </View>
              <Text style={styles.statNumber}>{stat.value}</Text>
              <Text style={styles.statLabel} numberOfLines={1}>
                {stat.label}
              </Text>
            </TouchableOpacity>
          ))}
          
          {/* Optional: If you have more stats than can fit in one row */}
          {stats.length > 4 && (
            <TouchableOpacity 
              style={[styles.statCard, { width: STAT_ITEM_WIDTH }]}
              onPress={() => setShowFullStats(!showFullStats)}
              accessible={true}
              accessibilityLabel={showFullStats ? "Show less stats" : "Show more stats"}
            >
              <View style={styles.statIconContainer}>
                <MoreVertical 
                  size={20} 
                  color={Colors.textSecondary} 
                />
              </View>
              <Text style={styles.statNumber}>+{stats.length - 4}</Text>
              <Text style={styles.statLabel} numberOfLines={1}>
                More
              </Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Badges Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Achievements</Text>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false} 
            style={styles.badgesScroll}
            contentContainerStyle={styles.badgesContent}
          >
            {badges.map((badge) => (
              <TouchableOpacity 
                key={badge.id}
                style={styles.badgeItem}
                onPress={() => handleBadgePress(badge)}
                accessible={true}
                accessibilityLabel={`Badge: ${badge.title}`}
                accessibilityHint={badge.description}
              >
                <LinearGradient 
                  colors={[badge.color + '40', badge.color + '10']} 
                  style={styles.badge}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <badge.icon size={24} color={badge.color} />
                </LinearGradient>
                <Text style={styles.badgeTitle} numberOfLines={2}>{badge.title}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Recent Activity */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Activity</Text>
            <TouchableOpacity 
              onPress={handleViewAllActivities}
              accessible={true}
              accessibilityLabel="View all activity"
            >
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.activitiesList}>
            {recentActivities.map((activity) => (
              <TouchableOpacity 
                key={activity.id}
                style={styles.activityItem}
                onPress={() => handleActivityPress(activity)}
                accessible={true}
                accessibilityLabel={`Activity: ${activity.title}`}
                accessibilityHint="Tap to view activity details"
              >
                <View style={[
                  styles.activityIconContainer,
                  { backgroundColor: 
                    activity.type === 'donation' ? Colors.success + '20' :
                    activity.type === 'request' ? Colors.danger + '20' :
                    Colors.warning + '20'
                  }
                ]}>
                  <activity.icon 
                    size={20} 
                    color={activity.type === 'donation' ? Colors.success :
                           activity.type === 'request' ? Colors.danger :
                           Colors.warning} 
                  />
                </View>
                <View style={styles.activityContent}>
                  <Text style={styles.activityTitle}>{activity.title}</Text>
                  <Text style={styles.activityDescription} numberOfLines={1}>
                    {activity.description}
                  </Text>
                  <Text style={styles.activityTime}>{activity.time}</Text>
                </View>
                <ChevronRight size={20} color={Colors.textSecondary} />
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Settings Menu */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account Settings</Text>
          <View style={styles.menuList}>
            {menuItems.map((item, index) => (
              <TouchableOpacity 
                key={item.id}
                style={[
                  styles.menuItem,
                  index === menuItems.length - 1 && styles.lastMenuItem
                ]}
                onPress={() => handleMenuItemPress(item)}
                accessible={true}
                accessibilityLabel={item.title}
                accessibilityHint={`Tap to open ${item.title.toLowerCase()} settings`}
              >
                <View style={styles.menuItemLeft}>
                  <View style={[
                    styles.menuIconContainer,
                    { backgroundColor: Colors.primary + '10' }
                  ]}>
                    <item.icon size={18} color={Colors.primary} />
                  </View>
                  <Text style={styles.menuText}>{item.title}</Text>
                </View>
                <View style={styles.menuItemRight}>
                  {item.badge && (
                    <View style={styles.badgeCount}>
                      <Text style={styles.badgeCountText}>{item.badge}</Text>
                    </View>
                  )}
                  <ChevronRight size={20} color={Colors.textSecondary} />
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Privacy Toggle */}
        <View style={styles.privacySection}>
          <TouchableOpacity 
            style={styles.privacyToggle}
            onPress={handlePrivacyToggle}
            accessible={true}
            accessibilityLabel={privacyMode ? "Privacy mode on" : "Privacy mode off"}
            accessibilityHint="Tap to toggle privacy mode"
          >
            <View style={styles.privacyToggleLeft}>
              {privacyMode ? (
                <EyeOff size={20} color={Colors.text} />
              ) : (
                <Eye size={20} color={Colors.text} />
              )}
              <View style={styles.privacyTextContainer}>
                <Text style={styles.privacyText}>
                  {privacyMode ? 'Profile is Private' : 'Profile is Public'}
                </Text>
                <Text style={styles.privacySubtext}>
                  {privacyMode ? 'Only you can see your profile' : 'Visible to community members'}
                </Text>
              </View>
            </View>
            <View style={[
              styles.privacyToggleSwitch,
              { backgroundColor: privacyMode ? Colors.success : Colors.border }
            ]}>
              <View style={[
                styles.privacyToggleKnob,
                { transform: [{ translateX: privacyMode ? 14 : -14 }] }
              ]}>
                {privacyMode ? (
                  <CheckCircle size={12} color={Colors.success} />
                ) : null}
              </View>
            </View>
          </TouchableOpacity>
        </View>

        {/* Logout Button */}
        <TouchableOpacity 
          style={styles.logoutButton}
          onPress={handleLogout}
          accessible={true}
          accessibilityLabel="Log out"
          accessibilityHint="Tap to log out of your account"
        >
          <LogOut size={20} color={Colors.danger} />
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>

        {/* App Version */}
        <TouchableOpacity 
          style={styles.footer}
          onPress={() => Alert.alert(
            'About NagaBayanihan',
            'Community Support System\nVersion 1.0.0\n© 2024',
            [{ text: 'OK', style: 'default' }]
          )}
          accessible={true}
          accessibilityLabel="App information"
          accessibilityHint="Tap to view app version and information"
        >
          <View style={styles.logoContainer}>
            <HeartHandshake size={16} color={Colors.primary} />
            <Text style={styles.footerText}>NagaBayanihan</Text>
          </View>
          <Text style={styles.footerSubtext}>v1.0.0 • Community Support System</Text>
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
  scrollContent: {
    paddingBottom: Theme.spacing.xl,
  },
  header: {
    paddingTop: Theme.spacing.xxl,
    paddingBottom: Theme.spacing.xl,
    paddingHorizontal: Theme.spacing.lg,
    borderBottomLeftRadius: Theme.borderRadius.xl,
    borderBottomRightRadius: Theme.borderRadius.xl,
  },
  profileHeader: {
    alignItems: 'center',
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: Theme.spacing.lg,
  },
  avatarGradient: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: 'white',
  },
  onlineStatus: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: Colors.success,
    borderWidth: 2,
    borderColor: 'white',
  },
  userInfo: {
    alignItems: 'center',
    marginBottom: Theme.spacing.lg,
  },
  userName: {
    ...Theme.typography.h1,
    color: 'white',
    marginBottom: Theme.spacing.xs,
    textAlign: 'center',
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Theme.spacing.xs,
  },
  userLocation: {
    ...Theme.typography.body,
    color: 'rgba(255,255,255,0.9)',
    marginLeft: 4,
  },
  userBio: {
    ...Theme.typography.caption,
    color: 'rgba(255,255,255,0.8)',
    marginBottom: Theme.spacing.md,
  },
  emergencyContactBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.sm,
    borderRadius: Theme.borderRadius.md,
    marginTop: Theme.spacing.sm,
    gap: 8,
  },
  emergencyContactText: {
    ...Theme.typography.small,
    color: 'white',
    fontWeight: '600',
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: Theme.spacing.lg,
    paddingVertical: Theme.spacing.sm,
    borderRadius: Theme.borderRadius.round,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
    gap: 6,
  },
  editButtonText: {
    ...Theme.typography.caption,
    color: 'white',
    fontWeight: '600',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    paddingHorizontal: Theme.spacing.lg,
    marginTop: -Theme.spacing.xl,
    marginBottom: Theme.spacing.xl,
    gap: Theme.spacing.md,
  },
  statCard: {
    backgroundColor: Colors.card,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.md,
    alignItems: 'center',
    ...Theme.shadows.sm,
    minHeight: 90,
    justifyContent: 'space-between',
  },
  statIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  statNumber: {
    ...Theme.typography.h2,
    color: Colors.text,
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 2,
    textAlign: 'center',
  },
  statLabel: {
    ...Theme.typography.small,
    color: Colors.textSecondary,
    textAlign: 'center',
    fontSize: 11,
    fontWeight: '500',
    width: '100%',
  },
  section: {
    paddingHorizontal: Theme.spacing.lg,
    marginBottom: Theme.spacing.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Theme.spacing.md,
  },
  sectionTitle: {
    ...Theme.typography.h2,
    color: Colors.text,
    fontSize: 18,
  },
  seeAll: {
    ...Theme.typography.caption,
    color: Colors.primary,
    fontWeight: '600',
    fontSize: 14,
  },
  badgesScroll: {
    marginHorizontal: -Theme.spacing.lg,
    paddingLeft: Theme.spacing.lg,
  },
  badgesContent: {
    paddingRight: Theme.spacing.lg,
    paddingVertical: 2,
  },
  badgeItem: {
    alignItems: 'center',
    marginRight: Theme.spacing.lg,
    width: 80,
  },
  badge: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Theme.spacing.sm,
  },
  badgeTitle: {
    ...Theme.typography.caption,
    color: Colors.text,
    fontWeight: '500',
    textAlign: 'center',
    fontSize: 12,
    lineHeight: 14,
    maxWidth: '100%',
  },
  activitiesList: {
    backgroundColor: Colors.card,
    borderRadius: Theme.borderRadius.lg,
    overflow: 'hidden',
    ...Theme.shadows.sm,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Theme.spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  activityIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Theme.spacing.md,
  },
  activityContent: {
    flex: 1,
    minWidth: 0, // Important for text truncation
  },
  activityTitle: {
    ...Theme.typography.body,
    color: Colors.text,
    marginBottom: 2,
    fontWeight: '500',
    fontSize: 14,
  },
  activityDescription: {
    ...Theme.typography.small,
    color: Colors.textSecondary,
    marginBottom: 4,
    fontSize: 12,
  },
  activityTime: {
    ...Theme.typography.small,
    color: Colors.textSecondary,
    opacity: 0.8,
    fontSize: 11,
  },
  menuList: {
    backgroundColor: Colors.card,
    borderRadius: Theme.borderRadius.lg,
    overflow: 'hidden',
    ...Theme.shadows.sm,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Theme.spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  lastMenuItem: {
    borderBottomWidth: 0,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  menuIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuText: {
    ...Theme.typography.body,
    color: Colors.text,
    fontSize: 14,
    flex: 1,
  },
  menuItemRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  badgeCount: {
    backgroundColor: Colors.primary,
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  badgeCountText: {
    ...Theme.typography.small,
    color: 'white',
    fontWeight: '600',
    fontSize: 10,
  },
  privacySection: {
    paddingHorizontal: Theme.spacing.lg,
    marginBottom: Theme.spacing.xl,
  },
  privacyToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.card,
    padding: Theme.spacing.lg,
    borderRadius: Theme.borderRadius.lg,
    ...Theme.shadows.sm,
  },
  privacyToggleLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  privacyTextContainer: {
    flex: 1,
  },
  privacyText: {
    ...Theme.typography.body,
    color: Colors.text,
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 2,
  },
  privacySubtext: {
    ...Theme.typography.small,
    color: Colors.textSecondary,
    fontSize: 12,
  },
  privacyToggleSwitch: {
    width: 48,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  privacyToggleKnob: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    ...Theme.shadows.sm,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.card,
    marginHorizontal: Theme.spacing.lg,
    marginBottom: Theme.spacing.xl,
    paddingVertical: Theme.spacing.lg,
    borderRadius: Theme.borderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 8,
    ...Theme.shadows.sm,
  },
  logoutText: {
    ...Theme.typography.body,
    color: Colors.danger,
    fontWeight: '600',
    fontSize: 14,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: Theme.spacing.xl,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    marginHorizontal: Theme.spacing.lg,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  footerText: {
    ...Theme.typography.caption,
    color: Colors.primary,
    fontWeight: '600',
    fontSize: 14,
  },
  footerSubtext: {
    ...Theme.typography.small,
    color: Colors.textSecondary,
    opacity: 0.8,
    fontSize: 12,
    textAlign: 'center',
  },
});