export type AlertSeverity = 'safe' | 'warning' | 'danger';

export interface Detection {
  id: string;
  timestamp: Date;
  animalType: string;
  confidence: number;
  location: string;
  severity: AlertSeverity;
  imageUrl?: string;
  latitude: number;
  longitude: number;
}

export interface Alert {
  id: string;
  timestamp: Date;
  location: string;
  animalType: string;
  severity: AlertSeverity;
  message: string;
}

export interface AnalyticsData {
  date: string;
  detections: number;
}

export interface AnimalCount {
  name: string;
  count: number;
}

export interface Settings {
  alertSensitivity: 'low' | 'medium' | 'high';
  soundEnabled: boolean;
  selectedCamera: string;
  notificationsEnabled: boolean;
}
