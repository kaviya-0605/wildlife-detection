import { Detection, Alert, AnalyticsData, AnimalCount } from '../utils/types';

export const mockDetections: Detection[] = [
  {
    id: '1',
    timestamp: new Date(Date.now() - 5 * 60000),
    animalType: 'Deer',
    confidence: 94.5,
    location: 'Highway 101, Mile 45',
    severity: 'warning',
    latitude: 37.7749,
    longitude: -122.4194,
  },
  {
    id: '2',
    timestamp: new Date(Date.now() - 15 * 60000),
    animalType: 'Elephant',
    confidence: 98.2,
    location: 'Highway 95, Mile 12',
    severity: 'danger',
    latitude: 37.7849,
    longitude: -122.4094,
  },
  {
    id: '3',
    timestamp: new Date(Date.now() - 30 * 60000),
    animalType: 'Fox',
    confidence: 87.3,
    location: 'Highway 50, Mile 78',
    severity: 'safe',
    latitude: 37.7649,
    longitude: -122.4294,
  },
  {
    id: '4',
    timestamp: new Date(Date.now() - 45 * 60000),
    animalType: 'Bear',
    confidence: 96.8,
    location: 'Highway 101, Mile 52',
    severity: 'danger',
    latitude: 37.7549,
    longitude: -122.4394,
  },
  {
    id: '5',
    timestamp: new Date(Date.now() - 60 * 60000),
    animalType: 'Rabbit',
    confidence: 82.1,
    location: 'Highway 20, Mile 33',
    severity: 'safe',
    latitude: 37.7449,
    longitude: -122.4494,
  },
];

export const mockAlerts: Alert[] = [
  {
    id: '1',
    timestamp: new Date(Date.now() - 5 * 60000),
    location: 'Highway 101, Mile 45',
    animalType: 'Deer',
    severity: 'warning',
    message: 'Deer detected near roadway. Reduce speed.',
  },
  {
    id: '2',
    timestamp: new Date(Date.now() - 15 * 60000),
    location: 'Highway 95, Mile 12',
    animalType: 'Elephant',
    severity: 'danger',
    message: 'URGENT: Large animal on highway! Stop immediately.',
  },
  {
    id: '3',
    timestamp: new Date(Date.now() - 30 * 60000),
    location: 'Highway 50, Mile 78',
    animalType: 'Fox',
    severity: 'safe',
    message: 'Small animal detected. Continue with caution.',
  },
  {
    id: '4',
    timestamp: new Date(Date.now() - 45 * 60000),
    location: 'Highway 101, Mile 52',
    animalType: 'Bear',
    severity: 'danger',
    message: 'URGENT: Bear on roadway! Extreme caution required.',
  },
  {
    id: '5',
    timestamp: new Date(Date.now() - 2 * 3600000),
    location: 'Highway 20, Mile 33',
    animalType: 'Rabbit',
    severity: 'safe',
    message: 'Small animal detected near edge. Safe to proceed.',
  },
];

export const mockAnalyticsData: AnalyticsData[] = [
  { date: '2026-03-15', detections: 12 },
  { date: '2026-03-16', detections: 19 },
  { date: '2026-03-17', detections: 8 },
  { date: '2026-03-18', detections: 24 },
  { date: '2026-03-19', detections: 15 },
  { date: '2026-03-20', detections: 31 },
  { date: '2026-03-21', detections: 18 },
];

export const mockAnimalCounts: AnimalCount[] = [
  { name: 'Deer', count: 45 },
  { name: 'Bear', count: 12 },
  { name: 'Fox', count: 28 },
  { name: 'Elephant', count: 8 },
  { name: 'Rabbit', count: 34 },
  { name: 'Coyote', count: 15 },
];

export const getCurrentDetection = (): Detection | null => {
  const random = Math.random();
  if (random < 0.3) return null;

  const animals = ['Deer', 'Bear', 'Fox', 'Elephant', 'Rabbit', 'Coyote'];
  const locations = [
    'Highway 101, Mile 45',
    'Highway 95, Mile 12',
    'Highway 50, Mile 78',
    'Highway 20, Mile 33',
  ];

  const severity: ('safe' | 'warning' | 'danger')[] = ['safe', 'warning', 'danger'];
  const randomSeverity = severity[Math.floor(Math.random() * severity.length)];

  return {
    id: Date.now().toString(),
    timestamp: new Date(),
    animalType: animals[Math.floor(Math.random() * animals.length)],
    confidence: Math.random() * 20 + 80,
    location: locations[Math.floor(Math.random() * locations.length)],
    severity: randomSeverity,
    latitude: 37.7749 + (Math.random() - 0.5) * 0.1,
    longitude: -122.4194 + (Math.random() - 0.5) * 0.1,
  };
};
