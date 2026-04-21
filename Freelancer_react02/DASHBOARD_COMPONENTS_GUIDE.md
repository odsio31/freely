# Dashboard Components - Developer Guide

## Components Overview

This guide explains how to use the new dashboard components and customize them for your needs.

---

## 1️⃣ DashboardStats Component

### Purpose
Display key metrics in a responsive grid with trending indicators.

### Props
```javascript
{
  stats: [
    {
      label: string,      // Display label (e.g., "Total Users")
      value: string,      // Main value to display (e.g., "1,234")
      change: number,     // Trending percentage (positive or negative)
      icon: React.Node,   // Lucide icon component
      bgColor: string     // Tailwind bg class (e.g., 'bg-blue-100')
    }
  ]
}
```

### Basic Example
```jsx
import { DashboardStats } from '../components/dashboard/DashboardStats';
import { Users, DollarSign } from 'lucide-react';

const MyDashboard = () => {
  const stats = [
    {
      label: 'Total Users',
      value: '1,234',
      change: 12,
      icon: <Users className="w-6 h-6 text-blue-600" />,
      bgColor: 'bg-blue-100'
    },
    {
      label: 'Revenue',
      value: '$45.2K',
      change: 15,
      icon: <DollarSign className="w-6 h-6 text-green-600" />,
      bgColor: 'bg-green-100'
    }
  ];

  return <DashboardStats stats={stats} />;
};
```

### Customization
- Adjust number of columns with grid classes
- Change colors using Tailwind classes
- Modify icons from lucide-react
- Update trend calculations

### Features
✅ Responsive grid (1-4 columns)
✅ Trending indicators (up/down)
✅ Hover animations
✅ Icon support with custom colors
✅ Mobile friendly

---

## 2️⃣ ActivityFeed Component

### Purpose
Display a chronological feed of activities with type indicators.

### Props
```javascript
{
  activities: [
    {
      title: string,          // Activity title
      description: string,    // Detailed description
      time: string,          // Time display (e.g., "5 minutes ago")
      type: 'message' | 'success' | 'warning' | 'info'  // Activity type
    }
  ],
  limit: number            // Optional: max activities to display (default: infinite)
}
```

### Basic Example
```jsx
import { ActivityFeed } from '../components/dashboard/ActivityFeed';

const MyDashboard = () => {
  const activities = [
    {
      title: 'User registered',
      description: 'John Smith created a new account',
      time: '5 minutes ago',
      type: 'success'
    },
    {
      title: 'Payment processed',
      description: '$1,250 transferred to account',
      time: '30 minutes ago',
      type: 'success'
    },
    {
      title: 'System alert',
      description: 'Brief platform downtime',
      time: '2 hours ago',
      type: 'warning'
    }
  ];

  return <ActivityFeed activities={activities} limit={5} />;
};
```

### Activity Types
- **success** (🟢): Completed actions, positive events
- **message** (🔵): Messages, communications
- **warning** (🟡): Alerts, warnings
- **info** (⚪): Information, updates

### Customization
- Add more activity types by modifying getActivityIcon()
- Change colors in getActivityBgColor()
- Customize layout and spacing
- Add action buttons for each activity

### Features
✅ Color-coded by type
✅ Time stamps
✅ Type-specific icons
✅ "View All" link
✅ Customizable limit

---

## 3️⃣ QuickActions Component

### Purpose
Provide shortcuts to common tasks with intuitive interface.

### Props
```javascript
{
  actions: [
    {
      label: string,          // Button text
      description: string,    // Helper text
      icon: React.Node,      // Lucide icon component
      onClick: function      // Action handler
    }
  ]
}
```

### Basic Example
```jsx
import { QuickActions } from '../components/dashboard/QuickActions';
import { Plus, Search, DollarSign } from 'lucide-react';

const MyDashboard = () => {
  const actions = [
    {
      label: 'Create Project',
      description: 'Start a new project',
      icon: <Plus className="w-5 h-5 text-blue-600" />,
      onClick: () => navigate('/create-project')
    },
    {
      label: 'Find Freelancers',
      description: 'Browse talent pool',
      icon: <Search className="w-5 h-5 text-green-600" />,
      onClick: () => setActiveTab('search')
    },
    {
      label: 'Manage Budget',
      description: 'Track spending',
      icon: <DollarSign className="w-5 h-5 text-purple-600" />,
      onClick: () => navigate('/budget')
    }
  ];

  return <QuickActions actions={actions} />;
};
```

### Customization
- Change number of columns with grid
- Add more actions to the array
- Implement custom onClick handlers
- Use different icons from lucide-react
- Add badges/badges to actions

### Features
✅ Grid layout (1-2 columns)
✅ Icon with background
✅ Hover animations
✅ Click handlers
✅ Responsive design

---

## 📚 Using All Components Together

```jsx
import { DashboardStats } from '../components/dashboard/DashboardStats';
import { ActivityFeed } from '../components/dashboard/ActivityFeed';
import { QuickActions } from '../components/dashboard/QuickActions';
import { Users, DollarSign, Star } from 'lucide-react';

export default function Dashboard() {
  const stats = [
    {
      label: 'Active Users',
      value: '5,432',
      change: 8,
      icon: <Users className="w-6 h-6 text-blue-600" />,
      bgColor: 'bg-blue-100'
    },
    {
      label: 'Total Revenue',
      value: '$125K',
      change: 15,
      icon: <DollarSign className="w-6 h-6 text-green-600" />,
      bgColor: 'bg-green-100'
    }
  ];

  const activities = [
    {
      title: 'New signup',
      description: 'User registered successfully',
      time: '10 mins ago',
      type: 'success'
    }
  ];

  const actions = [
    {
      label: 'Add User',
      description: 'Create new account',
      icon: <Plus className="w-5 h-5 text-blue-600" />,
      onClick: () => console.log('Add user')
    }
  ];

  return (
    <div className="space-y-8">
      <DashboardStats stats={stats} />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ActivityFeed activities={activities} />
        <QuickActions actions={actions} />
      </div>
    </div>
  );
}
```

---

## 🎨 Styling & Customization

### Using Tailwind Classes
All components use Tailwind CSS for styling. Common customizations:

```jsx
// Change grid columns
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">

// Change card appearance
<div className="bg-white rounded-xl shadow-lg border border-gray-200">

// Customize colors
bgColor: 'bg-gradient-to-r from-blue-500 to-blue-600'
```

### CSS Variables (in DashboardModern.css)
```css
--admin-gradient: linear-gradient(135deg, #1e40af 0%, #1e3a8a 100%);
--client-gradient: linear-gradient(135deg, #16a34a 0%, #15803d 100%);
--shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
```

---

## 🔄 Data Integration

### Fetching Real Data
```jsx
const [stats, setStats] = useState([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
  // Fetch data from API
  fetchDashboardStats().then(data => {
    setStats(data);
    setLoading(false);
  });
}, []);

if (loading) return <Skeleton />;
return <DashboardStats stats={stats} />;
```

### WebSocket for Real-time Updates
```jsx
useEffect(() => {
  const socket = io('/dashboard');
  
  socket.on('activity', (activity) => {
    setActivities(prev => [activity, ...prev]);
  });

  return () => socket.disconnect();
}, []);
```

---

## 🧪 Testing

### Component Testing Example
```jsx
import { render, screen } from '@testing-library/react';
import { DashboardStats } from './DashboardStats';

test('renders stats cards', () => {
  const stats = [
    {
      label: 'Test',
      value: '100',
      change: 10,
      icon: <div />,
      bgColor: 'bg-blue-100'
    }
  ];

  render(<DashboardStats stats={stats} />);
  expect(screen.getByText('Test')).toBeInTheDocument();
  expect(screen.getByText('100')).toBeInTheDocument();
});
```

---

## 📝 Common Patterns

### Loading States
```jsx
{loading ? <SkeletonLoader /> : <DashboardStats stats={stats} />}
```

### Error Handling
```jsx
{error ? (
  <ErrorAlert message={error} />
) : (
  <DashboardStats stats={stats} />
)}
```

### Empty States
```jsx
{stats.length === 0 ? (
  <EmptyState message="No data available" />
) : (
  <DashboardStats stats={stats} />
)}
```

---

## ✅ Best Practices

1. **Keep Props Simple**: Pass only necessary data
2. **Use TypeScript**: Define prop types for clarity
3. **Memoize Components**: Use React.memo for performance
4. **Handle Loading/Error**: Show appropriate states
5. **Responsive Design**: Test on mobile devices
6. **Accessibility**: Add proper ARIA labels
7. **Performance**: Optimize re-renders with useMemo

---

## 🐛 Troubleshooting

### Icons not showing
- Import from 'lucide-react': `import { Users } from 'lucide-react'`
- Ensure icon size is set: `className="w-6 h-6"`

### Styling not applied
- Import CSS file: `import '../styles/DashboardModern.css'`
- Check Tailwind is configured
- Verify className syntax

### Components not responsive
- Check grid classes for breakpoints
- Test on different screen sizes
- Use mobile-first approach

---

## 📞 Support

For issues or feature requests, please refer to the main dashboard documentation in DASHBOARD_IMPROVEMENTS.md
