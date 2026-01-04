import Colors from '@/constants/Colors';
import { Clock, MapPin } from 'lucide-react-native';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface AlertCardProps {
  type: 'flood' | 'storm' | 'earthquake' | 'fire';
  title: string;
  location: string;
  severity: 'low' | 'medium' | 'high';
  time: string;
  description?: string;
}

export default function AlertCard({ type, title, location, severity, time, description }: AlertCardProps) {
  const getSeverityColor = () => {
    switch (severity) {
      case 'high': return '#ff4444';
      case 'medium': return '#ffaa00';
      case 'low': return '#00aa00';
      default: return '#666';
    }
  };

  const getTypeIcon = () => {
    switch (type) {
      case 'flood': return '🌊';
      case 'storm': return '🌀';
      case 'earthquake': return '🌍';
      case 'fire': return '🔥';
      default: return '⚠️';
    }
  };

  return (
    <TouchableOpacity style={styles.container}>
      <View style={styles.header}>
        <View style={styles.typeContainer}>
          <Text style={styles.typeIcon}>{getTypeIcon()}</Text>
          <Text style={styles.typeText}>{type.toUpperCase()}</Text>
        </View>
        <View style={[styles.severityBadge, { backgroundColor: getSeverityColor() + '20' }]}>
          <View style={[styles.severityDot, { backgroundColor: getSeverityColor() }]} />
          <Text style={[styles.severityText, { color: getSeverityColor() }]}>
            {severity.toUpperCase()}
          </Text>
        </View>
      </View>
      
      <Text style={styles.title}>{title}</Text>
      
      <View style={styles.details}>
        <View style={styles.detailItem}>
          <MapPin size={14} color="#666" />
          <Text style={styles.detailText}>{location}</Text>
        </View>
        <View style={styles.detailItem}>
          <Clock size={14} color="#666" />
          <Text style={styles.detailText}>{time}</Text>
        </View>
      </View>
      
      {description && (
        <Text style={styles.description}>{description}</Text>
      )}
      
      <TouchableOpacity style={styles.viewDetailsBtn}>
        <Text style={styles.viewDetailsText}>View Details</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 15,
    marginHorizontal: 20,
    marginBottom: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  typeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  typeIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  typeText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.primary,
  },
  severityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  severityDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 4,
  },
  severityText: {
    fontSize: 10,
    fontWeight: '600',
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 10,
  },
  details: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 15,
  },
  detailText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4,
  },
  description: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 15,
  },
  viewDetailsBtn: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: Colors.primary,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  viewDetailsText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
});