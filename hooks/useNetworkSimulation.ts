
import { useState, useEffect, useCallback } from 'react';
import { Device, LogEntry, AttackStat, ActiveTraffic, LogType, DeviceStatus } from '../types';
import { INITIAL_DEVICES, ATTACK_TYPES, FAKE_ATTACKER_IPS, NORMAL_MESSAGES } from '../constants';

const MAX_LOGS = 100;

export const useNetworkSimulation = () => {
  const [devices, setDevices] = useState<Device[]>(INITIAL_DEVICES);
  const [logEntries, setLogEntries] = useState<LogEntry[]>([]);
  const [attackStats, setAttackStats] = useState<AttackStat[]>(
    ATTACK_TYPES.map(name => ({ name, count: 0 }))
  );
  const [activeTraffic, setActiveTraffic] = useState<ActiveTraffic | null>(null);

  const addLogEntry = useCallback((entry: Omit<LogEntry, 'id' | 'timestamp'>) => {
    setLogEntries(prev => {
      const newEntry = {
        ...entry,
        id: new Date().toISOString() + Math.random(),
        timestamp: new Date()
      };
      return [newEntry, ...prev].slice(0, MAX_LOGS);
    });
  }, []);

  const triggerAttack = useCallback(() => {
    const honeypot = devices.find(d => d.type === 'honeypot');
    if (!honeypot) return;

    const attackType = ATTACK_TYPES[Math.floor(Math.random() * ATTACK_TYPES.length)];
    const attackerIp = FAKE_ATTACKER_IPS[Math.floor(Math.random() * FAKE_ATTACKER_IPS.length)];

    addLogEntry({
      type: LogType.ATTACK,
      message: `Attack detected: ${attackType}`,
      sourceIp: attackerIp,
      targetDevice: honeypot.name,
    });

    setDevices(prev => prev.map(d => d.id === honeypot.id ? { ...d, status: DeviceStatus.UNDER_ATTACK } : d));
    setActiveTraffic({ sourceId: 'external', targetId: honeypot.id, type: 'attack' });
    
    setAttackStats(prev => prev.map(stat => stat.name === attackType ? { ...stat, count: stat.count + 1 } : stat));

    setTimeout(() => {
      setDevices(prev => prev.map(d => d.id === honeypot.id ? { ...d, status: DeviceStatus.ONLINE } : d));
      setActiveTraffic(null);
    }, 2000);

  }, [addLogEntry, devices]);

  const triggerNormalTraffic = useCallback(() => {
    const normalDevices = devices.filter(d => d.type !== 'honeypot' && d.type !== 'router');
    if (normalDevices.length === 0) return;

    const device = normalDevices[Math.floor(Math.random() * normalDevices.length)];
    const possibleMessages = NORMAL_MESSAGES.filter(m => m.deviceType === device.type);
    const message = possibleMessages.length > 0
        ? possibleMessages[Math.floor(Math.random() * possibleMessages.length)].message
        : 'Device status OK';

    addLogEntry({
      type: LogType.INFO,
      message,
      targetDevice: device.name,
    });

    setActiveTraffic({ sourceId: 'router', targetId: device.id, type: 'normal' });
    setTimeout(() => setActiveTraffic(null), 500);

  }, [addLogEntry, devices]);

  useEffect(() => {
    const simulationInterval = setInterval(() => {
      // 20% chance of an attack, 80% chance of normal traffic
      if (Math.random() < 0.20) {
        triggerAttack();
      } else {
        triggerNormalTraffic();
      }
    }, 2500); // Generate a new event every 2.5 seconds

    return () => clearInterval(simulationInterval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [triggerAttack, triggerNormalTraffic]);

  return { devices, logEntries, attackStats, activeTraffic };
};
