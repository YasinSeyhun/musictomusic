import React from 'react';

export default function PlatformCard({ name, color, icon, onClick, enabled = true, disabled = false, comingSoon = false }) {
    return (
        <button
            onClick={enabled && !disabled ? onClick : undefined}
            disabled={disabled || !enabled || comingSoon}
            className={`relative overflow-hidden rounded-2xl p-8 transition-all duration-300 text-left w-full h-full ${disabled || !enabled || comingSoon
                    ? 'opacity-50 cursor-not-allowed'
                    : 'hover:scale-105 hover:shadow-2xl cursor-pointer'
                }`}
        >
            <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-90`} />
            <div className="relative z-10 text-center space-y-3">
                <div className="text-5xl">{icon}</div>
                <h3 className="text-2xl font-bold text-white">{name}</h3>
                {comingSoon && (
                    <span className="inline-block px-3 py-1 bg-white/20 rounded-full text-sm font-semibold text-white">
                        Yakında
                    </span>
                )}
                {!enabled && !comingSoon && (
                    <span className="inline-block px-3 py-1 bg-red-500/30 rounded-full text-sm font-semibold text-white">
                        API Anahtarı Gerekli
                    </span>
                )}
            </div>
        </button>
    );
}
