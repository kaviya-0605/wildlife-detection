import { Alert } from '../utils/types';
import StatusIndicator from './StatusIndicator';
import { MapPin, Clock } from 'lucide-react';

interface AlertCardProps {
  alert: Alert;
}

export default function AlertCard({ alert }: AlertCardProps) {
  return (
    <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-lg p-4 hover:border-gray-600 transition-all hover:shadow-lg hover:shadow-gray-900/50">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{getAnimalEmoji(alert.animalType)}</span>
          <div>
            <h3 className="text-white font-semibold">{alert.animalType}</h3>
            <p className="text-gray-400 text-xs flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {formatTime(alert.timestamp)}
            </p>
          </div>
        </div>
        <StatusIndicator severity={alert.severity} size="sm" />
      </div>

      <p className="text-gray-300 text-sm mb-3">{alert.message}</p>

      <div className="flex items-center gap-2 text-gray-400 text-xs">
        <MapPin className="w-3 h-3" />
        <span>{alert.location}</span>
      </div>
    </div>
  );
}

function getAnimalEmoji(animal: string): string {
  const emojis: Record<string, string> = {
    Deer: '🦌',
    Bear: '🐻',
    Fox: '🦊',
    Elephant: '🐘',
    Rabbit: '🐰',
    Coyote: '🐺',
  };
  return emojis[animal] || '🐾';
}

function formatTime(date: Date): string {
  const now = new Date();
  const diff = Math.floor((now.getTime() - date.getTime()) / 60000);

  if (diff < 1) return 'Just now';
  if (diff < 60) return `${diff} min ago`;
  if (diff < 1440) return `${Math.floor(diff / 60)} hr ago`;
  return date.toLocaleDateString();
}
