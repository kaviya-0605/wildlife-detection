import { useState } from 'react';
import AlertCard from '../components/AlertCard';
import { mockAlerts } from '../data/mockData';
import { Alert, AlertSeverity } from '../utils/types';
import { Filter } from 'lucide-react';

export default function Alerts() {
  const [alerts] = useState<Alert[]>(mockAlerts);
  const [filterSeverity, setFilterSeverity] = useState<AlertSeverity | 'all'>('all');
  const [filterAnimal, setFilterAnimal] = useState<string>('all');

  const uniqueAnimals = Array.from(new Set(alerts.map((a) => a.animalType)));

  const filteredAlerts = alerts.filter((alert) => {
    if (filterSeverity !== 'all' && alert.severity !== filterSeverity) return false;
    if (filterAnimal !== 'all' && alert.animalType !== filterAnimal) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-white text-2xl font-bold">Alerts & Notifications</h1>
        <p className="text-gray-400">Recent wildlife detection alerts</p>
      </div>

      <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-lg p-4">
        <div className="flex items-center gap-3 mb-4">
          <Filter className="w-5 h-5 text-gray-400" />
          <h3 className="text-white font-semibold">Filters</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-gray-400 text-sm mb-2 block">Severity</label>
            <select
              value={filterSeverity}
              onChange={(e) => setFilterSeverity(e.target.value as AlertSeverity | 'all')}
              className="w-full bg-gray-900 border border-gray-700 text-white rounded-lg px-4 py-2 focus:outline-none focus:border-green-500"
            >
              <option value="all">All Severities</option>
              <option value="safe">Safe</option>
              <option value="warning">Warning</option>
              <option value="danger">Danger</option>
            </select>
          </div>

          <div>
            <label className="text-gray-400 text-sm mb-2 block">Animal Type</label>
            <select
              value={filterAnimal}
              onChange={(e) => setFilterAnimal(e.target.value)}
              className="w-full bg-gray-900 border border-gray-700 text-white rounded-lg px-4 py-2 focus:outline-none focus:border-green-500"
            >
              <option value="all">All Animals</option>
              {uniqueAnimals.map((animal) => (
                <option key={animal} value={animal}>
                  {animal}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredAlerts.map((alert) => (
          <AlertCard key={alert.id} alert={alert} />
        ))}
      </div>

      {filteredAlerts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-400 text-lg">No alerts found matching your filters</p>
        </div>
      )}
    </div>
  );
}






