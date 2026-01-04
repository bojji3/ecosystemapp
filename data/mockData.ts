export const mockResources = [
  { 
    id: 1,
    type: 'donation',
    category: 'food',
    title: 'Canned Goods Donation', 
    description: 'I have extra canned goods that I\'d like to share with those in need. All items are sealed and within expiry date.',
    user: 'Maria Santos', 
    distance: '2.3 km',
    items: ['Canned fish (10 cans)', 'Rice (5kg)', 'Water bottles (24pcs)', 'Instant noodles', 'Canned vegetables'],
    time: '2 hours ago',
    priority: 'urgent',
    tags: ['food', 'water']
  },
  { 
    id: 2,
    type: 'request',
    category: 'hygiene', 
    title: 'Need Baby Supplies', 
    description: 'My baby ran out of essential supplies. Would appreciate any help from the community.',
    user: 'Juan Dela Cruz', 
    distance: '1.5 km',
    items: ['Baby formula', 'Diapers (M size)', 'Milk bottles', 'Baby wipes', 'Baby soap'],
    time: '5 hours ago',
    priority: 'high',
    tags: ['hygiene', 'baby']
  },
  { 
    id: 3,
    type: 'donation', 
    category: 'clothing',
    title: 'Blankets & Winter Clothes', 
    description: 'Cleaning out my closet and have good condition winter clothes and blankets to donate.',
    user: 'Community Center', 
    distance: '3.7 km',
    items: ['Blankets (10pcs)', 'Winter jackets', 'Socks', 'Sweaters', 'Beanies'],
    time: '1 day ago',
    priority: 'medium',
    tags: ['clothing', 'shelter']
  },
  { 
    id: 4,
    type: 'request',
    category: 'medicine', 
    title: 'Emergency Medicine Needed', 
    description: 'Ran out of blood pressure medication. Doctor appointment is in 3 days.',
    user: 'Elderly Care Home', 
    distance: '4.2 km',
    items: ['Blood pressure pills', 'Pain relievers', 'First aid kit'],
    time: '3 hours ago',
    priority: 'urgent',
    tags: ['medicine', 'health']
  },
  { 
    id: 5,
    type: 'donation',
    category: 'tools', 
    title: 'Tools & Equipment', 
    description: 'Construction tools available for those doing home repairs after the storm.',
    user: 'Hardware Store', 
    distance: '0.8 km',
    items: ['Hammers', 'Saws', 'Flashlights', 'Batteries', 'Extension cords'],
    time: '6 hours ago',
    priority: 'medium',
    tags: ['tools', 'repair']
  },
];

export const mockCategories = [
  { id: 'all', name: 'All', icon: 'list' },
  { id: 'food', name: 'Food', icon: 'apple' },
  { id: 'water', name: 'Water', icon: 'droplet' },
  { id: 'medicine', name: 'Medicine', icon: 'pill' },
  { id: 'clothing', name: 'Clothing', icon: 'shirt' },
  { id: 'shelter', name: 'Shelter', icon: 'home' },
  { id: 'tools', name: 'Tools', icon: 'wrench' },
  { id: 'hygiene', name: 'Hygiene', icon: 'shower-head' },
];