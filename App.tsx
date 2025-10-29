
import React from 'react';
import { Header } from './components/Header';
import { DeviceCard } from './components/DeviceCard';
import { EventLog } from './components/EventLog';
import { AttackChart } from './components/AttackChart';
import { NetworkMap } from './components/NetworkMap';
import { useNetworkSimulation } from './hooks/useNetworkSimulation';

const App: React.FC = () => {
  const { devices, logEntries, attackStats, activeTraffic } = useNetworkSimulation();

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans">
      <Header />
      <main className="p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Devices and Network Map */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <section>
            <h2 className="text-xl font-bold mb-4 text-cyan-400">Network Devices</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              {devices.map(device => (
                <DeviceCard key={device.id} device={device} />
              ))}
            </div>
          </section>
          <section className="bg-gray-800 p-4 rounded-lg shadow-lg flex-grow">
             <h2 className="text-xl font-bold mb-4 text-cyan-400">Live Network Map</h2>
            <NetworkMap devices={devices} activeTraffic={activeTraffic} />
          </section>
        </div>

        {/* Right Column: Event Log and Attack Stats */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <section className="bg-gray-800 p-4 rounded-lg shadow-lg">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">Attack Statistics</h2>
            <AttackChart data={attackStats} />
          </section>
          <section className="bg-gray-800 p-4 rounded-lg shadow-lg flex-grow min-h-[400px]">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">Real-time Event Log</h2>
            <EventLog entries={logEntries} />
          </section>
        </div>
      </main>
    </div>
  );
};

export default App;
