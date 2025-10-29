
import React from 'react';
import { Device, DeviceStatus, DeviceType } from '../types';

const DeviceIcon: React.FC<{ type: DeviceType }> = ({ type }) => {
  const iconMap: Record<DeviceType, React.ReactNode> = {
    [DeviceType.ROUTER]: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M12 5l7 7-7 7" /></svg>,
    [DeviceType.CAMERA]: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>,
    [DeviceType.THERMOSTAT]: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343m11.314 11.314a8 8 0 01-11.314 0m5.657-5.657a3 3 0 11-4.243 4.243 3 3 0 014.243-4.243z" /></svg>,
    [DeviceType.SMART_LOCK]: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>,
    [DeviceType.HONEYPOT]: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
  };
  return <div className="text-cyan-400">{iconMap[type]}</div>;
};

const StatusIndicator: React.FC<{ status: DeviceStatus }> = ({ status }) => {
  const statusClasses: Record<DeviceStatus, string> = {
    [DeviceStatus.ONLINE]: 'bg-green-500',
    [DeviceStatus.OFFLINE]: 'bg-gray-500',
    [DeviceStatus.UNDER_ATTACK]: 'bg-red-500 animate-pulse-fast',
  };
  const statusText: Record<DeviceStatus, string> = {
    [DeviceStatus.ONLINE]: 'Online',
    [DeviceStatus.OFFLINE]: 'Offline',
    [DeviceStatus.UNDER_ATTACK]: 'Under Attack',
  };
  return (
    <div className="flex items-center gap-2">
      <span className={`h-2.5 w-2.5 rounded-full ${statusClasses[status]}`}></span>
      <span className="text-sm font-medium">{statusText[status]}</span>
    </div>
  );
};


export const DeviceCard: React.FC<{ device: Device }> = ({ device }) => {
  const isHoneypot = device.type === DeviceType.HONEYPOT;
  const cardClasses = `
    bg-gray-800 rounded-lg p-4 shadow-lg flex flex-col justify-between 
    border border-transparent transition-all duration-300
    ${isHoneypot ? 'border-yellow-500/50' : ''}
    ${device.status === DeviceStatus.UNDER_ATTACK ? '!border-red-500 shadow-red-500/20' : ''}
  `;

  return (
    <div className={cardClasses}>
      <div>
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold text-white">{device.name}</h3>
          <DeviceIcon type={device.type} />
        </div>
        <p className="text-sm text-gray-400 font-mono">{device.ip}</p>
      </div>
      <div className="mt-4">
        <StatusIndicator status={device.status} />
      </div>
    </div>
  );
};
