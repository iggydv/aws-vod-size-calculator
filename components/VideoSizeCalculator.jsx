import React, { useState } from 'react';
import { Film, HardDrive, Smartphone, Upload } from 'lucide-react';

export default function VideoSizeCalculator() {
  const [durationMinutes, setDurationMinutes] = useState(10);
  const [sourceType, setSourceType] = useState('phone');

  // Based on the actual bitrates from your JSON for encoded outputs
  const outputFormats = [
    { name: '480x270p (15fps)', bitrate: 372591, type: 'HLS' },
    { name: '640x360p (30fps)', bitrate: 840242, type: 'HLS' },
    { name: '960x540p (30fps)', bitrate: 1839991, type: 'HLS' },
    { name: '1280x720p (30fps)', bitrate: 2506391, type: 'HLS' },
    { name: '1920x1080p (30fps)', bitrate: 5786818, type: 'HLS' },
    { name: '1920x1080p (24fps)', bitrate: 5362457, type: 'MP4' },
  ];

  // Typical phone video bitrates (varies by phone/settings)
  const sourceBitrates = {
    phone: {
      label: 'Phone Video (1080p 30fps)',
      bitrate: 17000000, // ~17 Mbps typical for iPhone/Android 1080p
      info: 'Typical smartphone 1080p @ 30fps'
    },
    phone4k: {
      label: 'Phone Video (4K 30fps)',
      bitrate: 45000000, // ~45 Mbps typical for 4K
      info: 'Typical smartphone 4K @ 30fps'
    },
    screen: {
      label: 'Screen Recording (60fps)',
      bitrate: 19904261, // Based on your actual file (126.95 MB / 53.5 sec * 8)
      info: 'Based on your screen recording example'
    }
  };

  const calculateSize = (bitrateInBps, minutes) => {
    const seconds = minutes * 60;
    const sizeInBits = bitrateInBps * seconds;
    const sizeInBytes = sizeInBits / 8;
    const sizeInMB = sizeInBytes / (1024 * 1024);
    return sizeInMB;
  };

  const formatSize = (sizeInMB) => {
    if (sizeInMB >= 1024) {
      return `${(sizeInMB / 1024).toFixed(2)} GB`;
    }
    return `${sizeInMB.toFixed(2)} MB`;
  };

  const originalSize = calculateSize(sourceBitrates[sourceType].bitrate, durationMinutes);
  const totalHLSSize = outputFormats
    .filter(f => f.type === 'HLS')
    .reduce((sum, format) => sum + calculateSize(format.bitrate, durationMinutes), 0);
  const mp4Size = calculateSize(5362457, durationMinutes);

  const savingsPercent = ((originalSize - mp4Size) / originalSize * 100).toFixed(1);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 p-8">
          <div className="flex items-center gap-3 mb-6">
            <Film className="w-8 h-8 text-purple-400" />
            <h1 className="text-3xl font-bold text-white">Video Size Calculator</h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div>
              <label className="block text-white/90 text-sm font-medium mb-3">
                Video Duration (minutes)
              </label>
              <input
                type="number"
                value={durationMinutes}
                onChange={(e) => setDurationMinutes(Math.max(0.1, parseFloat(e.target.value) || 0))}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white text-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                step="0.5"
                min="0.1"
              />
            </div>

            <div>
              <label className="block text-white/90 text-sm font-medium mb-3">
                Source Type
              </label>
              <select
                value={sourceType}
                onChange={(e) => setSourceType(e.target.value)}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white text-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="phone">Phone 1080p (30fps)</option>
                <option value="phone4k">Phone 4K (30fps)</option>
                <option value="screen">Screen Recording (60fps)</option>
              </select>
            </div>
          </div>

          <div className="bg-gradient-to-r from-orange-500/20 to-red-500/20 backdrop-blur rounded-xl p-6 border border-orange-400/30 mb-8">
            <div className="flex items-center gap-3 mb-3">
              <Upload className="w-6 h-6 text-orange-400" />
              <h2 className="text-xl font-bold text-white">Original Upload</h2>
            </div>
            <p className="text-white/70 text-sm mb-3">{sourceBitrates[sourceType].info}</p>
            <div className="flex justify-between items-end">
              <div>
                <p className="text-white/60 text-sm">File Size</p>
                <p className="text-4xl font-bold text-white">{formatSize(originalSize)}</p>
              </div>
              <div className="text-right">
                <p className="text-white/60 text-sm">Bitrate</p>
                <p className="text-xl font-semibold text-orange-400">
                  {(sourceBitrates[sourceType].bitrate / 1000000).toFixed(1)} Mbps
                </p>
              </div>
            </div>
          </div>

          <h3 className="text-xl font-bold text-white mb-4">Encoded Output Sizes</h3>
          
          <div className="space-y-3 mb-8">
            {outputFormats.map((format, idx) => {
              const size = calculateSize(format.bitrate, durationMinutes);
              const savings = ((originalSize - size) / originalSize * 100).toFixed(1);
              return (
                <div
                  key={idx}
                  className="bg-white/5 backdrop-blur rounded-lg p-4 border border-white/10 hover:bg-white/10 transition-all"
                >
                  <div className="flex justify-between items-center">
                    <div className="flex-1">
                      <div className="text-white font-medium">{format.name}</div>
                      <div className="text-white/60 text-sm">
                        {(format.bitrate / 1000000).toFixed(2)} Mbps · {format.type}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-purple-400">
                        {formatSize(size)}
                      </div>
                      <div className="text-green-400 text-sm">↓ {savings}% smaller</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur rounded-lg p-6 border border-purple-400/30">
              <div className="flex items-center gap-2 mb-2">
                <HardDrive className="w-5 h-5 text-purple-400" />
                <h3 className="text-white font-semibold text-sm">Total HLS</h3>
              </div>
              <p className="text-white/70 text-xs mb-2">All variants</p>
              <p className="text-2xl font-bold text-white">{formatSize(totalHLSSize)}</p>
            </div>

            <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 backdrop-blur rounded-lg p-6 border border-blue-400/30">
              <div className="flex items-center gap-2 mb-2">
                <HardDrive className="w-5 h-5 text-blue-400" />
                <h3 className="text-white font-semibold text-sm">MP4 Size</h3>
              </div>
              <p className="text-white/70 text-xs mb-2">1080p file</p>
              <p className="text-2xl font-bold text-white">{formatSize(mp4Size)}</p>
            </div>

            <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 backdrop-blur rounded-lg p-6 border border-green-400/30">
              <div className="flex items-center gap-2 mb-2">
                <Smartphone className="w-5 h-5 text-green-400" />
                <h3 className="text-white font-semibold text-sm">Savings</h3>
              </div>
              <p className="text-white/70 text-xs mb-2">vs original</p>
              <p className="text-2xl font-bold text-white">{savingsPercent}%</p>
            </div>
          </div>

          <div className="mt-6 p-4 bg-blue-500/10 border border-blue-400/30 rounded-lg">
            <p className="text-white/80 text-sm">
              <strong>Storage Impact:</strong> A {durationMinutes}-minute video uses <strong>{formatSize(originalSize)}</strong> of 
              upload bandwidth but only serves <strong>{formatSize(mp4Size)}</strong> per view (MP4) or adapts between <strong>
              {formatSize(calculateSize(372591, durationMinutes))}</strong> - <strong>{formatSize(calculateSize(5786818, durationMinutes))}</strong> (HLS) 
              based on user's connection.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}