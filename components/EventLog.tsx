
import React, { useRef, useEffect } from 'react';
import { LogEntry, LogType } from '../types';

const LogIcon: React.FC<{ type: LogType }> = ({ type }) => {
  const iconMap: Record<LogType, React.ReactNode> = {
    [LogType.INFO]: <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
    [LogType.ATTACK]: <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>,
    [LogType.SYSTEM]: <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
  };
  return iconMap[type];
};

export const EventLog: React.FC<{ entries: LogEntry[] }> = ({ entries }) => {
  const logContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = 0;
    }
  }, [entries]);
  
  const getLogColor = (type: LogType) => {
    switch (type) {
      case LogType.ATTACK: return 'text-red-400';
      case LogType.INFO: return 'text-gray-300';
      default: return 'text-gray-400';
    }
  };

  return (
    <div ref={logContainerRef} className="h-full overflow-y-auto font-mono text-xs pr-2">
      {entries.map(entry => (
        <div key={entry.id} className={`flex items-start gap-3 p-1.5 rounded ${entry.type === LogType.ATTACK ? 'bg-red-900/30' : ''}`}>
          <div className="flex-shrink-0 pt-0.5"><LogIcon type={entry.type} /></div>
          <div className="flex-grow">
            <span className="text-gray-500 mr-2">{entry.timestamp.toLocaleTimeString()}</span>
            <span className={getLogColor(entry.type)}>
              {entry.message}
              {entry.sourceIp && <span className="text-yellow-400"> from {entry.sourceIp}</span>}
              <span className="text-cyan-400"> on [{entry.targetDevice}]</span>
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};
