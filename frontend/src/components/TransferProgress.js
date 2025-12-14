import React from 'react';
import { Loader2 } from 'lucide-react';

export default function TransferProgress({ progress }) {
    return (
        <div className="space-y-6 text-center">
            <div className="flex justify-center">
                <Loader2 className="w-20 h-20 text-purple-400 animate-spin" />
            </div>
            <h2 className="text-3xl font-bold text-white">
                Müzikler taşınıyor...
            </h2>
            <p className="text-purple-200">
                Bu işlem birkaç dakika sürebilir. Lütfen bekleyin.
            </p>

            <div className="w-full bg-purple-900 rounded-full h-4 overflow-hidden">
                <div
                    className="h-full bg-gradient-to-r from-purple-500 to-blue-500 transition-all duration-300 rounded-full"
                    style={{ width: `${progress}%` }}
                />
            </div>
            <p className="text-white font-semibold text-lg">
                %{progress}
            </p>
        </div>
    );
}
