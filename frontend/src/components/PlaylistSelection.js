import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export default function PlaylistSelection({ playlists, selectedPlaylists, togglePlaylist, selectAll, skipCount, setSkipCount, onContinue }) {
    return (
        <div className="space-y-6">
            <h2 className="text-3xl font-bold text-white text-center mb-4">
                Hangi playlistleri taşıyorsun?
            </h2>
            <p className="text-purple-200 text-center mb-6">
                {playlists.length} playlist bulundu
            </p>

            <button
                onClick={selectAll}
                className="w-full mb-4 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
            >
                {selectedPlaylists.length === playlists.length ? 'Tümünü Kaldır' : 'Tümünü Seç'}
            </button>

            <div className="space-y-3 max-h-96 overflow-y-auto">
                {playlists.map(playlist => (
                    <div
                        key={playlist.id}
                        onClick={() => togglePlaylist(playlist.id)}
                        className={`flex items-center justify-between p-4 rounded-lg cursor-pointer transition-all ${selectedPlaylists.includes(playlist.id)
                            ? 'bg-purple-600 shadow-lg scale-105'
                            : 'bg-white/5 hover:bg-white/10'
                            }`}
                    >
                        <div className="flex items-center space-x-3">
                            <CheckCircle2 className={`w-6 h-6 ${selectedPlaylists.includes(playlist.id) ? 'text-green-300' : 'text-purple-300'
                                }`} />
                            <div className="flex-1">
                                <div className="flex items-center space-x-2">
                                    <p className="text-white font-semibold">{playlist.name}</p>
                                    {playlist.isLikedSongs && (
                                        <span className="text-xs px-2 py-0.5 bg-red-500/30 text-red-200 rounded-full">
                                            ❤️ Beğenilenler
                                        </span>
                                    )}
                                </div>
                                <p className="text-purple-200 text-sm">{playlist.songs} şarkı</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-4 p-4 bg-white/10 rounded-lg">
                <label className="block text-sm text-purple-200 mb-2">
                    Kaldığın yerden devam et (İlk X şarkıyı atla):
                </label>
                <input
                    type="number"
                    min="0"
                    value={skipCount}
                    onChange={(e) => setSkipCount(parseInt(e.target.value) || 0)}
                    className="w-full px-3 py-2 bg-black/30 border border-purple-500/30 rounded text-white focus:outline-none focus:border-purple-500"
                />
                <p className="text-xs text-gray-400 mt-1">Örn: 50 şarkı aktarıldıysa buraya 50 yazın.</p>
            </div>

            <button
                onClick={onContinue}
                disabled={selectedPlaylists.length === 0}
                className="w-full mt-6 px-6 py-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl font-semibold transition-all flex items-center justify-center space-x-2"
            >
                <span>Devam Et ({selectedPlaylists.length} playlist)</span>
                <ArrowRight className="w-5 h-5" />
            </button>
        </div>
    );
}
