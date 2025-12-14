import React from 'react';
import { Key, AlertCircle, Eye, EyeOff, CheckCircle2 } from 'lucide-react';

export default function SetupStep({ apiKeys, setApiKeys, showKeys, setShowKeys, saveApiKeys }) {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-center mb-6">
                <Key className="w-8 h-8 text-purple-300 mr-3" />
                <h2 className="text-3xl font-bold text-white">API Anahtarları</h2>
            </div>

            <div className="bg-blue-500/20 border border-blue-400/30 rounded-lg p-4 mb-6">
                <div className="flex items-start space-x-3">
                    <AlertCircle className="w-5 h-5 text-blue-300 mt-0.5 flex-shrink-0" />
                    <div className="text-sm text-blue-100">
                        <p className="font-semibold mb-2">Neden API Anahtarı Gerekli?</p>
                        <ul className="list-disc list-inside space-y-1 text-blue-200">
                            <li>Verileriniz tamamen size ait, hiçbir sunucuda saklanmaz</li>
                            <li>Doğrudan kendi hesaplarınızla bağlanırsınız</li>
                            <li>%100 güvenli ve şeffaf işlem</li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Spotify API */}
            <div className="space-y-4 bg-white/5 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-white flex items-center">
                    <span className="text-2xl mr-2">🎵</span> Spotify API
                </h3>

                <div>
                    <label className="block text-purple-200 text-sm mb-2">Client ID</label>
                    <input
                        type="text"
                        value={apiKeys.spotify.clientId}
                        onChange={(e) => setApiKeys({
                            ...apiKeys,
                            spotify: { ...apiKeys.spotify, clientId: e.target.value }
                        })}
                        placeholder="Spotify Client ID"
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-purple-300 focus:outline-none focus:border-purple-400"
                    />
                </div>

                <div>
                    <label className="block text-purple-200 text-sm mb-2">Client Secret</label>
                    <div className="relative">
                        <input
                            type={showKeys.spotifySecret ? "text" : "password"}
                            value={apiKeys.spotify.clientSecret}
                            onChange={(e) => setApiKeys({
                                ...apiKeys,
                                spotify: { ...apiKeys.spotify, clientSecret: e.target.value }
                            })}
                            placeholder="Spotify Client Secret"
                            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-purple-300 focus:outline-none focus:border-purple-400"
                        />
                        <button
                            onClick={() => setShowKeys({ ...showKeys, spotifySecret: !showKeys.spotifySecret })}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-purple-300 hover:text-white"
                        >
                            {showKeys.spotifySecret ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                    </div>
                </div>

                <a
                    href="https://developer.spotify.com/dashboard"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-sm text-purple-300 hover:text-purple-200"
                >
                    <span>API anahtarı nasıl alınır? →</span>
                </a>
            </div>

            {/* YouTube API */}
            <div className="space-y-4 bg-white/5 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-white flex items-center">
                    <span className="text-2xl mr-2">▶️</span> YouTube Music API
                </h3>

                <div>
                    <label className="block text-purple-200 text-sm mb-2">Client ID</label>
                    <input
                        type="text"
                        value={apiKeys.youtube.clientId}
                        onChange={(e) => setApiKeys({
                            ...apiKeys,
                            youtube: { ...apiKeys.youtube, clientId: e.target.value }
                        })}
                        placeholder="YouTube Client ID"
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-purple-300 focus:outline-none focus:border-purple-400"
                    />
                </div>

                <div>
                    <label className="block text-purple-200 text-sm mb-2">Client Secret</label>
                    <div className="relative">
                        <input
                            type={showKeys.youtubeSecret ? "text" : "password"}
                            value={apiKeys.youtube.clientSecret}
                            onChange={(e) => setApiKeys({
                                ...apiKeys,
                                youtube: { ...apiKeys.youtube, clientSecret: e.target.value }
                            })}
                            placeholder="YouTube Client Secret"
                            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-purple-300 focus:outline-none focus:border-purple-400"
                        />
                        <button
                            onClick={() => setShowKeys({ ...showKeys, youtubeSecret: !showKeys.youtubeSecret })}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-purple-300 hover:text-white"
                        >
                            {showKeys.youtubeSecret ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                    </div>
                </div>

                <a
                    href="https://console.cloud.google.com/apis/credentials"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-sm text-purple-300 hover:text-purple-200"
                >
                    <span>API anahtarı nasıl alınır? →</span>
                </a>
            </div>

            {/* Apple Music API */}
            <div className="space-y-4 bg-white/5 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-white flex items-center">
                    <span className="text-2xl mr-2">🍎</span> Apple Music API
                </h3>

                <div>
                    <label className="block text-purple-200 text-sm mb-2">Team ID</label>
                    <input
                        type="text"
                        value={apiKeys.apple.teamId}
                        onChange={(e) => setApiKeys({
                            ...apiKeys,
                            apple: { ...apiKeys.apple, teamId: e.target.value }
                        })}
                        placeholder="Apple Developer Team ID"
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-purple-300 focus:outline-none focus:border-purple-400"
                    />
                </div>

                <div>
                    <label className="block text-purple-200 text-sm mb-2">Key ID</label>
                    <input
                        type="text"
                        value={apiKeys.apple.keyId}
                        onChange={(e) => setApiKeys({
                            ...apiKeys,
                            apple: { ...apiKeys.apple, keyId: e.target.value }
                        })}
                        placeholder="Apple Music Key ID"
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-purple-300 focus:outline-none focus:border-purple-400"
                    />
                </div>

                <div>
                    <label className="block text-purple-200 text-sm mb-2">Private Key</label>
                    <div className="relative">
                        <textarea
                            type={showKeys.applePrivateKey ? "text" : "password"}
                            value={apiKeys.apple.privateKey}
                            onChange={(e) => setApiKeys({
                                ...apiKeys,
                                apple: { ...apiKeys.apple, privateKey: e.target.value }
                            })}
                            placeholder="-----BEGIN PRIVATE KEY-----\n..."
                            rows={4}
                            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-purple-300 focus:outline-none focus:border-purple-400 font-mono text-xs"
                        />
                        <button
                            onClick={() => setShowKeys({ ...showKeys, applePrivateKey: !showKeys.applePrivateKey })}
                            className="absolute right-3 top-3 text-purple-300 hover:text-white"
                        >
                            {showKeys.applePrivateKey ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                    </div>
                </div>

                <a
                    href="https://developer.apple.com/documentation/applemusicapi/getting_keys_and_creating_tokens"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-sm text-purple-300 hover:text-purple-200"
                >
                    <span>API anahtarı nasıl alınır? →</span>
                </a>
            </div>

            {/* SoundCloud API */}
            <div className="space-y-4 bg-white/5 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-white flex items-center">
                    <span className="text-2xl mr-2">🎵</span> SoundCloud API (Ücretsiz)
                </h3>

                <div>
                    <label className="block text-purple-200 text-sm mb-2">Client ID</label>
                    <input
                        type="text"
                        value={apiKeys.soundcloud.clientId}
                        onChange={(e) => setApiKeys({
                            ...apiKeys,
                            soundcloud: { ...apiKeys.soundcloud, clientId: e.target.value }
                        })}
                        placeholder="SoundCloud Client ID"
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-purple-300 focus:outline-none focus:border-purple-400"
                    />
                </div>

                <div>
                    <label className="block text-purple-200 text-sm mb-2">Client Secret</label>
                    <div className="relative">
                        <input
                            type={showKeys.soundcloudSecret ? "text" : "password"}
                            value={apiKeys.soundcloud.clientSecret}
                            onChange={(e) => setApiKeys({
                                ...apiKeys,
                                soundcloud: { ...apiKeys.soundcloud, clientSecret: e.target.value }
                            })}
                            placeholder="SoundCloud Client Secret"
                            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-purple-300 focus:outline-none focus:border-purple-400"
                        />
                        <button
                            onClick={() => setShowKeys({ ...showKeys, soundcloudSecret: !showKeys.soundcloudSecret })}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-purple-300 hover:text-white"
                        >
                            {showKeys.soundcloudSecret ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                    </div>
                </div>

                <a
                    href="https://developers.soundcloud.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-sm text-purple-300 hover:text-purple-200"
                >
                    <span>API anahtarı nasıl alınır? →</span>
                </a>
            </div>

            {/* Deezer API */}
            <div className="space-y-4 bg-white/5 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-white flex items-center">
                    <span className="text-2xl mr-2">🎧</span> Deezer API (Ücretsiz)
                </h3>

                <div>
                    <label className="block text-purple-200 text-sm mb-2">App ID</label>
                    <input
                        type="text"
                        value={apiKeys.deezer.appId}
                        onChange={(e) => setApiKeys({
                            ...apiKeys,
                            deezer: { ...apiKeys.deezer, appId: e.target.value }
                        })}
                        placeholder="Deezer App ID"
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-purple-300 focus:outline-none focus:border-purple-400"
                    />
                </div>

                <div>
                    <label className="block text-purple-200 text-sm mb-2">App Secret</label>
                    <div className="relative">
                        <input
                            type={showKeys.deezerSecret ? "text" : "password"}
                            value={apiKeys.deezer.appSecret}
                            onChange={(e) => setApiKeys({
                                ...apiKeys,
                                deezer: { ...apiKeys.deezer, appSecret: e.target.value }
                            })}
                            placeholder="Deezer App Secret"
                            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-purple-300 focus:outline-none focus:border-purple-400"
                        />
                        <button
                            onClick={() => setShowKeys({ ...showKeys, deezerSecret: !showKeys.deezerSecret })}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-purple-300 hover:text-white"
                        >
                            {showKeys.deezerSecret ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                    </div>
                </div>

                <a
                    href="https://developers.deezer.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-sm text-purple-300 hover:text-purple-200"
                >
                    <span>API anahtarı nasıl alınır? →</span>
                </a>
            </div>

            <button
                onClick={saveApiKeys}
                className="w-full mt-6 px-6 py-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white rounded-xl font-semibold transition-all flex items-center justify-center space-x-2"
            >
                <CheckCircle2 className="w-5 h-5" />
                <span>Devam Et</span>
            </button>
        </div>
    );
}
