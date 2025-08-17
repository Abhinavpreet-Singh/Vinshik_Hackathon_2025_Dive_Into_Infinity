// Sample data for the mini charts
export const activeJobsData = [
  { name: 'Jan', value: 30 },
  { name: 'Feb', value: 35 },
  { name: 'Mar', value: 40 },
  { name: 'Apr', value: 38 },
  { name: 'May', value: 44 },
  { name: 'Jun', value: 44 }
]

export const jobsInProgressData = [
  { name: 'Jan', value: 100 },
  { name: 'Feb', value: 95 },
  { name: 'Mar', value: 90 },
  { name: 'Apr', value: 85 },
  { name: 'May', value: 92 },
  { name: 'Jun', value: 92 }
]

export const finishedJobsData = [
  { name: 'Jan', value: 60 },
  { name: 'Feb', value: 62 },
  { name: 'Mar', value: 65 },
  { name: 'Apr', value: 63 },
  { name: 'May', value: 66 },
  { name: 'Jun', value: 66 }
]

export const newLeadsData = [
  { name: 'Jan', value: 70 },
  { name: 'Feb', value: 75 },
  { name: 'Mar', value: 80 },
  { name: 'Apr', value: 85 },
  { name: 'May', value: 90 },
  { name: 'Jun', value: 92 }
]

export const KPICards = [
  {
    title: 'Active Jobs',
    value: '43.7k',
    trend: '+12.2%',
    trendUp: true,
    data: activeJobsData,
    color: 'blue'
  },
  {
    title: 'Jobs In Progress',
    value: '92.3k',
    trend: '-31.1%',
    trendUp: false,
    data: jobsInProgressData,
    color: 'orange'
  },
  {
    title: 'Finished Jobs',
    value: '66.3k',
    trend: '+3.3%',
    trendUp: true,
    data: finishedJobsData,
    color: 'green'
  },
  {
    title: 'New Leads',
    value: '92.3k',
    trend: '+31.1%',
    trendUp: true,
    data: newLeadsData,
    color: 'purple'
  }
]

export const navigationItems = [
  { icon: 'Home', label: 'Home', active: true },
  { icon: 'Calendar', label: 'Calendar' },
  { icon: 'MapPin', label: 'Map' },
  { icon: 'Users', label: 'Clients' },
  { icon: 'Briefcase', label: 'Jobs' },
  { icon: 'CheckCircle', label: 'Quotes' },
  { icon: 'List', label: 'My Services' }
]
