export const navItems = [
  { name: 'Overview', badge: 'Live' },
  { name: 'Analytics', badge: 'New' },
  { name: 'Orders' },
  { name: 'Customers' },
  { name: 'Products' },
  { name: 'Messages', badge: '12' },
]

export const statCards = [
  {
    title: 'Revenue',
    value: '$128.4k',
    change: '+12.8%',
    detail: 'vs last month',
    tone: 'bg-emerald-500/10 text-emerald-700',
  },
  {
    title: 'New Customers',
    value: '1,482',
    change: '+8.2%',
    detail: 'organic growth',
    tone: 'bg-sky-500/10 text-sky-700',
  },
  {
    title: 'Conversion Rate',
    value: '6.84%',
    change: '+1.4%',
    detail: 'checkout uplift',
    tone: 'bg-amber-500/10 text-amber-700',
  },
  {
    title: 'Support Score',
    value: '94.2%',
    change: '+4.9%',
    detail: 'response quality',
    tone: 'bg-rose-500/10 text-rose-700',
  },
]

export const weeklyTraffic = [
  { label: 'Mon', value: 52 },
  { label: 'Tue', value: 68 },
  { label: 'Wed', value: 61 },
  { label: 'Thu', value: 82 },
  { label: 'Fri', value: 74 },
  { label: 'Sat', value: 58 },
  { label: 'Sun', value: 88 },
]

export const monthlyTraffic = [
  { label: 'Week 1', value: 64 },
  { label: 'Week 2', value: 71 },
  { label: 'Week 3', value: 83 },
  { label: 'Week 4', value: 78 },
]

export const orderSeed = [
  { name: 'Ava Johnson', item: 'Growth plan upgrade', amount: '$240.00', status: 'Paid' },
  { name: 'Noah Kim', item: 'Team analytics add-on', amount: '$96.00', status: 'Pending' },
  { name: 'Sophia Lee', item: 'Quarterly audit package', amount: '$410.00', status: 'Paid' },
  { name: 'Mason Reed', item: 'Custom onboarding setup', amount: '$180.00', status: 'Review' },
  { name: 'Emma Carter', item: 'Operations dashboard bundle', amount: '$320.00', status: 'Paid' },
]

export const teamPerformance = [
  { name: 'Marketing', score: 88, color: 'bg-emerald-500' },
  { name: 'Sales', score: 76, color: 'bg-sky-500' },
  { name: 'Product', score: 91, color: 'bg-violet-500' },
  { name: 'Support', score: 84, color: 'bg-amber-500' },
]

export const schedule = [
  { time: '09:30', title: 'KPI sync with founders', tag: 'Strategy' },
  { time: '11:00', title: 'Retention experiment review', tag: 'Growth' },
  { time: '14:15', title: 'Support ops handoff', tag: 'Ops' },
  { time: '16:00', title: 'Design QA for mobile', tag: 'Product' },
]

export const messageThreads = [
  {
    id: 'support-bot',
    from: 'Support Bot',
    text: '4 customers are waiting for a reply in live chat.',
    time: '2 min ago',
    status: 'Online',
    messages: [
      { sender: 'Support Bot', text: 'Aashir, there are 4 open chats waiting in the support queue.', time: '09:42 AM', own: false },
      { sender: 'Aashir', text: 'Which conversations need attention first?', time: '09:43 AM', own: true },
      { sender: 'Support Bot', text: 'Two refund questions and two shipping delay complaints are marked urgent.', time: '09:44 AM', own: false },
    ],
  },
  {
    id: 'design-team',
    from: 'Design Team',
    text: 'The updated mobile card layout is ready for your review.',
    time: '18 min ago',
    status: 'Team',
    messages: [
      { sender: 'Design Team', text: 'We finished the responsive dashboard cards for tablet and mobile.', time: '09:20 AM', own: false },
      { sender: 'Aashir', text: 'Nice. Did you also tighten the spacing for the top toolbar?', time: '09:24 AM', own: true },
      { sender: 'Design Team', text: 'Yes, the search row and action spacing are both included in the latest draft.', time: '09:25 AM', own: false },
    ],
  },
  {
    id: 'sales-lead',
    from: 'Sales Lead',
    text: 'Quarterly spring campaign copy has been approved.',
    time: '1 hr ago',
    status: 'Available',
    messages: [
      { sender: 'Sales Lead', text: 'The campaign copy for the spring launch has been approved by marketing.', time: '08:31 AM', own: false },
      { sender: 'Aashir', text: 'Perfect. Please schedule it after the analytics banner goes live.', time: '08:34 AM', own: true },
      { sender: 'Sales Lead', text: 'Done. We have it lined up for tomorrow morning.', time: '08:36 AM', own: false },
    ],
  },
]

export const customers = [
  { name: 'Ava Johnson', segment: 'Premium', spend: '$3,240' },
  { name: 'Noah Kim', segment: 'Growth', spend: '$1,460' },
  { name: 'Sophia Lee', segment: 'Enterprise', spend: '$5,980' },
]

export const products = [
  {
    name: 'Apple MacBook Air M3',
    category: 'Laptops',
    price: '$1,099',
    stock: '18 units in stock',
    sales: '284 sales this month',
  },
  {
    name: 'Sony WH-1000XM5',
    category: 'Audio',
    price: '$399',
    stock: '7 units left',
    sales: '146 sales this month',
  },
  {
    name: 'Apple Watch Series 9',
    category: 'Wearables',
    price: '$429',
    stock: '24 units in stock',
    sales: '198 sales this month',
  },
  {
    name: 'Samsung Odyssey G6',
    category: 'Monitors',
    price: '$699',
    stock: '11 units in stock',
    sales: '63 sales this month',
  },
]
