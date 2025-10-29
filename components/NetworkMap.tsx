
import React, { useMemo } from 'react';
import { Device, ActiveTraffic } from '../types';

interface Position {
  x: number;
  y: number;
}
interface DeviceNode extends Device {
  position: Position;
}

export const NetworkMap: React.FC<{ devices: Device[], activeTraffic: ActiveTraffic | null }> = ({ devices, activeTraffic }) => {
  
  const nodes = useMemo<DeviceNode[]>(() => {
    const width = 800;
    const height = 400;
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(width, height) / 2.5;
    
    const router = devices.find(d => d.type === 'router');
    const otherDevices = devices.filter(d => d.type !== 'router');
    const angleStep = (2 * Math.PI) / (otherDevices.length || 1);

    const deviceNodes: DeviceNode[] = [];
    if (router) {
      deviceNodes.push({ ...router, position: { x: centerX, y: centerY } });
    }

    otherDevices.forEach((device, index) => {
      const angle = angleStep * index - Math.PI / 2;
      deviceNodes.push({
        ...device,
        position: {
          x: centerX + radius * Math.cos(angle),
          y: centerY + radius * Math.sin(angle),
        },
      });
    });

    return deviceNodes;
  }, [devices]);

  const routerNode = nodes.find(n => n.type === 'router');
  const externalAttackerPosition: Position = { x: 20, y: 20 };

  const getTrafficPath = () => {
    if (!activeTraffic) return null;
    
    let sourcePos: Position | undefined;
    if (activeTraffic.sourceId === 'external') {
      sourcePos = externalAttackerPosition;
    } else {
      sourcePos = nodes.find(n => n.id === activeTraffic.sourceId)?.position;
    }
    
    const targetPos = nodes.find(n => n.id === activeTraffic.targetId)?.position;

    if (sourcePos && targetPos) {
      return `M${sourcePos.x},${sourcePos.y} L${targetPos.x},${targetPos.y}`;
    }
    return null;
  };

  const trafficPath = getTrafficPath();
  const isAttack = activeTraffic?.type === 'attack';

  return (
    <div className="w-full h-[400px] flex items-center justify-center">
      <svg viewBox="0 0 800 400" className="w-full h-full">
        <defs>
          <radialGradient id="glow" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
            <stop offset="0%" style={{ stopColor: 'rgba(6, 182, 212, 0.4)', stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: 'rgba(6, 182, 212, 0)', stopOpacity: 0 }} />
          </radialGradient>
        </defs>

        {/* Connections */}
        {routerNode && nodes.filter(n => n.type !== 'router').map(node => (
          <line
            key={`line-${node.id}`}
            x1={routerNode.position.x}
            y1={routerNode.position.y}
            x2={node.position.x}
            y2={node.position.y}
            stroke="#4b5563"
            strokeWidth="1"
          />
        ))}

        {/* Active Traffic */}
        {trafficPath && (
           <path
            d={trafficPath}
            stroke={isAttack ? '#ef4444' : '#06b6d4'}
            strokeWidth="2"
            fill="none"
            strokeDasharray="5 5"
          >
             <animate
               attributeName="stroke-dashoffset"
               from="10"
               to="0"
               dur="0.5s"
               repeatCount="indefinite"
             />
           </path>
        )}

        {/* External Attacker Node */}
        <g transform={`translate(${externalAttackerPosition.x}, ${externalAttackerPosition.y})`}>
          <circle cx="0" cy="0" r="15" fill="#ef4444" className={isAttack ? 'animate-pulse' : ''} />
          <text x="0" y="5" textAnchor="middle" fill="white" fontSize="12">!</text>
          <text x="0" y="30" textAnchor="middle" fill="#f87171" fontSize="12">External</text>
        </g>
        
        {/* Device Nodes */}
        {nodes.map(node => (
          <g key={node.id} transform={`translate(${node.position.x}, ${node.position.y})`}>
            {node.status === 'under_attack' && <circle cx="0" cy="0" r="35" fill="rgba(239, 68, 68, 0.5)" className="animate-pulse" />}
            <circle cx="0" cy="0" r="25" fill="#1f2937" stroke="#06b6d4" strokeWidth="2" />
            <circle cx="0" cy="0" r="28" fill="url(#glow)" />
            <text x="0" y="5" textAnchor="middle" fill="#e5e7eb" fontSize="10">{node.type.toUpperCase()}</text>
            <text x="0" y="40" textAnchor="middle" fill="#d1d5db" fontSize="12">{node.name}</text>
          </g>
        ))}
      </svg>
    </div>
  );
};
