import Colors from '@/constants/Colors';
import Theme from '@/constants/Theme';
import { mockResources } from '@/data/mockData';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import * as Icon from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, FlatList, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ShareScreen() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [resources, setResources] = useState(mockResources);
  const [filteredResources, setFilteredResources] = useState(mockResources);
  const [isLoading, setIsLoading] = useState(false);

  const categories = [
    { id: 'all', name: 'All', icon: 'list' },
    { id: 'food', name: 'Food', icon: 'apple' },
    { id: 'water', name: 'Water', icon: 'droplet' },
    { id: 'medicine', name: 'Medicine', icon: 'pill' },
    { id: 'clothing', name: 'Clothing', icon: 'shirt' },
    { id: 'shelter', name: 'Shelter', icon: 'home' },
    { id: 'tools', name: 'Tools', icon: 'wrench' },
    { id: 'hygiene', name: 'Hygiene', icon: 'shower-head' },
  ];

  // Filter resources based on category and search
  useEffect(() => {
    setIsLoading(true);
    
    let filtered = [...resources];
    
    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(resource => 
        resource.category === selectedCategory || 
        resource.tags?.includes(selectedCategory)
      );
    }
    
    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(resource =>
        resource.title.toLowerCase().includes(query) ||
        resource.user.toLowerCase().includes(query) ||
        resource.description?.toLowerCase().includes(query) ||
        resource.items.some(item => item.toLowerCase().includes(query))
      );
    }
    
    // Simulate API delay
    setTimeout(() => {
      setFilteredResources(filtered);
      setIsLoading(false);
    }, 300);
  }, [selectedCategory, searchQuery, resources]);

  // Handle category selection
  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategory(categoryId);
  };

  // Handle search
  const handleSearch = () => {
    if (searchQuery.trim()) {
      console.log('Searching for:', searchQuery);
    }
  };

  // Handle filter button
  const handleFilter = () => {
    Alert.alert(
      'Filter Options',
      'Choose filter options:',
      [
        {
          text: 'Distance: Nearest',
          onPress: () => sortByDistance('asc')
        },
        {
          text: 'Priority: High to Low',
          onPress: () => sortByPriority()
        },
        {
          text: 'Time: Recent',
          onPress: () => sortByTime()
        },
        {
          text: 'Clear Filters',
          onPress: () => clearFilters(),
          style: 'destructive'
        },
        {
          text: 'Cancel',
          style: 'cancel'
        }
      ]
    );
  };

  // Sorting functions
  const sortByDistance = (order: 'asc' | 'desc') => {
    const sorted = [...filteredResources].sort((a, b) => {
      const distanceA = parseFloat(a.distance);
      const distanceB = parseFloat(b.distance);
      return order === 'asc' ? distanceA - distanceB : distanceB - distanceA;
    });
    setFilteredResources(sorted);
  };

  const sortByPriority = () => {
    const priorityOrder = { urgent: 3, high: 2, medium: 1, low: 0 };
    const sorted = [...filteredResources].sort((a, b) => 
      priorityOrder[b.priority] - priorityOrder[a.priority]
    );
    setFilteredResources(sorted);
  };

  const sortByTime = () => {
    const sorted = [...filteredResources].sort((a, b) => {
      // Convert time strings to comparable values (simplified)
      const timeValues = { 'minute': 1, 'hour': 60, 'day': 1440 };
      const getMinutes = (timeStr: string) => {
        const [num, unit] = timeStr.split(' ');
        return parseInt(num) * (timeValues[unit] || 1);
      };
      return getMinutes(a.time) - getMinutes(b.time);
    });
    setFilteredResources(sorted);
  };

  const clearFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setFilteredResources(resources);
  };

  // Handle "See All" button
  const handleSeeAll = () => {
    router.push({
      pathname: '/modal',
      params: { 
        screen: 'all-items',
        category: selectedCategory,
        search: searchQuery 
      }
    });
  };

  // Handle resource item click
  const handleResourceClick = (resource: any) => {
    router.push({
      pathname: '/modal/resource-details',
      params: { 
        id: resource.id.toString(),
        title: encodeURIComponent(resource.title),
        type: resource.type
      }
    });
  };

  // Handle action button (View Details / Offer Help)
  const handleActionButton = (resource: any) => {
    if (resource.type === 'donation') {
      router.push({
        pathname: '/modal/resource-details',
        params: { 
          id: resource.id.toString(),
          title: encodeURIComponent(resource.title),
          type: resource.type
        }
      });
    } else {
      Alert.alert(
        'Offer Help',
        `Would you like to help with "${resource.title}"?`,
        [
          { text: 'Maybe Later', style: 'cancel' },
          { 
            text: 'Offer Help', 
            onPress: async () => {
              // In a real app, you would make an API call here
              try {
                setIsLoading(true);
                // Simulate API call
                await new Promise(resolve => setTimeout(resolve, 1000));
                
                Alert.alert(
                  'Success!',
                  `You've offered to help with "${resource.title}". The requester will be notified.`,
                  [{ text: 'OK' }]
                );
                
                // Update the resource to show it has helpers
                const updatedResources = resources.map(r => 
                  r.id === resource.id 
                    ? { ...r, helpers: [...(r.helpers || []), 'You'] }
                    : r
                );
                setResources(updatedResources);
              } catch (error) {
                Alert.alert('Error', 'Failed to offer help. Please try again.');
              } finally {
                setIsLoading(false);
              }
            }
          }
        ]
      );
    }
  };

  // Handle new post button
  const handleNewPost = () => {
    router.push('/modal/create-post');
  };

  // Handle header post button
  const handleHeaderPost = () => {
    Alert.alert(
      'Quick Post',
      'What would you like to do?',
      [
        { 
          text: 'Offer Donation', 
          onPress: () => router.push('/modal/create-post?type=donation') 
        },
        { 
          text: 'Request Help', 
          onPress: () => router.push('/modal/create-post?type=request') 
        },
        { text: 'Cancel', style: 'cancel' }
      ]
    );
  };

  // Render category icon
  const renderCategoryIcon = (iconName: string, isActive: boolean) => {
    const iconProps = {
      size: 24,
      color: isActive ? Colors.primary : Colors.textSecondary,
    };

    switch (iconName) {
      case 'list':
        return <Icon.List {...iconProps} />;
      case 'apple':
        return <Icon.Apple {...iconProps} />;
      case 'droplet':
        return <Icon.Droplet {...iconProps} />;
      case 'pill':
        return <Icon.Pill {...iconProps} />;
      case 'shirt':
        return <Icon.Shirt {...iconProps} />;
      case 'home':
        return <Icon.Home {...iconProps} />;
      case 'wrench':
        return <Icon.Wrench {...iconProps} />;
      case 'shower-head':
        return <Icon.ShowerHead {...iconProps} />;
      default:
        return <Icon.Package {...iconProps} />;
    }
  };

  // Render resource item
  const renderResourceItem = ({ item }: { item: any }) => (
    <TouchableOpacity 
      style={styles.resourceCard}
      onPress={() => handleResourceClick(item)}
      activeOpacity={0.7}
    >
      {/* Card Header */}
      <View style={styles.cardHeader}>
        <View style={styles.typeContainer}>
          <View style={[
            styles.typeBadge,
            { backgroundColor: item.type === 'donation' ? Colors.success + '15' : Colors.danger + '15' }
          ]}>
            <View style={[
              styles.typeDot,
              { backgroundColor: item.type === 'donation' ? Colors.success : Colors.danger }
            ]} />
            <Text style={[
              styles.typeText,
              { color: item.type === 'donation' ? Colors.success : Colors.danger }
            ]}>
              {item.type === 'donation' ? 'DONATION' : 'REQUEST'}
            </Text>
          </View>
          
          {item.priority === 'urgent' && (
            <View style={styles.priorityBadge}>
              <Ionicons name="flash" size={12} color={Colors.danger} />
              <Text style={styles.priorityText}>URGENT</Text>
            </View>
          )}
        </View>
        <Text style={styles.timeText}>{item.time}</Text>
      </View>

      {/* Card Content */}
      <Text style={styles.resourceTitle}>{item.title}</Text>
      {item.description && (
        <Text style={styles.resourceDescription} numberOfLines={2}>
          {item.description}
        </Text>
      )}
      
      <View style={styles.userInfo}>
        <View style={styles.userAvatar}>
          <Text style={styles.userInitial}>
            {item.user.split(' ').map((n: string) => n[0]).join('')}
          </Text>
        </View>
        <View style={styles.userDetails}>
          <Text style={styles.userName}>{item.user}</Text>
          <View style={styles.locationContainer}>
            <Ionicons name="location-outline" size={12} color={Colors.textSecondary} />
            <Text style={styles.userDistance}>{item.distance}</Text>
          </View>
        </View>
      </View>

      {/* Items */}
      <View style={styles.itemsContainer}>
        {item.items.slice(0, 3).map((itemText: string, i: number) => (
          <View key={i} style={styles.itemTag}>
            <Ionicons name="checkmark-circle" size={14} color={Colors.primary} />
            <Text style={styles.itemText}>{itemText}</Text>
          </View>
        ))}
        {item.items.length > 3 && (
          <Text style={styles.moreItemsText}>
            +{item.items.length - 3} more items
          </Text>
        )}
      </View>

      {/* Helpers (if any) */}
      {item.helpers && item.helpers.length > 0 && (
        <View style={styles.helpersContainer}>
          <Ionicons name="people" size={14} color={Colors.success} />
          <Text style={styles.helpersText}>
            {item.helpers.length} {item.helpers.length === 1 ? 'person' : 'people'} helping
          </Text>
        </View>
      )}

      {/* Action Button */}
      <TouchableOpacity 
        style={[
          styles.actionButton,
          { backgroundColor: item.type === 'donation' ? Colors.success + '20' : Colors.primary + '20' }
        ]}
        onPress={() => handleActionButton(item)}
        disabled={isLoading}
      >
        {isLoading ? (
          <ActivityIndicator size="small" color={item.type === 'donation' ? Colors.success : Colors.primary} />
        ) : (
          <>
            <Text style={[
              styles.actionButtonText,
              { color: item.type === 'donation' ? Colors.success : Colors.primary }
            ]}>
              {item.type === 'donation' ? 'View Details' : 'Offer Help'}
            </Text>
            <Ionicons 
              name="chevron-forward" 
              size={16} 
              color={item.type === 'donation' ? Colors.success : Colors.primary} 
            />
          </>
        )}
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <LinearGradient colors={Colors.gradientPrimary} style={styles.header}>
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.title}>Share Goods</Text>
            <Text style={styles.subtitle}>Community support through sharing</Text>
          </View>
          
          <TouchableOpacity 
            style={styles.addButton}
            onPress={handleHeaderPost}
            disabled={isLoading}
          >
            <LinearGradient colors={Colors.gradientSuccess} style={styles.addButtonGradient}>
              <Ionicons name="add" size={20} color="white" />
              <Text style={styles.addButtonText}>Post</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </LinearGradient>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color={Colors.textSecondary} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search items or needs..."
            placeholderTextColor={Colors.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
            onSubmitEditing={handleSearch}
            returnKeyType="search"
            editable={!isLoading}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={20} color={Colors.textSecondary} />
            </TouchableOpacity>
          )}
        </View>
        
        <TouchableOpacity 
          style={styles.filterButton}
          onPress={handleFilter}
          disabled={isLoading}
        >
          <Ionicons name="options-outline" size={20} color={Colors.text} />
        </TouchableOpacity>
      </View>

      {/* Categories */}
      <View style={styles.categoriesContainer}>
        <Text style={styles.categoriesTitle}>Categories</Text>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.categoriesScroll}
          contentContainerStyle={styles.categoriesContent}
        >
          {categories.map((category) => {
            const isActive = selectedCategory === category.id;
            return (
              <TouchableOpacity 
                key={category.id}
                style={[
                  styles.categoryButton, 
                  isActive && styles.categoryButtonActive
                ]}
                onPress={() => handleCategorySelect(category.id)}
                disabled={isLoading}
              >
                <View style={[
                  styles.categoryIconContainer,
                  isActive && styles.categoryIconContainerActive
                ]}>
                  {renderCategoryIcon(category.icon, isActive)}
                </View>
                <Text style={[
                  styles.categoryText,
                  isActive && styles.categoryTextActive
                ]}>
                  {category.name}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Resource List */}
      <View style={styles.listContainer}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            Available Items {filteredResources.length > 0 && `(${filteredResources.length})`}
          </Text>
          <TouchableOpacity 
            onPress={handleSeeAll}
            disabled={isLoading || filteredResources.length === 0}
          >
            <Text style={[
              styles.seeAll,
              (isLoading || filteredResources.length === 0) && styles.seeAllDisabled
            ]}>
              See All
            </Text>
          </TouchableOpacity>
        </View>
        
        {isLoading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={Colors.primary} />
            <Text style={styles.loadingText}>Loading resources...</Text>
          </View>
        ) : filteredResources.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons name="archive-outline" size={64} color={Colors.textSecondary} />
            <Text style={styles.emptyTitle}>No items found</Text>
            <Text style={styles.emptyText}>
              {searchQuery ? `No results for "${searchQuery}"` : 'No items in this category'}
            </Text>
            <TouchableOpacity 
              style={styles.emptyButton}
              onPress={clearFilters}
            >
              <Text style={styles.emptyButtonText}>Clear Filters</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <FlatList
            data={filteredResources}
            renderItem={renderResourceItem}
            keyExtractor={(item) => item.id.toString()}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContent}
            initialNumToRender={10}
            maxToRenderPerBatch={10}
            windowSize={5}
          />
        )}
      </View>

      {/* Floating Action Button */}
      <TouchableOpacity 
        style={styles.fab}
        onPress={handleNewPost}
        disabled={isLoading}
      >
        <LinearGradient colors={Colors.gradientPrimary} style={styles.fabGradient}>
          <Ionicons name="add" size={28} color="white" />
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
    borderBottomLeftRadius: Theme.borderRadius.xl,
    borderBottomRightRadius: Theme.borderRadius.xl,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Theme.spacing.lg,
  },
  title: {
    ...Theme.typography.h1,
    color: 'white',
    fontSize: 28,
  },
  subtitle: {
    ...Theme.typography.caption,
    color: 'rgba(255,255,255,0.9)',
    marginTop: Theme.spacing.xs,
  },
  addButton: {
    borderRadius: Theme.borderRadius.lg,
    overflow: 'hidden',
    ...Theme.shadows.sm,
  },
  addButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Theme.spacing.lg,
    paddingVertical: Theme.spacing.sm,
    borderRadius: Theme.borderRadius.lg,
    gap: Theme.spacing.xs,
  },
  addButtonText: {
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
    marginHorizontal: Theme.spacing.lg,
    marginTop: -Theme.spacing.md,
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
    gap: Theme.spacing.sm,
  },
  searchIcon: {
    marginRight: Theme.spacing.xs,
  },
  searchInput: {
    flex: 1,
    ...Theme.typography.body,
    color: Colors.text,
    fontSize: 16,
  },
  filterButton: {
    padding: Theme.spacing.sm,
    backgroundColor: Colors.background,
    borderRadius: Theme.borderRadius.md,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoriesContainer: {
    paddingHorizontal: Theme.spacing.lg,
    paddingTop: Theme.spacing.lg,
    backgroundColor: Colors.card,
    marginTop: Theme.spacing.md,
    borderTopLeftRadius: Theme.borderRadius.lg,
    borderTopRightRadius: Theme.borderRadius.lg,
  },
  categoriesTitle: {
    ...Theme.typography.h3,
    color: Colors.text,
    marginBottom: Theme.spacing.md,
  },
  categoriesScroll: {
    marginHorizontal: -Theme.spacing.lg,
    paddingHorizontal: Theme.spacing.lg,
  },
  categoriesContent: {
    paddingRight: Theme.spacing.lg,
    gap: Theme.spacing.md,
  },
  categoryButton: {
    alignItems: 'center',
    width: 72,
  },
  categoryButtonActive: {
    transform: [{ scale: 1.05 }],
  },
  categoryIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Theme.spacing.sm,
    borderWidth: 2,
    borderColor: Colors.border,
  },
  categoryIconContainerActive: {
    backgroundColor: Colors.primary + '15',
    borderColor: Colors.primary,
  },
  categoryText: {
    ...Theme.typography.small,
    color: Colors.textSecondary,
    fontWeight: '500',
    textAlign: 'center',
  },
  categoryTextActive: {
    color: Colors.primary,
    fontWeight: '600',
  },
  listContainer: {
    flex: 1,
    backgroundColor: Colors.card,
  },
  listContent: {
    paddingTop: Theme.spacing.lg,
    paddingBottom: Theme.spacing.xl + 80, // Extra space for FAB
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
  seeAllDisabled: {
    color: Colors.textSecondary,
    opacity: 0.5,
  },
  resourceCard: {
    backgroundColor: Colors.background,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.lg,
    marginHorizontal: Theme.spacing.lg,
    marginBottom: Theme.spacing.lg,
    ...Theme.shadows.sm,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Theme.spacing.md,
  },
  typeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Theme.spacing.sm,
    flexWrap: 'wrap',
  },
  typeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Theme.spacing.sm,
    paddingVertical: 4,
    borderRadius: Theme.borderRadius.sm,
    gap: 4,
  },
  typeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  typeText: {
    ...Theme.typography.small,
    fontWeight: '600',
    fontSize: 11,
  },
  priorityBadge: {
    backgroundColor: Colors.danger + '20',
    paddingHorizontal: Theme.spacing.sm,
    paddingVertical: 4,
    borderRadius: Theme.borderRadius.sm,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  priorityText: {
    ...Theme.typography.small,
    color: Colors.danger,
    fontWeight: '600',
    fontSize: 11,
  },
  timeText: {
    ...Theme.typography.small,
    color: Colors.textSecondary,
    fontSize: 12,
  },
  resourceTitle: {
    ...Theme.typography.h3,
    color: Colors.text,
    marginBottom: Theme.spacing.xs,
    fontSize: 18,
  },
  resourceDescription: {
    ...Theme.typography.caption,
    color: Colors.textSecondary,
    marginBottom: Theme.spacing.md,
    fontSize: 14,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Theme.spacing.lg,
  },
  userAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primary + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Theme.spacing.md,
  },
  userInitial: {
    ...Theme.typography.caption,
    color: Colors.primary,
    fontWeight: '600',
    fontSize: 16,
  },
  userDetails: {
    flex: 1,
  },
  userName: {
    ...Theme.typography.body,
    color: Colors.text,
    fontWeight: '600',
    marginBottom: 2,
    fontSize: 14,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  userDistance: {
    ...Theme.typography.small,
    color: Colors.textSecondary,
    fontSize: 12,
  },
  itemsContainer: {
    marginBottom: Theme.spacing.lg,
  },
  itemTag: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
    gap: 6,
  },
  itemText: {
    ...Theme.typography.caption,
    color: Colors.text,
    fontSize: 14,
    flex: 1,
  },
  moreItemsText: {
    ...Theme.typography.small,
    color: Colors.primary,
    marginTop: 4,
    fontSize: 12,
  },
  helpersContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Theme.spacing.lg,
    gap: 6,
  },
  helpersText: {
    ...Theme.typography.small,
    color: Colors.success,
    fontSize: 12,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Theme.spacing.sm,
    paddingHorizontal: Theme.spacing.md,
    borderRadius: Theme.borderRadius.md,
    gap: 6,
  },
  actionButtonText: {
    ...Theme.typography.caption,
    fontWeight: '600',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: Theme.spacing.xl,
  },
  loadingText: {
    ...Theme.typography.body,
    color: Colors.textSecondary,
    marginTop: Theme.spacing.md,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: Theme.spacing.xl * 2,
  },
  emptyTitle: {
    ...Theme.typography.h3,
    color: Colors.text,
    marginTop: Theme.spacing.lg,
    marginBottom: Theme.spacing.sm,
  },
  emptyText: {
    ...Theme.typography.body,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: Theme.spacing.lg,
  },
  emptyButton: {
    backgroundColor: Colors.primary + '15',
    paddingHorizontal: Theme.spacing.lg,
    paddingVertical: Theme.spacing.sm,
    borderRadius: Theme.borderRadius.md,
  },
  emptyButtonText: {
    ...Theme.typography.caption,
    color: Colors.primary,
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
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
});