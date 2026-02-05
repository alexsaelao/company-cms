import {
    User,
    Service,
    Product,
    Client,
    Experience,
    News,
    StatCard,
    ChartData,
    Status
} from '@/types';

export const mockStats: StatCard[] = [
    { title: 'Total Visits', value: '142,384', change: 12.5, trend: 'up', icon: 'Users' },
    { title: 'Page Views', value: '1.2M', change: 8.2, trend: 'up', icon: 'Eye' },
    { title: 'News Read', value: '45,231', change: -2.1, trend: 'down', icon: 'FileText' },
    { title: 'Total Content', value: '342', change: 0, trend: 'neutral', icon: 'Database' },
];

export const mockVisitsData: ChartData[] = Array.from({ length: 30 }, (_, i) => ({
    name: `Day ${i + 1}`,
    value: Math.floor(Math.random() * 5000) + 1000,
}));

export const mockTrafficSource: ChartData[] = [
    { name: 'Direct', value: 400 },
    { name: 'Social', value: 300 },
    { name: 'Organic', value: 300 },
    { name: 'Referral', value: 200 },
];

export const mockDeviceData: ChartData[] = [
    { name: 'Desktop', value: 60 },
    { name: 'Mobile', value: 35 },
    { name: 'Tablet', value: 5 },
];

export const mockUsers: User[] = [
    { id: '1', name: 'Alex Johnson', email: 'alex@company.com', role: 'admin', status: 'active', avatar: 'https://i.pravatar.cc/150?u=1' },
    { id: '2', name: 'Sarah Smith', email: 'sarah@company.com', role: 'editor', status: 'active', avatar: 'https://i.pravatar.cc/150?u=2' },
    { id: '3', name: 'Mike Brown', email: 'mike@company.com', role: 'viewer', status: 'inactive', avatar: 'https://i.pravatar.cc/150?u=3' },
    { id: '4', name: 'Emily Davis', email: 'emily@company.com', role: 'editor', status: 'active', avatar: 'https://i.pravatar.cc/150?u=4' },
    { id: '5', name: 'Chris Wilson', email: 'chris@company.com', role: 'viewer', status: 'active', avatar: 'https://i.pravatar.cc/150?u=5' },
    { id: '6', name: 'Jessica Taylor', email: 'jessica@company.com', role: 'editor', status: 'active', avatar: 'https://i.pravatar.cc/150?u=6' },
];

export const mockServices: Service[] = [
    {
        id: '1',
        title: 'Web Development',
        title_la: 'ການພັດທະນາເວັບໄຊ',
        slug: 'web-development',
        status: 'published',
        description: 'Full-stack web solutions.',
        tags: ['React', 'Next.js', 'Frontend'],
        details: ['Custom Design', 'SEO Optimized', 'Responsive Layout'],
        details_la: ['ການອອກແບບທີ່ກຳນົດເອງ', 'ປັບປຸງ SEO', 'ຮອງຮັບທຸກໜ້າຈໍ'],
        updatedAt: '2023-10-25'
    },
    {
        id: '2',
        title: 'Mobile App',
        title_la: 'ແອັບມືຖື',
        slug: 'mobile-app',
        status: 'published',
        description: 'iOS and Android applications.',
        tags: ['iOS', 'Android', 'Flutter'],
        details: ['Push Notifications', 'Offline Mode', 'App Store Submission'],
        updatedAt: '2023-10-20'
    },
    {
        id: '3',
        title: 'UI/UX Design',
        slug: 'ui-ux-design',
        status: 'published',
        description: 'User-centered design.',
        tags: ['Figma', 'Prototyping'],
        updatedAt: '2023-10-15'
    },
    { id: '4', title: 'SEO Optimization', slug: 'seo-optimization', status: 'draft', description: 'Search engine ranking improvement.', updatedAt: '2023-10-10' },
    { id: '5', title: 'Digital Marketing', slug: 'digital-marketing', status: 'published', description: 'Online marketing campaigns.', updatedAt: '2023-10-05' },
    { id: '6', title: 'Cloud Solutions', slug: 'cloud-solutions', status: 'published', description: 'AWS and Azure integration.', updatedAt: '2023-10-01' },
    { id: '7', title: 'Data Analytics', slug: 'data-analytics', status: 'draft', description: 'Business intelligence and reporting.', updatedAt: '2023-09-28' },
    { id: '8', title: 'Consulting', slug: 'consulting', status: 'published', description: 'Tech strategy consulting.', updatedAt: '2023-09-25' },
];

export const mockProducts: Product[] = [
    { id: '1', title: 'Enterprise CRM', slug: 'enterprise-crm', price: 999, status: 'published', image: '/placeholder.png', stock: 50, updatedAt: '2023-11-01' },
    { id: '2', title: 'Analytics Dashboard', slug: 'analytics-dashboard', price: 499, status: 'published', image: '/placeholder.png', stock: 100, updatedAt: '2023-10-28' },
    { id: '3', title: 'Inventory System', slug: 'inventory-system', price: 799, status: 'draft', image: '/placeholder.png', stock: 20, updatedAt: '2023-10-25' },
    // Add more mock products as needed to reach 12
    ...Array.from({ length: 9 }, (_, i) => ({
        id: `${i + 4}`,
        title: `Product ${i + 4}`,
        slug: `product-${i + 4}`,
        price: Math.floor(Math.random() * 1000) + 100,
        status: (i % 3 === 0 ? 'draft' : 'published') as Status,
        image: '/placeholder.png',
        stock: Math.floor(Math.random() * 100),
        updatedAt: '2023-10-01'
    }))
];

export const mockClients: Client[] = Array.from({ length: 10 }, (_, i) => ({
    id: `${i + 1}`,
    name: `Client Company ${i + 1}`,
    logo: '/placeholder.png',
    status: i % 3 === 0 ? 'inactive' : 'active',
    website: `https://client${i + 1}.com`,
}));

export const mockExperiences: Experience[] = Array.from({ length: 9 }, (_, i) => ({
    id: `${i + 1}`,
    title: `Project ${String.fromCharCode(65 + i)}`,
    company: `Partner ${i + 1}`,
    period: '2022 - 2023',
    description: 'Successfully delivered enterprise solution.',
}));

export const mockNews: News[] = [
    {
        id: '1',
        title: 'Company Launches New AI Feature',
        slug: 'company-launches-new-ai-feature',
        category: 'Technology',
        tags: ['AI', 'Innovation'],
        status: 'published',
        publishDate: '2023-11-10',
        author: mockUsers[0],
        viewCount: 1542,
        coverImage: '/placeholder.png',
        youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        content: '<p>Standard rich text content...</p>',
    },
    {
        id: '2',
        title: 'Q3 Financial Report',
        slug: 'q3-financial-report',
        category: 'Finance',
        tags: ['Report', 'Q3'],
        status: 'published',
        publishDate: '2023-10-15',
        author: mockUsers[1],
        viewCount: 890,
        coverImage: '/placeholder.png',
    },
    // Generate more news
    ...Array.from({ length: 13 }, (_, i) => ({
        id: `${i + 3}`,
        title: `News Article Title ${i + 3}`,
        slug: `news-article-${i + 3}`,
        category: i % 2 === 0 ? 'Update' : 'Event',
        tags: ['General'],
        status: (i % 4 === 0 ? 'draft' : 'published') as Status,
        publishDate: '2023-09-01',
        author: mockUsers[i % mockUsers.length],
        viewCount: Math.floor(Math.random() * 1000),
        coverImage: '/placeholder.png',
    }))
];
