import { useEffect, useState } from 'react';
import { Terminal, Cpu, ShieldCheck, Layers } from 'lucide-react';

const MODULES = [
    {
        name: 'SyscallShield',
        stack: 'C++17 • seccomp • namespaces',
        status: 'RUNTIME GUARD ACTIVE',
        metric: 'Audit trace enabled',
    },
    {
        name: 'Merkle Verifier',
        stack: 'SHA-256 • O(log N) proofs',
        status: 'ZERO-BACKEND VERIFIED',
        metric: 'Client-side integrity',
    },
    {
        name: 'Packet-Defense',
        stack: 'Dynamic A* • HTML5 Canvas',
        status: 'ROUTING ENGINE LIVE',
        metric: '60 FPS simulation',
    },
    {
        name: 'HireSense & SAHAYAK',
        stack: 'Django • Flask • Leaflet',
        status: 'FULL-STACK READY',
        metric: 'REST & SOS workflows',
    },
];

export default function SystemStackCard() {
    const [activeIdx, setActiveIdx] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setActiveIdx((prev) => (prev + 1) % MODULES.length);
        }, 2600);
        return () => clearInterval(timer);
    }, []);

    const current = MODULES[activeIdx];

    return (
        <div className="anim-card">
            <div className="anim-glow" />
            <div className="anim-surface">
                <div className="anim-topbar">
                    <div className="anim-dots">
                        <span className="dot red" />
                        <span className="dot yellow" />
                        <span className="dot green" />
                    </div>
                    <span className="anim-label">
                        <Terminal size={13} /> sajan@sajan317:~
                    </span>
                </div>

                <div className="anim-core">
                    <div className="orbit-ring">
                        <div className="orbit-core">
                            <Cpu size={26} />
                        </div>
                    </div>
                    <div className="anim-status-line">
                        <ShieldCheck size={15} className="status-check" />
                        <span>{current.status}</span>
                    </div>
                </div>

                <div className="anim-module-box" key={current.name}>
                    <div className="anim-module-head">
                        <strong>{current.name}</strong>
                        <span>{current.metric}</span>
                    </div>
                    <p>{current.stack}</p>
                </div>

                <div className="anim-tabs">
                    {MODULES.map((mod, idx) => (
                        <button
                            key={mod.name}
                            type="button"
                            className={`anim-tab ${idx === activeIdx ? 'active' : ''}`}
                            onClick={() => setActiveIdx(idx)}
                            aria-label={`Select ${mod.name}`}
                        >
                            <Layers size={12} />
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}