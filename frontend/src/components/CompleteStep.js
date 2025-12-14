import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function CompleteStep({ destination, selectedPlaylists, transferStats, createdPlaylists, failedTracks, reset }) {
    return (
        <div className="space-y-6 text-center">
            <div className="flex justify-center">
                <CheckCircle2 className="w-24 h-24 text-green-400" />
            </div>
            <h2 className="text-4xl font-bold text-white">
                Transfer Tamamlandı! 🎉
            </h2>
            <p className="text-purple-200 text-lg">
                {selectedPlaylists.length} playlist başarıyla {
                    destination === 'youtube' ? 'YouTube Music' :
                        destination === 'apple' ? 'Apple Music' :
                            destination === 'soundcloud' ? 'SoundCloud' : 'Deezer'
                }'e taşındı.
            </p>

            <div className="bg-white/5 rounded-xl p-6 space-y-3">
                <div className="flex items-center justify-between">
                    <span className="text-purple-200">Başarılı:</span>
                    <span className="text-green-400 font-semibold">{transferStats.successful} şarkı</span>
                </div>
                <div className="flex items-center justify-between">
                    <span className="text-purple-200">Başarısız:</span>
                    <span className="text-red-400 font-semibold">{transferStats.failed} şarkı</span>
                </div>
                <div className="flex items-center justify-between border-t border-white/10 pt-3">
                    <span className="text-purple-200">Başarı Oranı:</span>
                    <span className="text-white font-semibold">
                        {transferStats.successful + transferStats.failed > 0
                            ? `%${Math.round((transferStats.successful / (transferStats.successful + transferStats.failed)) * 100)}`
                            : 'N/A'}
                    </span>
                </div>
            </div>

            {createdPlaylists.length > 0 && (
                <div className="bg-white/5 rounded-xl p-6 space-y-3">
                    <h3 className="text-white font-semibold text-lg mb-3">Oluşturulan Playlist'ler:</h3>
                    {createdPlaylists.map((playlist, index) => (
                        <div key={index} className="flex items-center justify-between bg-white/5 rounded-lg p-3">
                            <span className="text-purple-200">{playlist.name}</span>
                            <a
                                href={playlist.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-semibold transition-all text-sm flex items-center space-x-2"
                            >
                                <span>Aç</span>
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                </svg>
                            </a>
                        </div>
                    ))}
                </div>
            )}

            {failedTracks.length > 0 && (
                <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-6 space-y-3 max-h-96 overflow-y-auto">
                    <h3 className="text-red-300 font-semibold text-lg mb-3 flex items-center space-x-2">
                        <span>❌ Aktarılamayan Şarkılar ({failedTracks.length})</span>
                    </h3>
                    <div className="space-y-2">
                        {failedTracks.map((track, index) => (
                            <div key={index} className="bg-white/5 rounded-lg p-3 text-left">
                                <div className="flex items-start justify-between">
                                    <div className="flex-1">
                                        <p className="text-white font-medium">{track.name}</p>
                                        <p className="text-purple-300 text-sm mt-1">{track.artists}</p>
                                        <p className="text-red-300 text-xs mt-1">📁 {track.playlist}</p>
                                    </div>
                                    <span className="text-red-400 text-xs ml-3 whitespace-nowrap">{track.reason}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <button
                onClick={reset}
                className="mt-6 px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white rounded-xl font-semibold transition-all"
            >
                Yeni Transfer Yap
            </button>
        </div>
    );
}
