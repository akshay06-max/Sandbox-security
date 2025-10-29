
import { Device, DeviceStatus, DeviceType } from './types';

export const INITIAL_DEVICES: Device[] = [
  { id: 'router', name: 'Main Router', type: DeviceType.ROUTER, ip: '192.168.1.1', status: DeviceStatus.ONLINE },
  { id: 'cam-01', name: 'Living Room Cam', type: DeviceType.CAMERA, ip: '192.168.1.101', status: DeviceStatus.ONLINE },
  { id: 'thermo-01', name: 'Hall Thermostat', type: DeviceType.THERMOSTAT, ip: '192.168.1.102', status: DeviceStatus.ONLINE },
  { id: 'lock-01', name: 'Front Door Lock', type: DeviceType.SMART_LOCK, ip: '192.168.1.103', status: DeviceStatus.ONLINE },
  { id: 'honeypot-01', name: 'Vulnerable IoT Device', type: DeviceType.HONEYPOT, ip: '192.168.1.254', status: DeviceStatus.ONLINE },
];

export const ATTACK_TYPES = [
  'SSH Brute Force',
  'DDoS Amplification',
  'Mirai Botnet Scan',
  'Telnet Credential Stuffing',
  'HTTP Flood'
];

export const NORMAL_MESSAGES = [
  { deviceType: DeviceType.CAMERA, message: 'Motion detected' },
  { deviceType: DeviceType.THERMOSTAT, message: 'Temperature updated to 21°C' },
  { deviceType: DeviceType.SMART_LOCK, message: 'Door unlocked via app' },
  { deviceType: DeviceType.SMART_LOCK, message: 'Door locked automatically' },
  { deviceType: DeviceType.CAMERA, message: 'Stream started' },
];

// IPs from various regions to simulate diverse attacks
export const FAKE_ATTACKER_IPS = [
  '104.244.42.1',   // US
  '212.102.48.20',  // Russia
  '116.202.13.100', // Germany
  '45.14.225.10',   // China
  '197.210.16.5',   // Nigeria
  '200.58.100.2',   // Argentina
];
