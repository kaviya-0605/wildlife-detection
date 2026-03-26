import { useState } from 'react';
import { Settings as SettingsType } from '../utils/types';
import { Save } from 'lucide-react';

export default function Settings() {
  const [settings, setSettings] = useState<SettingsType>({
    alertSensitivity: 'medium',
    soundEnabled: true,
    selectedCamera: 'camera-1',
    notificationsEnabled: true,
  });

  const handleSave = () => {
    alert('Settings saved successfully!');
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-white text-2xl font-bold">Settings</h1>
        <p className="text-gray-400">Configure your system preferences</p>
      </div>

      <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-lg p-6">
        <h3 className="text-white font-bold text-lg mb-6">Alert Settings</h3>

        <div className="space-y-6">
          <div>
            <label className="text-gray-300 font-semibold mb-2 block">
              Alert Sensitivity
            </label>
            <p className="text-gray-400 text-sm mb-3">
              Control how sensitive the detection system is to animal presence
            </p>
            <div className="grid grid-cols-3 gap-3">
              {(['low', 'medium', 'high'] as const).map((level) => (
                <button
                  key={level}
                  onClick={() =>
                    setSettings({ ...settings, alertSensitivity: level })
                  }
                  className={`px-4 py-3 rounded-lg border transition-all ${
                    settings.alertSensitivity === level
                      ? 'bg-green-500/20 border-green-500/30 text-green-400'
                      : 'bg-gray-900 border-gray-700 text-gray-400 hover:border-gray-600'
                  }`}
                >
                  <span className="font-semibold capitalize">{level}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between py-3 border-t border-gray-700">
            <div>
              <p className="text-gray-300 font-semibold">Sound Alerts</p>
              <p className="text-gray-400 text-sm">
                Play audio alerts when animals are detected
              </p>
            </div>
            <button
              onClick={() =>
                setSettings({ ...settings, soundEnabled: !settings.soundEnabled })
              }
              className={`relative w-12 h-6 rounded-full transition-colors ${
                settings.soundEnabled ? 'bg-green-500' : 'bg-gray-700'
              }`}
            >
              <div
                className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                  settings.soundEnabled ? 'translate-x-6' : ''
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between py-3 border-t border-gray-700">
            <div>
              <p className="text-gray-300 font-semibold">Push Notifications</p>
              <p className="text-gray-400 text-sm">
                Receive notifications for critical alerts
              </p>
            </div>
            <button
              onClick={() =>
                setSettings({
                  ...settings,
                  notificationsEnabled: !settings.notificationsEnabled,
                })
              }
              className={`relative w-12 h-6 rounded-full transition-colors ${
                settings.notificationsEnabled ? 'bg-green-500' : 'bg-gray-700'
              }`}
            >
              <div
                className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                  settings.notificationsEnabled ? 'translate-x-6' : ''
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-lg p-6">
        <h3 className="text-white font-bold text-lg mb-6">Camera Settings</h3>

        <div>
          <label className="text-gray-300 font-semibold mb-2 block">
            Primary Camera
          </label>
          <p className="text-gray-400 text-sm mb-3">
            Select the default camera for the dashboard view
          </p>
          <select
            value={settings.selectedCamera}
            onChange={(e) =>
              setSettings({ ...settings, selectedCamera: e.target.value })
            }
            className="w-full bg-gray-900 border border-gray-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-green-500"
          >
            <option value="camera-1">Camera 1 - Highway 101 North</option>
            <option value="camera-2">Camera 2 - Highway 95 South</option>
            <option value="camera-3">Camera 3 - Highway 50 East</option>
            <option value="camera-4">Camera 4 - Highway 20 West</option>
          </select>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          onClick={handleSave}
          className="flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-green-600 hover:to-emerald-700 transition-all"
        >
          <Save className="w-5 h-5" />
          Save Settings
        </button>
      </div>
    </div>
  );
}
