import React, { useState, useEffect, useRef } from "react";
import { Radio, Play, Square, Video, Compass, Info, RefreshCw, Volume2, VolumeX, Shield, AlertCircle } from "lucide-react";
import { CityData, CameraFeed } from "../types";

interface CCTVMonitorProps {
  city: CityData;
  selectedCamera: CameraFeed;
  onSelectCamera: (camera: CameraFeed) => void;
}

export default function CCTVMonitor({
  city,
  selectedCamera,
  onSelectCamera
}: CCTVMonitorProps) {
  // Feed activation per camera ID
  const [feedRequested, setFeedRequested] = useState<Record<string, boolean>>({});
  
  // Custom video playback controls
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [playbackQuality, setPlaybackQuality] = useState<"480p" | "720p" | "1080p">("1080p");
  const [streamSource, setStreamSource] = useState<"primary" | "backup">("backup"); // Default to backup direct MP4 loop for 100% reliable 1080p playback without YouTube blockages
  const [hasError, setHasError] = useState(false);
  const [stats, setStats] = useState({
    fps: 30,
    bitrate: "4.8 Mbps",
    latency: "24ms"
  });

  const videoRef = useRef<HTMLVideoElement>(null);
  const isRequested = !!feedRequested[selectedCamera.id];

  // Activate feed for current camera
  const handleActivateFeed = () => {
    setFeedRequested((prev) => ({
      ...prev,
      [selectedCamera.id]: true
    }));
    setHasError(false);
  };

  // Deactivate current camera feed
  const handleDeactivateFeed = () => {
    setFeedRequested((prev) => ({
      ...prev,
      [selectedCamera.id]: false
    }));
  };

  // Reset feed request map when city changes to ensure zero pre-loading
  useEffect(() => {
    setFeedRequested({});
    setHasError(false);
  }, [city.id]);

  // Adjust mock telemetry stats based on selected quality
  useEffect(() => {
    if (playbackQuality === "1080p") {
      setStats({ fps: 60, bitrate: "8.2 Mbps", latency: "32ms" });
    } else if (playbackQuality === "720p") {
      setStats({ fps: 30, bitrate: "4.5 Mbps", latency: "21ms" });
    } else {
      setStats({ fps: 24, bitrate: "1.8 Mbps", latency: "14ms" });
    }
  }, [playbackQuality]);

  // Toggle video playing state
  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play().catch(() => {});
      }
    }
    setIsPlaying(!isPlaying);
  };

  // Toggle video mute state
  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
    }
    setIsMuted(!isMuted);
  };

  // Reset and restart player
  const handleRefresh = () => {
    setHasError(false);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
  };

  // Switch source manually
  const toggleSource = () => {
    setStreamSource(streamSource === "primary" ? "backup" : "primary");
    setHasError(false);
  };

  return (
    <div id="cctv-monitor-pane" className="flex flex-col space-y-6 h-full font-mono text-zinc-300">
      
      {/* 1. Mini-YouTube Terminal Player */}
      <div className="bg-zinc-950 border border-zinc-900 p-4 flex flex-col space-y-4">
        <div className="flex items-center justify-between border-b border-zinc-900 pb-2.5">
          <div className="flex items-center space-x-2">
            <span className={`w-2 h-2 rounded-full ${isRequested ? "bg-emerald-500 animate-pulse" : "bg-zinc-700"}`}></span>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-300">
              {isRequested ? `CAMERA FEED: ${selectedCamera.id.toUpperCase()}` : "MONITOR OFF"}
            </span>
          </div>
          <div className="text-[10px] text-zinc-500 uppercase tracking-wider">
            {selectedCamera.category} // INFRA_HD
          </div>
        </div>

        {/* Video Screen Frame */}
        <div id="mini-youtube-container" className="relative aspect-video w-full bg-zinc-950 border border-zinc-900 overflow-hidden flex flex-col items-center justify-center group">
          {isRequested ? (
            <div className="w-full h-full relative">
              
              {streamSource === "primary" && !hasError ? (
                /* Primary YouTube Embed player */
                <iframe
                  id="live-webcam-iframe"
                  className="w-full h-full"
                  src={`https://www.youtube.com/embed/${selectedCamera.youtubeId}?autoplay=1&modestbranding=1&rel=0&iv_load_policy=3&controls=1&mute=1`}
                  title={selectedCamera.name}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  onError={() => setHasError(true)}
                ></iframe>
              ) : (
                /* Backup Direct High-Quality Looping MP4 Player */
                <div className="w-full h-full bg-zinc-950 relative">
                  <video
                    id="live-backup-video"
                    ref={videoRef}
                    className={`w-full h-full object-cover transition-all duration-300 ${
                      playbackQuality === "480p" 
                        ? "blur-xs opacity-80" 
                        : playbackQuality === "720p" 
                        ? "blur-none opacity-90" 
                        : "blur-none opacity-100"
                    }`}
                    src={selectedCamera.videoUrl}
                    autoPlay
                    loop
                    muted={isMuted}
                    playsInline
                  />
                  
                  {/* Playback Controls Overlay on Hover */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/40 to-transparent p-2.5 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                    <div className="flex items-center space-x-2">
                      <button 
                        onClick={togglePlay}
                        className="p-1 bg-zinc-900 hover:bg-zinc-800 border border-zinc-850 text-zinc-300 transition-colors"
                        title={isPlaying ? "Pause Feed" : "Play Feed"}
                      >
                        <span className="text-[9px] uppercase font-bold px-1">{isPlaying ? "PAUSE" : "PLAY"}</span>
                      </button>
                      <button 
                        onClick={toggleMute}
                        className="p-1 bg-zinc-900 hover:bg-zinc-800 border border-zinc-850 text-zinc-300 transition-colors"
                        title={isMuted ? "Unmute Audio" : "Mute Audio"}
                      >
                        {isMuted ? <VolumeX size={12} /> : <Volume2 size={12} />}
                      </button>
                      <button 
                        onClick={handleRefresh}
                        className="p-1 bg-zinc-900 hover:bg-zinc-800 border border-zinc-850 text-zinc-300 transition-colors"
                        title="Reload Stream"
                      >
                        <RefreshCw size={12} />
                      </button>
                    </div>

                    {/* Quality Playback Settings */}
                    <div className="flex items-center space-x-1.5">
                      <span className="text-[8px] text-zinc-500 uppercase font-bold mr-1">RES:</span>
                      {(["480p", "720p", "1080p"] as const).map((q) => (
                        <button
                          key={q}
                          onClick={() => setPlaybackQuality(q)}
                          className={`text-[9px] font-bold px-1.5 py-0.5 border transition-colors ${
                            playbackQuality === q
                              ? "bg-emerald-950 text-emerald-400 border-emerald-800"
                              : "bg-zinc-900 text-zinc-500 border-zinc-800 hover:text-zinc-300 hover:border-zinc-700"
                          }`}
                        >
                          {q.toUpperCase()}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Secure connection HUD layer overlay */}
              <div className="absolute top-2.5 left-2.5 pointer-events-none bg-zinc-950/90 border border-zinc-800/80 px-2 py-1 text-[8px] text-emerald-400 font-mono tracking-wider space-y-0.5 shadow-lg">
                <div className="flex items-center space-x-1">
                  <span className="inline-block w-1 h-1 bg-emerald-400 animate-ping rounded-full"></span>
                  <span>FEED LINK: STABLE [OK]</span>
                </div>
                <div className="text-zinc-500">
                  SOURCE: {streamSource === "primary" ? "YOUTUBE WEBCAM API" : "SECURE DIRECT CABLE"}
                </div>
              </div>

              {/* Custom stream switcher HUD option */}
              <div className="absolute top-2.5 right-2.5 bg-zinc-950/90 border border-zinc-800/80 px-2 py-1 flex items-center space-x-2 text-[8px] text-zinc-400 font-mono shadow-lg">
                <span className="text-zinc-600">STREAMS:</span>
                <button 
                  onClick={toggleSource} 
                  className={`px-1 rounded-none border ${streamSource === "primary" ? "text-emerald-400 border-emerald-800 bg-emerald-950/20" : "text-zinc-500 border-zinc-800"}`}
                >
                  LIVE API
                </button>
                <button 
                  onClick={toggleSource} 
                  className={`px-1 rounded-none border ${streamSource === "backup" ? "text-emerald-400 border-emerald-800 bg-emerald-950/20" : "text-zinc-500 border-zinc-800"}`}
                >
                  SECURE LOOP
                </button>
              </div>

            </div>
          ) : (
            /* Standby Screen / Non-preloaded state */
            <div className="p-6 text-center space-y-4 max-w-sm flex flex-col items-center">
              <div className="w-11 h-11 rounded-none bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-500">
                <Video size={18} />
              </div>
              <div className="space-y-1">
                <div className="text-xs font-bold text-zinc-200 uppercase tracking-wider">
                  {selectedCamera.name}
                </div>
                <div className="text-[10px] text-zinc-500 font-mono">
                  {selectedCamera.coord}
                </div>
              </div>
              <p className="text-[10px] text-zinc-500 italic max-w-xs leading-relaxed font-sans">
                &ldquo;{selectedCamera.description}&rdquo;
              </p>
              
              <button
                id="activate-cam-feed-btn"
                onClick={handleActivateFeed}
                className="px-4 py-2.5 bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 hover:border-zinc-700 text-zinc-200 hover:text-zinc-100 text-[10px] font-bold uppercase tracking-wider transition-colors duration-100 flex items-center space-x-2 rounded-none shadow-sm"
              >
                <Play size={10} fill="currentColor" className="text-zinc-300" />
                <span>REQUEST SECURE FEED (480P+)</span>
              </button>
            </div>
          )}
        </div>

        {/* Video Telemetry Controls */}
        <div className="flex items-center justify-between text-[10px] text-zinc-500 border-t border-zinc-900/60 pt-2.5">
          <div className="flex items-center space-x-2">
            <Compass size={11} className="text-zinc-600" />
            <span className="text-zinc-400 font-mono">GRID: {selectedCamera.coord}</span>
          </div>
          {isRequested && (
            <div className="flex items-center space-x-3">
              <div className="hidden sm:flex items-center space-x-2 text-[9px] text-zinc-600">
                <span>{stats.fps} FPS</span>
                <span>•</span>
                <span>{stats.bitrate}</span>
                <span>•</span>
                <span>LATENCY: {stats.latency}</span>
              </div>
              <button
                id="disconnect-feed-btn"
                onClick={handleDeactivateFeed}
                className="text-zinc-400 hover:text-zinc-200 transition-colors duration-100 uppercase tracking-wider text-[9px] font-bold flex items-center space-x-1 border border-zinc-800 hover:border-zinc-700 bg-zinc-900 px-1.5 py-0.5"
              >
                <Square size={8} fill="currentColor" className="text-zinc-500" />
                <span>DISCONNECT</span>
              </button>
            </div>
          )}
        </div>

        {/* Selected camera telemetry overlay parameters */}
        <div className="grid grid-cols-3 gap-2 pt-1">
          {selectedCamera.overlayData.map((dataItem, idx) => (
            <div key={idx} className="bg-zinc-950/40 border border-zinc-900 py-1.5 px-2 text-left">
              <div className="text-[8px] text-zinc-600 uppercase font-semibold">VECTOR_0{idx + 1}</div>
              <div className="text-[9px] text-zinc-400 font-medium mt-0.5 truncate">{dataItem}</div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Channels list */}
      <div className="bg-zinc-950 border border-zinc-900 p-4 space-y-4">
        <div className="text-xs font-semibold text-zinc-400 uppercase tracking-wider flex items-center space-x-2 border-b border-zinc-900 pb-2.5">
          <Radio size={12} className="text-zinc-500" />
          <span>LIVE CITY INTELLIGENCE CHANNELS</span>
        </div>

        <div className="space-y-2">
          <div className="text-[10px] text-zinc-500 uppercase tracking-wider">
            Select monitoring node coordinates to direct receiver:
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {city.cameras.map((cam) => {
              const isSelected = selectedCamera.id === cam.id;
              const isLiveActive = !!feedRequested[cam.id];
              return (
                <button
                  id={`camera-selection-card-${cam.id}`}
                  key={cam.id}
                  onClick={() => onSelectCamera(cam)}
                  className={`p-3 text-left border font-mono transition-all duration-100 rounded-none flex flex-col justify-between h-20 ${
                    isSelected
                      ? "bg-zinc-900 border-zinc-700 text-zinc-100"
                      : "bg-zinc-950 border-zinc-900 text-zinc-400 hover:border-zinc-800 hover:text-zinc-200"
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="text-[11px] font-semibold truncate pr-2">
                      {isLiveActive ? "●" : "○"} {cam.name.replace(" View", "").replace(" Hub", "").replace(" Area", "").replace(" Core", "").replace(" Terminal", "").replace(" Platform", "").replace(" Plaza", "")}
                    </span>
                    <span className="text-[8px] px-1 py-0.5 bg-zinc-950 border border-zinc-900 text-zinc-500 uppercase tracking-wider">
                      {cam.category}
                    </span>
                  </div>
                  <span className="text-[9px] text-zinc-600 mt-1 truncate">
                    {cam.coord}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

    </div>
  );
}
