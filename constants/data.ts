import { Feather } from '@expo/vector-icons';
import AllGood from '@/assets/images/AllGood';

export const batches = [
  {
    id: 'batch_001',
    name: 'Aagni Batch',
    price: 'Rs. 24,999/-',
    start: 'Starts 15 Nov',
    teacher: 'Mr. Harsh Kumar',
    image: 'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=400&h=200&fit=crop',
    isLive: true,
    rating: 4.5,
    classCount: 32,
    hours: 2,
    about: "Graphic Design now a popular profession graphic design by off your carrer about tantas regiones barbarorum pedibus obiit. Graphic Design n a popular profession l Cur tantas regiones barbarorum pedibus obiit, maria transmi Et ne nimium beatus est; Addidisti ad extremum etiam Graphic Design n a popular profession l Cur tantas regiones barbarorum pedibus obiit, maria transmi Et ne nimium beatus est; Addidisti ad extremum etiam Read More",
  },
  {
    id: 'batch_002',
    name: 'Gabar batch',
    price: 'Rs. 34,999/-',
    start: 'Starts 20 Dec',
    teacher: 'Dr. Priya Sharma',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=200&fit=crop',
    isLive: false,
    rating: 4.7,
    classCount: 45,
    hours: 3,
    about: "Learn Python, Pandas, NumPy, and Scikit-learn to build real-world ML models. Includes Kaggle competition training.",
  },
  {
    id: 'batch_003',
    name: 'Mobile App Development (Flutter)',
    price: 'Rs. 21,500/-',
    start: 'Ongoing',
    teacher: 'Ms. Ananya Reddy',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=200&fit=crop',
    isLive: true,
    rating: 4.3,
    classCount: 28,
    hours: 1.5,
    about: "Build cross-platform apps with Flutter & Dart. Covers UI design, Firebase integration, and state management.",
  },
  {
    id: 'batch_004',
    name: 'Cybersecurity Fundamentals',
    price: 'Rs. 29,999/-',
    start: 'Starts 5 Jan',
    teacher: 'Mr. Rajat Verma',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&h=200&fit=crop',
    isLive: false,
    rating: 4.6,
    classCount: 18,
    hours: 2.5,
    about: "Learn ethical hacking, network security, and cryptography. Hands-on labs with Kali Linux.",
  },
  {
    id: 'batch_005',
    name: 'UI/UX Design Masterclass',
    price: 'Rs. 19,999/-',
    start: 'Enrollment Open',
    teacher: 'Ms. Divya Nair',
    image: 'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=400&h=200&fit=crop',
    isLive: true,
    rating: 4.4,
    classCount: 24,
    hours: 2,
    about: "Master Figma, Adobe XD, and user research techniques. Build a professional design portfolio.", 
  },
  {
    id: 'batch_006',
    name: 'Cloud Computing (AWS & Azure)',
    price: 'Rs. 31,000/-',
    start: 'Starts 10 Feb',
    teacher: 'Mr. Alok Mehta',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=200&fit=crop',
    isLive: false,
    rating: 4.8,
    classCount: 30,
    hours: 3,
    about: "Learn cloud architecture, deployment, and management on AWS and Azure. Includes certification guidance.",
  },
  {
    id: 'batch_007',
    name: 'Python for Beginners',
    price: 'Rs. 14,999/-',
    start: 'Live Now',
    teacher: 'Mr. Vikram Joshi',
    image: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=400&h=200&fit=crop',
    isLive: true,
    rating: 4.2,
    classCount: 20,
    hours: 1.5,
    about: "Start coding with Python. Covers basics, data structures, and simple projects. No prior experience needed.",
  },
  {
    id: 'batch_008',
    name: 'Digital Marketing Crash Course',
    price: 'Rs. 16,500/-',
    start: 'Starts 25 Nov',
    teacher: 'Ms. Sneha Kapoor',
    image: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=400&h=200&fit=crop',
    isLive: false,
    rating: 4.0,
    classCount: 15,
    hours: 2,
    about: "Learn SEO, social media marketing, and Google Ads. Practical assignments with real-world case studies.",  
  },
  {
    id: 'batch_009',
    name: 'Blockchain & Web3 Development',
    price: 'Rs. 36,999/-',
    start: 'Batch Full',
    teacher: 'Mr. Arjun Malhotra',
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop',
    isLive: false,
    rating: 4.9,
    classCount: 35,
    hours: 3.5,
    about: "Master Solidity, Ethereum, and smart contracts. Build decentralized apps (DApps) on blockchain.",  
  },
  {
    id: 'batch_010',
    name: 'Advanced Data Structures & Algorithms',
    price: 'Rs. 22,999/-',
    start: 'Starts 12 Dec',
    teacher: 'Dr. Amit Patel',
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop',
    isLive: true,
    rating: 4.7,
    classCount: 40,
    hours: 2,
    about: "Crack coding interviews with in-depth DSA training. Covers LeetCode problems and system design.", 
  }
];

export const recommendations = [
  {
    date: 'Fri 16',
    title: 'JEE Advance 2024 Mega Pack',
    price: '5349',
    totalTests: 427,
    features: [
      { label: '100 Marks 150 Questions', color: '#2563EB', underline: true },
      { label: '168 Topic Specific' },
      { label: '52 Weekly Revision' },
    ],
    moreTests: '+188 More Tests',
  },
  {
    date: 'Mon 20',
    title: 'NEET 2024 Complete Pack',
    price: '4599',
    totalTests: 350,
    features: [
      { label: '90 Marks 120 Questions', color: '#2563EB', underline: true },
      { label: '120 Topic Specific' },
      { label: '40 Weekly Revision' },
    ],
    moreTests: '+100 More Tests',
  },
  {
    date: 'Wed 22',
    title: 'Olympiad Master Series',
    price: '2999',
    totalTests: 200,
    features: [
      { label: '50 Marks 80 Questions', color: '#2563EB', underline: true },
      { label: '60 Topic Specific' },
      { label: '20 Weekly Revision' },
    ],
    moreTests: '+70 More Tests',
  },
];

export const videos = [
  {
    name: 'Algebra Basics',
    teacher: 'Ms. Priya Sharma',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=400&h=200&fit=crop',
  },
  {
    name: 'Geometry Crash Course',
    teacher: 'Mr. Rahul Verma',
    image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?w=400&h=200&fit=crop',
  },
  {
    name: 'Calculus Explained',
    teacher: 'Dr. Neha Singh',
    image: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?w=400&h=200&fit=crop',
  },
];

export const reviews = [
  {
    name: 'JILLIAN E.',
    comment: '“I’ve never felt more refreshed throughout the day. Fizzla BoostFizz™ is so convenient and easy to enjoy.”',
    rating: 5,
  },
  {
    name: 'JILLIAN E.',
    comment: '“I’ve never felt more refreshed throughout the day. Fizzla BoostFizz™ is so convenient and easy to enjoy.”',
    rating: 5,
  },
  {
    name: 'JILLIAN E.',
    comment: '“I’ve never felt more refreshed throughout the day. Fizzla BoostFizz™ is so convenient and easy to enjoy.”',
    rating: 5,
  },
];

export const scheduleData = [
  {
    title: 'Physics For Advance',
    subtitle: 'Make a Planner and complete courses',
    backgroundColor: 'white',
    border: true,
  },
  {
    title: 'Maths For Advance',
    subtitle: 'Learning without the hustle',
    backgroundColor: '#ecfff5',
    border: false,
  },
  {
    title: 'Chemistry For Advance',
    subtitle: 'Talk to specialist',
    backgroundColor: '#fff6ed',
    border: false,
  },
  {
    title: 'Biology For NEET!!',
    subtitle: 'Study Offline!!',
    backgroundColor: '#fff1f0',
    border: false,
  },
]

export const slides = [
  {
    greeting: 'Morning',
    name: 'Jerome Bell',
    subtitle: 'Welcome to your account',
    Svg: AllGood,
    emoji: '🌤️',
  },
  {
    greeting: 'Evening',
    name: 'Maria roy',
    subtitle: 'Welcome to your account',
    Svg: AllGood,
    emoji: '🌤️',
  },
  {
    greeting: 'Night',
    name: 'Ghery kiya',
    subtitle: 'Welcome to your account',
    Svg: AllGood,
    emoji: '🌤️',
  },
  {
    greeting: 'Afternoon',
    name: 'Isaac gey',
    subtitle: 'Welcome to your account',
    Svg: AllGood,
    emoji: '🌤️',
  },
];

export const faqs = [
  {
    question: 'Where can I watch?',
    answer:
      'Nibh quisque suscipit fermentum netus nulla cras porttitor euismod nulla. Orci, dictumst nec aliquet id ullamcorper venenatis. Fermentum sulla craspor ttitore  ismod nulla.',
  },
  {
    question: 'Where can I watch?',
    answer:
      'Nibh quisque suscipit fermentum netus nulla cras porttitor euismod nulla. Orci, dictumst nec aliquet id ullamcorper venenatis. Fermentum sulla craspor ttitore  ismod nulla.',
  },
  {
    question: 'Where can I watch?',
    answer:
      'Nibh quisque suscipit fermentum netus nulla cras porttitor euismod nulla. Orci, dictumst nec aliquet id ullamcorper venenatis. Fermentum sulla craspor ttitore  ismod nulla.',
  },
  {
    question: 'Where can I watch?',
    answer:
      'Nibh quisque suscipit fermentum netus nulla cras porttitor euismod nulla. Orci, dictumst nec aliquet id ullamcorper venenatis. Fermentum sulla craspor ttitore  ismod nulla.',
  },
];

export const features = [
  { icon: Feather, label: '25 Lessons' },
  { icon: Feather, label: 'Access Mobile, Desktop & TV' },
  { icon: Feather, label: 'Beginner Level' },
  { icon: Feather, label: 'Audio Book' },
  { icon: Feather, label: 'Lifetime Access' },
  { icon: Feather, label: '100 Quizzes' },
  { icon: Feather, label: 'Certificate of Completion' },
];

export const subjects = [
  {
    name: 'Physics',
    chapters: [
      { name: 'Electromagnet', type: 'All Video | Exercise' },
      { name: 'Laws of motion', type: '25 Notes' },
      { name: 'Motion In straight Line', type: '3 Chapters' },
    ],
  },
  {
    name: 'Maths',
    chapters: [
      { name: 'Algebra', type: '10 Videos' },
      { name: 'Trigonometry', type: '8 Notes' },
      { name: 'Calculus', type: '5 Chapters' },
    ],
  },
  {
    name: 'Physical Chemistry',
    chapters: [
      { name: 'Atomic Structure', type: '6 Videos' },
      { name: 'Chemical Bonding', type: '4 Notes' },
      { name: 'States of Matter', type: '2 Chapters' },
    ],
  },
  {
    name: 'Organic Chemistry',
    chapters: [
      { name: 'Hydrocarbons', type: '7 Videos' },
      { name: 'Alcohols', type: '3 Notes' },
      { name: 'Amines', type: '2 Chapters' },
    ],
  },
  {
    name: 'Inorganic Chemistry',
    chapters: [
      { name: 'Periodic Table', type: '5 Videos' },
      { name: 'Metals', type: '6 Notes' },
      { name: 'Non-metals', type: '4 Chapters' },
    ],
  },
];

export const lecturevideos = [
  {
    id: '1',
    title: 'Introduction to Organic Chemistry',
    duration: '45:30',
    views: '1.2K',
    thumbnail: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400&h=200&fit=crop',
    videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4'
  },
  {
    id: '2',
    title: 'Chemical Bonding Fundamentals',
    duration: '38:15',
    views: '856',
    thumbnail: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=200&fit=crop',
    videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4'
  },
  {
    id: '3',
    title: 'Reaction Mechanisms',
    duration: '52:45',
    views: '2.1K',
    thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=200&fit=crop',
    videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4'
  },
  {
    id: '4',
    title: 'Practice Problems - Part 1',
    duration: '28:20',
    views: '634',
    thumbnail: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=200&fit=crop',
    videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4'
  }
];

export const testSeriesData = [
  {
    date: "Fri 16",
    title: "JEE Advance 2024 Mega Pack",
    oldPrice: "Rs.5349",
    newPrice: "3900",
    features: [
      { label: "427 Total Tests", bold: true },
      { label: "100 Marks 150 Questions", color: "#60A5FA", underline: true },
      { label: "168 Topic Specific", color: "#60A5FA" },
      { label: "52 Weekly Revision", color: "#60A5FA" },
    ],
    moreTests: "+188 More Tests",
  },
  {
    date: "Sat 17",
    title: "JEE Main 2024 Practice Pack",
    oldPrice: "Rs.2999",
    newPrice: "1999",
    features: [
      { label: "300 Total Tests", bold: true },
      { label: "90 Marks 90 Questions", color: "#60A5FA", underline: true },
      { label: "120 Topic Specific", color: "#60A5FA" },
      { label: "40 Weekly Revision", color: "#60A5FA" },
    ],
    moreTests: "+50 More Tests",
  },
  {
    date: "Sun 18",
    title: "NEET 2024 Full Syllabus Pack",
    oldPrice: "Rs.3999",
    newPrice: "2500",
    features: [
      { label: "350 Total Tests", bold: true },
      { label: "180 Marks 180 Questions", color: "#60A5FA", underline: true },
      { label: "140 Topic Specific", color: "#60A5FA" },
      { label: "60 Weekly Revision", color: "#60A5FA" },
    ],
    moreTests: "+60 More Tests",
  },
];

export const performanceCards = [
  {
    icon: 'flame',
    value: 8,
    label: 'Daily streak',
    color: '#EF4444',
  },
  {
    icon: 'time',
    value: '6 hours',
    label: 'Time spent',
    color: '#10B981',
  },
  {
    icon: 'star',
    value: 19,
    label: 'Completed',
    color: '#F59E0B',
  },
  {
    icon: 'trophy',
    value: 37,
    label: 'Competition',
    color: '#3B82F6',
  },
];

export const allCourses = [
  'Mathematics',
  'Indonesian',
  'Natural Sciences',
  'English',
  'Chemistry',
  'Social Sciences',
];