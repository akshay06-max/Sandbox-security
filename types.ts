
export enum DeviceType {
  ROUTER = 'router',
  CAMERA = 'camera',
  THERMOSTAT = 'thermostat',
  SMART_LOCK = 'smart_lock',
  HONEYPOT = 'honeypot',
}

export enum DeviceStatus {
  ONLINE = 'online',
  OFFLINE = 'offline',
  UNDER_ATTACK = 'under_attack',
}

export interface Device {
  id: string;
  name: string;
  type: DeviceType;
  ip: string;
  status: DeviceStatus;
}

export enum LogType {
  INFO = 'info',
  ATTACK = 'attack',
  SYSTEM = 'system',
}

export interface LogEntry {
  id: string;
  timestamp: Date;
  type: LogType;
  message: string;
  sourceIp?: string;
  targetDevice: string;
}

export interface AttackStat {
  name: string;
  count: number;
}

export interface ActiveTraffic {
  sourceId: string;
  targetId: string;
  type: 'normal' | 'attack';
}
