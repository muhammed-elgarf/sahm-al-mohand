import { useState, useRef, useEffect } from 'react';
import {
  LayoutDashboard,
  BarChart3,
  Users,
  ShoppingCart,
  Settings,
  Search,
  Bell,
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal,
  CalendarDays,
  Download,
  Zap,
  CheckCheck,
  X,
  BriefcaseBusiness,
  Globe,
  Smartphone,
  FileCheck,
  ChartNoAxesCombined,
  GitBranch,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
  LineChart,
  Line,
} from 'recharts';
import { motion } from 'framer-motion';
import './App.css';
import { supabase } from './supabase';
const revenueData = [
  { month: 'Jan', revenue: 2400, orders: 1800 },
  { month: 'Feb', revenue: 3200, orders: 2200 },
  { month: 'Mar', revenue: 2800, orders: 2100 },
  { month: 'Apr', revenue: 4100, orders: 2900 },
  { month: 'May', revenue: 3600, orders: 2500 },
  { month: 'Jun', revenue: 5200, orders: 3400 },
  { month: 'Jul', revenue: 4700, orders: 3100 },
  { month: 'Aug', revenue: 6100, orders: 4000 },
  { month: 'Sep', revenue: 5400, orders: 3600 },
  { month: 'Oct', revenue: 7200, orders: 4800 },
  { month: 'Nov', revenue: 6500, orders: 4300 },
  { month: 'Dec', revenue: 8400, orders: 5600 },
];

const monthlyData = [
  { month: 'Day 1', revenue: 800, orders: 500 },
  { month: 'Day 5', revenue: 1200, orders: 850 },
  { month: 'Day 10', revenue: 950, orders: 700 },
  { month: 'Day 15', revenue: 1800, orders: 1200 },
  { month: 'Day 20', revenue: 1500, orders: 1000 },
  { month: 'Day 25', revenue: 2400, orders: 1700 },
  { month: 'Day 30', revenue: 3200, orders: 2300 },
];

const services = [
  {
    title: 'Software Testing & QA',
    description:
      'Test your projects with Manual Testing, Automation Testing, and API Testing. Includes test cases, bug reporting, and quality assurance.',
    icon: CheckCheck,
  },
  {
    title: 'Website Development',
    description:
      'Build, redesign, and improve responsive, professional websites.',
    icon: Globe,
  },
  {
    title: 'Portfolio Design',
    description:
      'Create a professional portfolio to showcase your skills, projects, and achievements.',
    icon: BriefcaseBusiness,
  },
  {
    title: 'ATS-Friendly CV',
    description:
      'Create and optimize your CV for ATS compatibility and clearer presentation of your skills.',
    icon: FileCheck,
  },
  {
    title: 'Dashboard Development',
    description:
      'Design modern, responsive dashboards with interactive charts and business insights.',
    icon: ChartNoAxesCombined,
  },
  {
    title: 'App Development',
    description:
      'Build modern applications tailored to your project requirements.',
    icon: Smartphone,
  },
  {
    title: 'LinkedIn Profile Optimization',
    description:
      'Create, update, and improve your LinkedIn profile to present your professional brand.',
    icon: Users,
  },
  {
    title: 'GitHub Profile Optimization',
    description:
      'Organize your repositories and improve your GitHub profile to showcase your projects.',
    icon: GitBranch,
  },
  {
    title: 'API Testing',
    description:
      'Test API endpoints, validate responses, verify status codes, and document test results.',
    icon: Zap,
  },
];


const products = [
  { name: 'Wireless Headphones', category: 'Electronics', sales: 1248, price: '$89.00', status: 'In Stock' },
  { name: 'Smart Watch Pro', category: 'Wearables', sales: 986, price: '$149.00', status: 'In Stock' },
  { name: 'Minimal Backpack', category: 'Accessories', sales: 754, price: '$65.00', status: 'Low Stock' },
  { name: 'Studio Speaker', category: 'Electronics', sales: 621, price: '$120.00', status: 'In Stock' },
];

const customers = [
  { name: 'Ahmed Mohamed', email: 'ahmed.mohamed@example.com', service: 'Software Testing & QA', status: 'Active' },
  { name: 'Omar Mahmoud', email: 'omar.mahmoud@example.com', service: 'Website Development', status: 'Active' },
  { name: 'Mariam Hassan', email: 'mariam.hassan@example.com', service: 'Portfolio Design', status: 'Active' },
  { name: 'Youssef Ali', email: 'youssef.ali@example.com', service: 'ATS-Friendly CV', status: 'Active' },
  { name: 'Nour Ahmed', email: 'nour.ahmed@example.com', service: 'Dashboard Development', status: 'Active' },
  { name: 'Karim Mostafa', email: 'karim.mostafa@example.com', service: 'App Development', status: 'Active' },
  { name: 'Salma Ibrahim', email: 'salma.ibrahim@example.com', service: 'LinkedIn Profile Optimization', status: 'Active' },
  { name: 'Mahmoud Adel', email: 'mahmoud.adel@example.com', service: 'GitHub Profile Optimization', status: 'Inactive' },
  { name: 'Farah Samir', email: 'farah.samir@example.com', service: 'API Testing', status: 'Active' },
  { name: 'Mostafa Khaled', email: 'mostafa.khaled@example.com', service: 'Software Testing & QA', status: 'Active' },
  { name: 'Hana Sherif', email: 'hana.sherif@example.com', service: 'Website Development', status: 'Active' },
  { name: 'Amr Tarek', email: 'amr.tarek@example.com', service: 'Portfolio Design', status: 'Inactive' },
  { name: 'Nada Wael', email: 'nada.wael@example.com', service: 'ATS-Friendly CV', status: 'Active' },
  { name: 'Ziad Ashraf', email: 'ziad.ashraf@example.com', service: 'Dashboard Development', status: 'Active' },
  { name: 'Reem Hossam', email: 'reem.hossam@example.com', service: 'App Development', status: 'Active' },
  { name: 'Ali Fathy', email: 'ali.fathy@example.com', service: 'LinkedIn Profile Optimization', status: 'Active' },
  { name: 'Dina Ehab', email: 'dina.ehab@example.com', service: 'GitHub Profile Optimization', status: 'Active' },
  { name: 'Seif Wael', email: 'seif.wael@example.com', service: 'API Testing', status: 'Inactive' },
];

const orders = [
  { id: '#ORD-1048', customer: 'Olivia Martin', total: '$249.00', status: 'Completed' },
  { id: '#ORD-1047', customer: 'James Wilson', total: '$149.00', status: 'Pending' },
  { id: '#ORD-1046', customer: 'Sophia Chen', total: '$89.00', status: 'Cancelled' },
  { id: '#ORD-1045', customer: 'Noah Williams', total: '$320.00', status: 'Completed' },
];
const activities = [
  {
    id: 1,
    title: 'New order received',
    description: 'Olivia Martin placed an order',
    time: '2 minutes ago',
    type: 'order',
  },
  {
    id: 2,
    title: 'New customer registered',
    description: 'James Wilson joined your store',
    time: '15 minutes ago',
    type: 'customer',
  },
  {
    id: 3,
    title: 'Payment completed',
    description: 'Order #ORD-1045 was paid',
    time: '1 hour ago',
    type: 'payment',
  },
  {
    id: 4,
    title: 'Stock running low',
    description: 'Minimal Backpack is running low',
    time: '3 hours ago',
    type: 'warning',
  },
];


function App() {
  const [activeNav, setActiveNav] = useState('Overview');
  const [search, setSearch] = useState('');
  const [period, setPeriod] = useState('12 months');
  const [chartType, setChartType] = useState<'area' | 'line' | 'bar'>('area');
  const [selectedService, setSelectedService] = useState<
    (typeof services)[number] | null
  >(null);


const [user, setUser] = useState<{
  id: string;
  email?: string;
} | null>(null);

const [clientType, setClientType] = useState<'Personal' | 'Company'>('Personal');
const [companyName, setCompanyName] = useState('');
const [designIdeas, setDesignIdeas] = useState('');
const [projectDetails, setProjectDetails] = useState('');
const [requestLoading, setRequestLoading] = useState(false);
const [requestMessage, setRequestMessage] = useState('');
const [requestSaved, setRequestSaved] = useState(false);



const [authLoading, setAuthLoading] = useState(true);
useEffect(() => {
  let mounted = true;

  supabase.auth.getSession().then(({ data, error }) => {
    if (!mounted) return;

    if (error) {
      setAuthMessage(error.message);
    }

    setUser(data.session?.user ?? null);
    setAuthLoading(false);
  });

  const {
    data: { subscription },
  } = supabase.auth.onAuthStateChange((_event, session) => {
    setUser(session?.user ?? null);
    setAuthLoading(false);
  });

  return () => {
    mounted = false;
    subscription.unsubscribe();
  };
}, []);
const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
const [authEmail, setAuthEmail] = useState('');
const [authPassword, setAuthPassword] = useState('');
const [authMessage, setAuthMessage] = useState('');

const stats = [
  {
    title: 'Total Project Revenue',
    value: period === '30 days' ? '15,000 EGP' : '45,000 EGP',
    change: period === '30 days' ? '+8.4%' : '+12.8%',
    positive: true,
    icon: BarChart3,
    sparkline: period === '30 days'
      ? [12, 16, 14, 21, 18, 25]
      : [15, 20, 17, 26, 23, 32],
  },
  {
    title: 'Total Clients',
    value: '18',
    change: '+3',
    positive: true,
    icon: Users,
    sparkline: period === '30 days'
      ? [10, 14, 12, 18, 16, 24]
      : [12, 17, 15, 22, 25, 31],
  },
  {
    title: 'Completed Projects',
    value: '12',
    change: '+2',
    positive: true,
    icon: CheckCheck,
    sparkline: period === '30 days'
      ? [14, 18, 13, 20, 17, 23]
      : [18, 15, 22, 19, 25, 28],
  },
  {
    title: 'Average Project Value',
    value: '3,750 EGP',
    change: '+9.2%',
    positive: true,
    icon: ShoppingCart,
    sparkline: period === '30 days'
      ? [18, 15, 20, 17, 22, 24]
      : [14, 19, 16, 23, 21, 29],
  },
  {
    title: 'Pending Requests',
    value: '6',
    change: '3 new',
    positive: true,
    icon: Zap,
    sparkline: period === '30 days'
      ? [28, 24, 26, 19, 21, 15]
      : [30, 26, 23, 25, 18, 13],
  },
];


const [showNotifications, setShowNotifications] = useState(false);
const notificationsRef = useRef<HTMLDivElement>(null);
useEffect(() => {
  const handleClickOutside = (event: MouseEvent) => {
    if (
      notificationsRef.current &&
      !notificationsRef.current.contains(event.target as Node)
    ) {
      setShowNotifications(false);
    }
  };

  document.addEventListener('mousedown', handleClickOutside);

  return () => {
    document.removeEventListener('mousedown', handleClickOutside);
  };
}, []);

const [notifications, setNotifications] = useState([
  { id: 1, title: 'Welcome to Test & Build', message: 'Your dashboard is ready.', read: false },
  { id: 2, title: 'Analytics updated', message: 'Your latest report is available.', read: false },
  { id: 3, title: 'Workspace active', message: 'Everything is running smoothly.', read: true },
]);

const unreadCount = notifications.filter(
  (notification) => !notification.read
).length;

const markAllAsRead = () => {
  setNotifications((current) =>
    current.map((notification) => ({ ...notification, read: true }))
  );
};

const removeNotification = (id: number) => {
  setNotifications((current) =>
    current.filter((notification) => notification.id !== id)
  );
};

const handleAuth = async (event: React.FormEvent<HTMLFormElement>) => {
  event.preventDefault();
  setAuthMessage('');

  if (authMode === 'signup') {
    const { error } = await supabase.auth.signUp({
      email: authEmail,
      password: authPassword,
    });

    if (error) {
      setAuthMessage(error.message);
    } else {
      setAuthMessage(
        'Account created. Check your email if confirmation is required.'
      );
    }
  } else {
    const { error } = await supabase.auth.signInWithPassword({
      email: authEmail,
      password: authPassword,
    });

    if (error) {
      setAuthMessage(error.message);
    }
  }
};


const handleServiceRequest = async (
  event: React.FormEvent<HTMLFormElement>
) => {
  event.preventDefault();
  setRequestMessage('');
  setRequestSaved(false);

  if (!user || !selectedService) {
    setRequestMessage('Please sign in before requesting a service.');
    return;
  }

  if (clientType === 'Company' && !companyName.trim()) {
    setRequestMessage('Please enter your company name.');
    return;
  }

  if (!projectDetails.trim()) {
    setRequestMessage('Please describe your project.');
    return;
  }

  setRequestLoading(true);

  try {
    const { error } = await supabase
      .from('service_requests')
      .insert({
        user_id: user.id,
        service_name: selectedService.title,
        client_type: clientType,
        company_name:
          clientType === 'Company' ? companyName.trim() : null,
        design_ideas: designIdeas.trim() || null,
        project_details: projectDetails.trim(),
      });

    if (error) throw error;

    setRequestSaved(true);
    setRequestMessage('Request saved successfully!');
  } catch (error) {
    setRequestMessage(
      error instanceof Error
        ? error.message
        : 'Failed to save your request.'
    );
  } finally {
    setRequestLoading(false);
  }
};


  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

if (authLoading) {
  return (
    <div className="auth-screen">
      <div className="auth-card">
        <h2>Test &amp; Build</h2>
        <p>Loading your workspace...</p>
      </div>
    </div>
  );
}

if (!user) {
  return (
    <div className="auth-screen">
      <form className="auth-card" onSubmit={handleAuth}>
        <h1>Test &amp; Build</h1>
        <p>
          {authMode === 'login'
            ? 'Sign in to your account'
            : 'Create your account'}
        </p>

        <input
          type="email"
          placeholder="Email address"
          value={authEmail}
          onChange={(e) => setAuthEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password (at least 8 characters)"
          value={authPassword}
          onChange={(e) => setAuthPassword(e.target.value)}
          minLength={8}
          required
        />

        {authMessage && <p className="auth-message">{authMessage}</p>}

        <button className="primary-button" type="submit">
          {authMode === 'login' ? 'Sign In' : 'Create Account'}
        </button>

        <button
          className="secondary-button"
          type="button"
          onClick={() => {
            setAuthMode(authMode === 'login' ? 'signup' : 'login');
            setAuthMessage('');
          }}
        >
          {authMode === 'login'
            ? 'Create a new account'
            : 'Already have an account? Sign in'}
        </button>
      </form>
    </div>
  );
}

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark"><span /></div>
          <div>
           <strong>Test <span>&amp;</span> Build</strong>
            <small>DIGITAL SOLUTIONS</small>
          </div>
        </div>

        <div className="nav-label">WORKSPACE</div>
        <nav className="navigation">
{[
  { label: 'Overview', icon: LayoutDashboard },
  { label: 'Analytics', icon: BarChart3 },
  { label: 'Customers', icon: Users },
  { label: 'Orders', icon: ShoppingCart },
  { label: 'Services', icon: BriefcaseBusiness },
].map(({ label, icon: Icon }) => (
            <button
              className={`nav-item ${activeNav === label ? 'active' : ''}`}
              key={label}
              onClick={() => setActiveNav(label)}
            >
              <Icon size={18} />
              <span>{label}</span>
              {label === 'Orders' && <span className="nav-count">8</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <button className="nav-item" onClick={() => setActiveNav('Settings')}>
            <Settings size={18} /><span>Settings</span>
          </button>
          <div className="upgrade-card">
            <div className="upgrade-icon"><Zap size={18} /></div>
            <strong>Unlock your growth</strong>
            <p>Get more insights with Test & Build.</p>
            <button onClick={() => setActiveNav('Upgrade')}> Explore Services <ArrowUpRight size={14} /></button>
          </div>
          <div className="profile">
            <div className="avatar">TB</div>
            <div className="profile-info"><strong>Test & Build</strong><small>Workspace Admin</small></div>
            <MoreHorizontal size={18} />
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb">Workspace <span>/</span> <strong>{activeNav}</strong></div>
          <div className="topbar-actions">
            <label className="search-box">
              <Search size={16} />
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products..." />
              <kbd>⌘ K</kbd>
            </label>
         
<div className="notifications-wrapper" ref={notificationsRef}>
    <button
    className="icon-button"
    aria-label="Notifications"
    onClick={() => setShowNotifications((previous) => !previous)}
  >
    <Bell size={18} />
    {unreadCount > 0 && (
      <span className="notification-count">{unreadCount}</span>
    )}
  </button>
{showNotifications && (
  <div className="notifications-panel">
    <div className="notifications-header">
      <strong>Notifications</strong>

      <button onClick={markAllAsRead}>
        <CheckCheck size={14} />
        Mark all as read
      </button>
    </div>

      {notifications.map((notification) => (
        <div
          key={notification.id}
          className={`notification-item ${notification.read ? 'read' : 'unread'}`}
        >
          <div>
            <strong>{notification.title}</strong>
            <p>{notification.message}</p>
          </div>

<button
  aria-label={`Delete ${notification.title}`}
  onClick={() => removeNotification(notification.id)}
>
  <X size={16} />
</button>

        </div>
      ))}

      {notifications.length === 0 && (
        <p className="empty-notifications">No notifications yet.</p>
      )}
    </div>
  )}
</div>

<div className="top-avatar">TB</div>
</div>
</header>

<section className="page-heading">
  <div>
    <div className="eyebrow">
      <span className="live-dot" />
      TEST &amp; BUILD WORKSPACE
    </div>


    <h1>
      {activeNav === 'Overview' ? (
        <>Good morning, <span>Team.</span></>
      ) : (
        <>{activeNav} <span>Workspace.</span></>
      )}
    </h1>

    <p>
      {{
        Overview: "Here's what's happening with your business today.",
        Analytics: 'Explore revenue trends and sales performance.',
        Customers: 'View and search your customer directory.',
        Orders: 'Track orders and review their current status.',
        Settings: 'Customize your workspace preferences.',
        Upgrade: 'Explore premium features for your business.',
      }[activeNav] ?? 'Manage your workspace.'}
    </p>
  </div>
  {['Overview', 'Analytics'].includes(activeNav) && (
    <div className="heading-actions">
      <button
        className="secondary-button"
        onClick={() =>
          setPeriod(period === '12 months' ? '30 days' : '12 months')
        }
      >
        <CalendarDays size={16} /> {period}
      </button>

      <button
        className="primary-button"
        onClick={() => window.print()}
      >
        <Download size={16} /> Export report
      </button>
    </div>
  )}

</section>




{['Overview', 'Analytics'].includes(activeNav) && (
          <section className="stats-grid">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.article
                className="stat-card"
                key={stat.title}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
              >
                <div className="stat-top"><span>{stat.title}</span><div className="stat-icon"><Icon size={18} /></div></div>

<div className="stat-main">
  <div className="stat-value">{stat.value}</div>

  <div className="stat-sparkline">
    <ResponsiveContainer width="100%" height={42}>
      <LineChart
        data={stat.sparkline.map((value) => ({ value }))}
      >
        <Line
          type="monotone"
          dataKey="value"
          stroke={stat.title === 'Churn Rate' ? '#ff6b6b' : '#ff7a36'}
          strokeWidth={2}
          dot={false}
          isAnimationActive={false}
        />
      </LineChart>
    </ResponsiveContainer>
  </div>
</div>
                <div className="stat-footer">
                  <span className={`change ${stat.positive ? 'positive' : 'negative'}`}>
                    {stat.positive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                    {stat.change}
                  </span>
                  <span>vs. last period</span>
                </div>
              </motion.article>
            );
          })}
        </section>
)}

{activeNav === 'Overview' && (
  <motion.section
    className="panel activity-panel"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
  >
    <div className="panel-heading">
      <div>
        <h2>Recent Activity</h2>
        <p>Latest updates from your workspace</p>
      </div>
    </div>

    <div className="activity-list">
      {activities.map((activity) => (
        <div className="activity-item" key={activity.id}>
          <div className={`activity-icon ${activity.type}`}>
            {activity.type === 'order' && <ShoppingCart size={18} />}
            {activity.type === 'customer' && <Users size={18} />}
            {activity.type === 'payment' && <CheckCheck size={18} />}
            {activity.type === 'warning' && <Zap size={18} />}
          </div>

          <div className="activity-content">
            <strong>{activity.title}</strong>
            <p>{activity.description}</p>
          </div>

          <span className="activity-time">{activity.time}</span>
        </div>
      ))}
    </div>
  </motion.section>
)}

{['Overview', 'Analytics'].includes(activeNav) && (
            <section className="charts-grid">
          <motion.article className="panel revenue-panel" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="panel-heading">
              <div><h2>Revenue Analytics</h2><p>Track your revenue performance over time</p></div>
              <button className="more-button" aria-label="More revenue options"><MoreHorizontal size={20} /></button>
            </div>
            
<div className="chart-type-switcher">
  {(['area', 'line', 'bar'] as const).map((type) => (
    <button
      key={type}
      className={chartType === type ? 'active' : ''}
      onClick={() => setChartType(type)}
    >
      {type.charAt(0).toUpperCase() + type.slice(1)}
    </button>
  ))}
</div>

            <div className="chart-legend"><span><i className="legend-orange" /> Revenue</span><span><i className="legend-gray" /> Orders value</span></div>
            <div className="revenue-chart">
              <ResponsiveContainer width="100%" height="100%">
                
{chartType === 'bar' ? (
  <BarChart
    data={period === '30 days' ? monthlyData : revenueData}
    margin={{ top: 10, right: 8, left: -18, bottom: 0 }}
  >
    <CartesianGrid stroke="#292a30" strokeDasharray="3 5" vertical={false} />
    <XAxis dataKey="month" tick={{ fill: '#81838e', fontSize: 11 }} axisLine={false} tickLine={false} />
    <YAxis tick={{ fill: '#81838e', fontSize: 11 }} axisLine={false} tickLine={false} />
    <Tooltip contentStyle={{ background: '#191a20', border: '1px solid #33343b', borderRadius: 10, color: '#fff' }} />
<Bar dataKey="revenue" name="Revenue" fill="#ff7a36" radius={[5, 5, 0, 0]} />
<Bar dataKey="orders" name="Orders value" fill="#70727d" radius={[5, 5, 0, 0]} />  </BarChart>
) : chartType === 'line' ? (
  <LineChart
    data={period === '30 days' ? monthlyData : revenueData}
    margin={{ top: 10, right: 8, left: -18, bottom: 0 }}
  >
    <CartesianGrid stroke="#292a30" strokeDasharray="3 5" vertical={false} />
    <XAxis dataKey="month" tick={{ fill: '#81838e', fontSize: 11 }} axisLine={false} tickLine={false} />
    <YAxis tick={{ fill: '#81838e', fontSize: 11 }} axisLine={false} tickLine={false} />
    <Tooltip contentStyle={{ background: '#191a20', border: '1px solid #33343b', borderRadius: 10, color: '#fff' }} />
    <Line type="monotone" dataKey="revenue" stroke="#ff7a36" strokeWidth={2.5} dot={false} />
    <Line type="monotone" dataKey="orders" stroke="#70727d" strokeWidth={1.5} strokeDasharray="5 5" dot={false} />
  </LineChart>
) : (
  <AreaChart
    data={period === '30 days' ? monthlyData : revenueData}
    margin={{ top: 10, right: 8, left: -18, bottom: 0 }}
  >

                  <defs>
                    <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#ff7a36" stopOpacity={0.28} />
                      <stop offset="100%" stopColor="#ff7a36" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="#292a30" strokeDasharray="3 5" vertical={false} />
                  <XAxis dataKey="month" tick={{ fill: '#81838e', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#81838e', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: '#191a20', border: '1px solid #33343b', borderRadius: 10, color: '#fff' }} />
                  <Area type="monotone" dataKey="revenue" stroke="#ff7a36" strokeWidth={2.5} fill="url(#revenueFill)" />
                  <Area type="monotone" dataKey="orders" stroke="#70727d" strokeWidth={1.5} strokeDasharray="5 5" fill="transparent" />
                </AreaChart>
)}
              </ResponsiveContainer>
            </div>
          </motion.article>

          <motion.article className="panel sales-panel" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15 }}>
            <div className="panel-heading"><div><h2>Sales Performance</h2><p>{period === '30 days' ? 'Daily sales breakdown' : 'Monthly sales breakdown'}</p></div><button className="more-button" aria-label="More sales options"><MoreHorizontal size={20} /></button></div>
            <div className="sales-total">$48,294 <span>+18.6%</span></div>
            <div className="sales-chart">
              <ResponsiveContainer width="100%" height="100%">
<BarChart
  data={period === '30 days' ? monthlyData : revenueData.slice(0, 8)}
  margin={{ top: 8, right: 0, left: -24, bottom: 0 }}
>                  <CartesianGrid stroke="#292a30" strokeDasharray="3 5" vertical={false} />
                  <XAxis dataKey="month" tick={{ fill: '#81838e', fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#81838e', fontSize: 10 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: '#191a20', border: '1px solid #33343b', borderRadius: 10, color: '#fff' }} />
                  <Bar dataKey="revenue" fill="#ff7a36" radius={[5, 5, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="sales-note"><span className="live-dot" /> Sales are up 18.6% this month</div>
          </motion.article>
        </section>
)}


{activeNav === 'Services' && (
  <motion.section
    className="services-grid"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4 }}
  >
    {services.map((service, index) => {
      const Icon = service.icon;

      return (
        <motion.article
          className="panel service-card"
          key={service.title}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: index * 0.05 }}
        >
          <button
            type="button"
            className="service-card-trigger"
            onClick={() => setSelectedService(service)}
            aria-label={`View details for ${service.title}`}
          >
            <div className="service-icon">
              <Icon size={22} />
            </div>

            <h2>{service.title}</h2>
            <p>{service.description}</p>

            <div className="service-card-footer">
              <span>View Service Details</span>
              <ArrowUpRight size={16} />
            </div>
          </button>
        </motion.article>
      );
    })}
  </motion.section>
)}


{activeNav === 'Analytics' && (
  <section className="panel ai-insights-panel">
    <div className="panel-heading">
      <div>
        <h2><Zap size={18} /> AI Insights</h2>
        <p>Smart analysis of your business performance</p>
      </div>
      <span className="insight-badge">High Impact</span>
    </div>

    <div className="insight-content">
      <h3>
        {period === '30 days'
          ? 'Revenue is showing positive short-term growth'
          : 'Revenue performance is trending upward'}
      </h3>
      <p>
        {period === '30 days'
          ? 'Revenue increased during the last 30 days. Review daily sales performance to identify opportunities for further growth.'
          : 'Revenue data shows positive growth across the selected 12-month period. Review monthly sales trends to identify your strongest-performing months.'}
      </p>
    </div>

    <div className="insight-metrics">
      <div>
        <span>Revenue Growth</span>
        <strong>{period === '30 days' ? '+8.4%' : '+12.8%'}</strong>
      </div>
      <div>
        <span>Selected Period</span>
        <strong>{period}</strong>
      </div>
    </div>

    <div className="insight-footer">
      <span className="live-dot" />
      Insights based on dashboard sample data
    </div>
  </section>
)}


{activeNav === 'Analytics' && (
  <section className="panel channel-panel">
    <div className="panel-heading">
      <div>
        <h2>Revenue by Channel</h2>
        <p>Revenue distribution across acquisition channels</p>
      </div>
    </div>

    <div className="channel-list">
      {[
        { name: 'Website', value: 42, color: '#ff7a36' },
        { name: 'Social Media', value: 28, color: '#8b7cff' },
        { name: 'Direct', value: 18, color: '#42b8a8' },
        { name: 'Referral', value: 12, color: '#e5b454' },
      ].map((channel) => (
        <div className="channel-item" key={channel.name}>
          <div className="channel-label">
            <span>{channel.name}</span>
            <strong>{channel.value}%</strong>
          </div>

          <div className="channel-track">
            <div
              className="channel-fill"
              style={{
                width: `${channel.value}%`,
                background: channel.color,
              }}
            />
          </div>
        </div>
      ))}
    </div>

    <p className="channel-note">
      Illustrative distribution based on sample data.
    </p>
  </section>
)}


{activeNav === 'Analytics' && (
  <section className="panel segment-panel">
    <div className="panel-heading">
      <div>
        <h2>Users by Segment</h2>
        <p>Breakdown of users across customer segments</p>
      </div>
    </div>

    <div className="segment-list">
      {[
        { name: 'New Users', value: 35, color: '#ff7a36' },
        { name: 'Returning Users', value: 45, color: '#8b7cff' },
        { name: 'Premium Users', value: 20, color: '#42b8a8' },
      ].map((segment) => (
        <div className="segment-item" key={segment.name}>
          <div className="segment-label">
            <span>
              <span
                className="segment-dot"
                style={{ background: segment.color }}
              />
              {segment.name}
            </span>
            <strong>{segment.value}%</strong>
          </div>

          <div className="segment-track">
            <div
              className="segment-fill"
              style={{
                width: `${segment.value}%`,
                background: segment.color,
              }}
            />
          </div>
        </div>
      ))}
    </div>

    <p className="segment-note">
      Illustrative breakdown based on sample data.
    </p>
  </section>
)}


{activeNav === 'Analytics' && (
  <section className="panel anomalies-panel">
    <div className="panel-heading">
      <div>
        <h2>Recent Anomalies</h2>
        <p>Unusual changes detected in your business metrics</p>
      </div>
      <span className="anomaly-count">3 Alerts</span>
    </div>

    <div className="anomaly-list">
      {[
        {
          title: 'Revenue Drop Detected',
          description: 'Revenue decreased by 12% compared to the previous period.',
          time: '10 minutes ago',
          severity: 'High',
        },
        {
          title: 'Order Cancellations Increased',
          description: 'Cancellation rate is above the expected threshold.',
          time: '35 minutes ago',
          severity: 'Medium',
        },
        {
          title: 'Low Stock Warning',
          description: 'Some products are approaching their minimum stock level.',
          time: '1 hour ago',
          severity: 'Low',
        },
      ].map((anomaly) => (
        <div className="anomaly-item" key={anomaly.title}>
          <div className={`anomaly-indicator ${anomaly.severity.toLowerCase()}`} />

          <div className="anomaly-details">
            <h3>{anomaly.title}</h3>
            <p>{anomaly.description}</p>
            <span>{anomaly.time}</span>
          </div>

          <span className={`anomaly-severity ${anomaly.severity.toLowerCase()}`}>
            {anomaly.severity}
          </span>
        </div>
      ))}
    </div>

    <p className="anomaly-note">
      Demo alerts based on illustrative sample data.
    </p>
  </section>
)}

{activeNav === 'Overview' && (
        <section className="panel products-panel">
          <div className="panel-heading products-heading">
            <div><h2>Top Products</h2><p>Your best performing products this month</p></div>
            <button className="secondary-button compact" onClick={() => setSearch('')}>View all products <ArrowUpRight size={14} /></button>
          </div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>PRODUCT</th><th>CATEGORY</th><th>UNITS SOLD</th><th>PRICE</th><th>STATUS</th><th /></tr></thead>
              <tbody>
                {filteredProducts.map((product) => (
                  <tr key={product.name}>
                    <td><div className="product-name"><div className="product-thumb">{product.name.slice(0, 1)}</div><strong>{product.name}</strong></div></td>
                    <td>{product.category}</td>
                    <td>{product.sales.toLocaleString()}</td>
                    <td className="price-cell">{product.price}</td>
                    <td><span className={`status ${product.status === 'In Stock' ? 'in-stock' : 'low-stock'}`}><i />{product.status}</span></td>
                    <td><button className="more-button" aria-label={`Options for ${product.name}`}><MoreHorizontal size={18} /></button></td>
                  </tr>
                ))}
                {filteredProducts.length === 0 && <tr><td colSpan={6} className="empty-state">No matching products found.</td></tr>}
              </tbody>
            </table>
          </div>
        </section>
        )}
{activeNav === 'Orders' && (
  <section className="panel products-panel">
    <div className="panel-heading products-heading">
      <div>
        <h2>Order Management</h2>
        <p>Review recent orders and their status</p>
      </div>
      <span className="nav-count">{orders.length} orders</span>
    </div>

    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>ORDER ID</th>
            <th>CUSTOMER</th>
            <th>TOTAL</th>
            <th>STATUS</th>
          </tr>
        </thead>
        <tbody>
          {orders
            .filter((order) =>
              `${order.id} ${order.customer} ${order.status}`
                .toLowerCase()
                .includes(search.toLowerCase())
            )
            .map((order) => (
              <tr key={order.id}>
                <td><strong>{order.id}</strong></td>
                <td>{order.customer}</td>
                <td className="price-cell">{order.total}</td>
                <td>
                  <span className={`status ${order.status === 'Completed' ? 'in-stock' : 'low-stock'}`}>
                    <i />{order.status}
                  </span>
                </td>
              </tr>
            ))}
          {orders.filter((order) =>
            `${order.id} ${order.customer} ${order.status}`
              .toLowerCase()
              .includes(search.toLowerCase())
          ).length === 0 && (
            <tr><td colSpan={4} className="empty-state">No orders found.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  </section>
)}

{activeNav === 'Customers' && (
  <section className="panel products-panel">
    <div className="panel-heading products-heading">
      <div>
        <h2>Customer Directory</h2>
        <p>View your customers and their account status</p>
      </div>
      <span className="nav-count">{customers.length} customers</span>
    </div>

    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>CUSTOMER</th>
            <th>EMAIL</th>
           <th>SERVICE</th>
            <th>STATUS</th>
          </tr>
        </thead>
        <tbody>
          {customers
            .filter((customer) =>
              `${customer.name} ${customer.email} ${customer.status}`
                .toLowerCase()
                .includes(search.toLowerCase())
            )
            .map((customer) => (
              <tr key={customer.email}>
                <td><strong>{customer.name}</strong></td>
                <td>{customer.email}</td>
<td className="customer-service">{customer.service}</td>
                <td>
                  <span className={`status ${customer.status === 'Active' ? 'in-stock' : 'low-stock'}`}>
                    <i />{customer.status}
                  </span>
                </td>
              </tr>
            ))}
          {customers.filter((customer) =>
            `${customer.name} ${customer.email} ${customer.status}`
              .toLowerCase()
              .includes(search.toLowerCase())
          ).length === 0 && (
            <tr><td colSpan={4} className="empty-state">No customers found.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  </section>
)}

{activeNav === 'Settings' && (
  <section className="panel simple-view">
    <h2>Workspace Settings</h2>
    <p>Manage your dashboard preferences.</p>

    <div className="settings-row">
      <div>
        <strong>Reporting period</strong>
        <p>Choose the default reporting range.</p>
      </div>
      <button
        className="secondary-button"
        onClick={() =>
          setPeriod(period === '12 months' ? '30 days' : '12 months')
        }
      >
        {period}
      </button>
    </div>

    <div className="settings-row">
      <div>
        <strong>Search filters</strong>
        <p>Clear the current search query.</p>
      </div>
      <button
        className="secondary-button"
        onClick={() => setSearch('')}
      >
        Clear search
      </button>
    </div>
  </section>
)}

{activeNav === 'Upgrade' && (
  <section className="panel simple-view">
    <div className="eyebrow">TEST &amp; BUILD</div>
    <h2>Grow with better insights.</h2>
    <p>This demo workspace showcases premium analytics features.</p>
    <button
      className="primary-button"
      onClick={() => setActiveNav('Analytics')}
    >
      Explore Analytics <ArrowUpRight size={16} />
    </button>
  </section>
)}


{selectedService && (
  <div
    className="service-modal-overlay"
    onClick={() => setSelectedService(null)}
  >
    <motion.section
      className="service-modal panel"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      initial={{ opacity: 0, scale: 0.95, y: 15 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      onClick={(event) => event.stopPropagation()}
    >
      <button
        type="button"
        className="service-modal-close"
        onClick={() => setSelectedService(null)}
        aria-label="Close service details"
      >
        <X size={20} />
      </button>

      <div className="service-icon">
        <selectedService.icon size={24} />
      </div>

      <h2 id="service-modal-title">{selectedService.title}</h2>
      <p>{selectedService.description}</p>

      <h3>What's included</h3>
      <ul>
        <li>Service tailored to your project needs.</li>
        <li>Clear communication about scope and deliverables.</li>
        <li>Review of requirements before work begins.</li>
      </ul>

      <h3>What we'll need from you</h3>
      <ul>
        <li>A brief description of your project.</li>
        <li>Any relevant links, files, or requirements.</li>
        <li>Your expected timeline and goals.</li>
      </ul>

<form onSubmit={handleServiceRequest} className="service-request-form">
  <h3>Project Request</h3>

  <label htmlFor="clientType">Client Type</label>
  <select
    id="clientType"
    value={clientType}
    onChange={(e) => setClientType(e.target.value as 'Personal' | 'Company')}
  >
    <option value="Personal">Personal</option>
    <option value="Company">Company</option>
  </select>

  {clientType === 'Company' && (
    <>
      <label htmlFor="companyName">Company Name</label>
      <input
        id="companyName"
        value={companyName}
        onChange={(e) => setCompanyName(e.target.value)}
        placeholder="Enter company name"
        required
      />
    </>
  )}

  <label htmlFor="designIdeas">Design Ideas (Optional)</label>
  <textarea
    id="designIdeas"
    value={designIdeas}
    onChange={(e) => setDesignIdeas(e.target.value)}
    placeholder="Share your design ideas"
    rows={3}
  />

  <label htmlFor="projectDetails">Project Details</label>
  <textarea
    id="projectDetails"
    value={projectDetails}
    onChange={(e) => setProjectDetails(e.target.value)}
    placeholder="Describe what you need"
    rows={4}
    required
  />

  {requestMessage && <p role="status">{requestMessage}</p>}

  {!requestSaved ? (
    <button
      type="submit"
      className="primary-button service-whatsapp-button"
      disabled={requestLoading}
    >
      {requestLoading ? 'Saving Request...' : 'Submit Service Request'}
    </button>
  ) : (
    <button
      type="button"
      className="primary-button service-whatsapp-button"
      onClick={() => {
        const message =
          `Hello Test & Build! I'm interested in: ${selectedService?.title}.\n` +
          `Client Type: ${clientType}\n` +
          (clientType === 'Company' ? `Company: ${companyName}\n` : '') +
          `Project Details: ${projectDetails}\n` +
          `Design Ideas: ${designIdeas || 'Not specified'}`;

        window.open(
          `https://wa.me/201006896936?text=${encodeURIComponent(message)}`,
          '_blank',
          'noopener,noreferrer'
        );
      }}
    >
      Open WhatsApp
      <ArrowUpRight size={16} />
    </button>
  )}
</form>
    </motion.section>
  </div>
)}


        <footer className="dashboard-footer"><span>© 2026 TEST & BUILD</span><span>CRAFTED BY <strong>TEST & BUILD</strong></span><span><i className="live-dot" /> ALL SYSTEMS OPERATIONAL</span></footer>
      </main>
    </div>
  );
}

export default App;
