import React, { useState, useEffect } from 'react';
import { 
  Phone, PhoneOff, PhoneCall, Volume2, Mic, MicOff, Delete, 
  Globe, Shield, Activity, Info, MapPin, User, LogIn, CheckCircle2, 
  Sparkles, Wifi, Battery, Signal, ChevronDown, Search, ArrowRight,
  Server, Cpu, Zap, RefreshCw, X
} from 'lucide-react';
import { COUNTRIES, PROXY_EXIT_NODES } from './data/countries';
import { BD_AREA_CODES } from './data/areaCodes';
import { playDTMF } from './utils/audio';

export default function App() {
  const [activeTab, setActiveTab] = useState('dialer'); // dialer | proxies | coverage | areacodes | howitworks
  const [selectedCountry, setSelectedCountry] = useState(COUNTRIES[0]); // Bangladesh default
  const [showCountryModal, setShowCountryModal] = useState(false);
  const [countrySearch, setCountrySearch] = useState('');
  
  // Rotating Proxy State (NebulaProxy)
  const [selectedProxy, setSelectedProxy] = useState(PROXY_EXIT_NODES[0]);
  const [proxyLatency, setProxyLatency] = useState('24ms');
  const [isProbing, setIsProbing] = useState(false);

  // Dialer State
  const [phoneNumber, setPhoneNumber] = useState('');
  const [callState, setCallState] = useState('idle'); // idle | connecting | ringing | connected | ended
  const [callDuration, setCallDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeaker, setIsSpeaker] = useState(true);
  const [dailyCallsLeft, setDailyCallsLeft] = useState(4);

  // Auth Modal State
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // login | signup
  const [userEmail, setUserEmail] = useState('');
  const [userPassword, setUserPassword] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Area Code Search
  const [areaSearch, setAreaSearch] = useState('');

  // Keypad matrix
  const KEYPAD = [
    { digit: '1', letters: '' },
    { digit: '2', letters: 'ABC' },
    { digit: '3', letters: 'DEF' },
    { digit: '4', letters: 'GHI' },
    { digit: '5', letters: 'JKL' },
    { digit: '6', letters: 'MNO' },
    { digit: '7', letters: 'PQRS' },
    { digit: '8', letters: 'TUV' },
    { digit: '9', letters: 'WXYZ' },
    { digit: '*', letters: '' },
    { digit: '0', letters: '+' },
    { digit: '#', letters: '' },
  ];

  // Call timer interval
  useEffect(() => {
    let interval = null;
    if (callState === 'connected') {
      interval = setInterval(() => {
        setCallDuration(prev => prev + 1);
      }, 1000);
    } else {
      setCallDuration(0);
    }
    return () => clearInterval(interval);
  }, [callState]);

  // Format call duration MM:SS
  const formatTime = (secs) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  // Handle keypad digit click
  const handleDigitPress = (digit) => {
    playDTMF(digit);
    if (callState === 'idle') {
      setPhoneNumber(prev => prev + digit);
    }
  };

  // Handle Backspace
  const handleBackspace = () => {
    setPhoneNumber(prev => prev.slice(0, -1));
  };

  // Initiate Call
  const startCall = () => {
    if (!phoneNumber || dailyCallsLeft <= 0) return;
    setCallState('connecting');

    // Simulate route connection via NebulaProxy exit node
    setTimeout(() => {
      setCallState('ringing');
      setTimeout(() => {
        setCallState('connected');
        setDailyCallsLeft(prev => Math.max(0, prev - 1));
      }, 3000);
    }, 2500);
  };

  // End Call
  const endCall = () => {
    setCallState('ended');
    setTimeout(() => {
      setCallState('idle');
    }, 2500);
  };

  // Probe NebulaProxy Exit Node
  const probeExitNodes = () => {
    setIsProbing(true);
    setTimeout(() => {
      setIsProbing(false);
      setProxyLatency(`${Math.floor(Math.random() * 25 + 15)}ms`);
    }, 800);
  };

  // Filter countries
  const filteredCountries = COUNTRIES.filter(c => 
    c.name.toLowerCase().includes(countrySearch.toLowerCase()) || 
    c.code.includes(countrySearch)
  );

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-600 selection:text-white">
      
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 bg-slate-900/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          
          {/* Logo & Branding */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('dialer')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
              <PhoneCall className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-indigo-400 via-purple-300 to-white bg-clip-text text-transparent">
                  NebulaCall
                </span>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-indigo-950 text-indigo-400 border border-indigo-800/60">
                  VoIP WebRTC
                </span>
              </div>
              <p className="text-[10px] text-slate-400 hidden sm:block">
                Free International Calls • Powered by NebulaProxy Rotating Exit Nodes
              </p>
            </div>
          </div>

          {/* Desktop Subpages Navigation */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-950/60 p-1.5 rounded-xl border border-slate-800/80">
            {[
              { id: 'dialer', label: 'Dialer', icon: Phone },
              { id: 'proxies', label: 'NebulaProxy Nodes', icon: Server },
              { id: 'coverage', label: 'Global Coverage', icon: Globe },
              { id: 'areacodes', label: 'Area Codes (BD)', icon: MapPin },
              { id: 'howitworks', label: 'How It Works', icon: Info },
            ].map(tab => {
              const IconC = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${isActive ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'}`}
                >
                  <IconC className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* User / Quota Status */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-800/60 border border-slate-700/60 text-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="text-slate-300 font-medium">{dailyCallsLeft} Free Calls Left</span>
            </div>

            {isLoggedIn ? (
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-indigo-950/70 border border-indigo-800 text-xs text-indigo-300">
                <User className="w-4 h-4 text-indigo-400" />
                <span className="font-semibold">{userEmail.split('@')[0]}</span>
              </div>
            ) : (
              <button
                onClick={() => setShowAuthModal(true)}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition shadow-sm"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Sign In</span>
              </button>
            )}
          </div>

        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-8 flex flex-col lg:flex-row items-center lg:items-start justify-center gap-8">
        
        {/* ========================================================= */}
        {/* LEFT / CENTER: THE SMARTPHONE HARDWARE DIALER CHASSIS      */}
        {/* ========================================================= */}
        <div className="w-full max-w-[380px] shrink-0">
          
          {/* Phone Frame */}
          <div className="relative mx-auto rounded-[46px] p-4 bg-gradient-to-b from-slate-800 via-slate-900 to-slate-950 border-4 border-slate-700/80 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9),0_0_20px_rgba(99,102,241,0.15)] overflow-hidden">
            
            {/* Top Phone Sensor Notch */}
            <div className="relative w-full flex items-center justify-between px-6 pt-1 pb-3 text-[11px] text-slate-400">
              <span className="font-semibold tracking-tight text-white">9:41</span>
              {/* Speaker & Camera Grill */}
              <div className="flex items-center gap-2 bg-slate-950 px-3 py-1 rounded-full border border-slate-800">
                <div className="w-2.5 h-2.5 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center">
                  <div className="w-1 h-1 rounded-full bg-indigo-500/80"></div>
                </div>
                <div className="w-10 h-1 rounded-full bg-slate-800"></div>
              </div>
              <div className="flex items-center gap-1.5">
                <Signal className="w-3.5 h-3.5" />
                <Wifi className="w-3.5 h-3.5" />
                <Battery className="w-3.5 h-3.5 text-emerald-400" />
              </div>
            </div>

            {/* Internal Phone Screen Container */}
            <div className="relative bg-slate-900/90 rounded-[34px] p-5 border border-slate-800 min-h-[580px] flex flex-col justify-between overflow-hidden">
              
              {/* SCREEN TOP: Status & Exit Node Badge */}
              <div>
                <div className="flex items-center justify-between gap-2 pb-2 mb-2 border-b border-slate-800/80">
                  <button 
                    onClick={() => setActiveTab('proxies')}
                    className="flex items-center gap-1.5 text-[11px] px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-slate-700/80 text-slate-300 border border-slate-700/50 transition truncate max-w-[200px]"
                    title="Change Rotating Proxy Exit Node"
                  >
                    <span>{selectedProxy.flag}</span>
                    <span className="font-medium truncate">{selectedProxy.name.split(' ')[0]}</span>
                    <span className="text-[10px] text-emerald-400 font-mono">({proxyLatency})</span>
                  </button>

                  <div className="text-[11px] font-bold text-slate-400">
                    {dailyCallsLeft} Free Today
                  </div>
                </div>

                {/* COUNTRY PICKER SELECTOR BUTTON */}
                <button
                  disabled={callState !== 'idle'}
                  onClick={() => setShowCountryModal(true)}
                  className="w-full flex items-center justify-between px-3.5 py-2 rounded-xl bg-slate-800/50 hover:bg-slate-800 border border-slate-700/60 transition mb-3"
                >
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-xl">{selectedCountry.flag}</span>
                    <span className="font-bold text-white">{selectedCountry.name}</span>
                    <span className="text-slate-400 font-mono font-semibold">({selectedCountry.code})</span>
                  </div>
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                </button>

                {/* NUMBER DISPLAY SCREEN */}
                <div className="bg-slate-950/70 rounded-2xl p-3 border border-slate-800 flex flex-col justify-center min-h-[68px] relative text-center">
                  {callState === 'idle' ? (
                    <>
                      <div className="flex items-center justify-center gap-1.5">
                        <span className="text-indigo-400 font-mono text-base font-bold">
                          {selectedCountry.code}
                        </span>
                        <span className="text-xl font-bold tracking-wider font-mono text-white">
                          {phoneNumber || <span className="text-slate-600 text-sm font-sans font-normal">{selectedCountry.placeholder}</span>}
                        </span>
                      </div>
                      {phoneNumber && (
                        <button
                          onClick={handleBackspace}
                          className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-rose-400 transition"
                        >
                          <Delete className="w-5 h-5" />
                        </button>
                      )}
                    </>
                  ) : callState === 'connecting' ? (
                    <div className="flex flex-col items-center justify-center gap-1">
                      <div className="flex items-center gap-2 text-xs font-semibold text-amber-400">
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        <span>Negotiating SIP Route...</span>
                      </div>
                      <span className="text-[11px] text-slate-400">via {selectedProxy.name}</span>
                    </div>
                  ) : callState === 'ringing' ? (
                    <div className="flex flex-col items-center justify-center gap-1">
                      <span className="text-xs font-bold text-indigo-400 animate-pulse tracking-wide uppercase">
                        Ringing Destination...
                      </span>
                      <span className="text-sm font-mono text-white font-bold">{selectedCountry.code} {phoneNumber}</span>
                    </div>
                  ) : callState === 'connected' ? (
                    <div className="flex flex-col items-center justify-center gap-1">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                        <span className="text-lg font-mono font-bold text-emerald-400">{formatTime(callDuration)}</span>
                      </div>
                      {/* Audio visualizer bar */}
                      <div className="flex items-center gap-1 h-3">
                        {[40, 75, 55, 90, 60, 80, 45, 95, 70, 50].map((h, i) => (
                          <div 
                            key={i} 
                            className="w-1 bg-emerald-500 rounded-full animate-pulse" 
                            style={{ height: `${h}%`, animationDelay: `${i * 120}ms` }}
                          />
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="text-center text-xs text-rose-400 font-bold">
                      Call Ended
                    </div>
                  )}
                </div>
              </div>

              {/* KEYPAD GRID (Only in Idle / In-Call for DTMF) */}
              <div className="my-auto pt-3 pb-2">
                <div className="grid grid-cols-3 gap-2.5">
                  {KEYPAD.map(btn => (
                    <button
                      key={btn.digit}
                      onClick={() => handleDigitPress(btn.digit)}
                      className="group relative flex flex-col items-center justify-center h-14 rounded-2xl bg-slate-800/40 hover:bg-slate-700/50 active:bg-indigo-600/30 border border-slate-700/40 hover:border-indigo-500/50 transition-all duration-150 active:scale-95 shadow-sm"
                    >
                      <span className="text-xl font-bold text-white group-active:text-indigo-300 font-mono">
                        {btn.digit}
                      </span>
                      {btn.letters && (
                        <span className="text-[9px] font-semibold text-slate-400 tracking-widest uppercase">
                          {btn.letters}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* BOTTOM CALL CONTROLS */}
              <div className="pt-2">
                {callState === 'idle' ? (
                  <button
                    disabled={!phoneNumber || dailyCallsLeft <= 0}
                    onClick={startCall}
                    className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 active:scale-95 text-white font-bold text-base flex items-center justify-center gap-2.5 shadow-lg shadow-emerald-600/30 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <Phone className="w-5 h-5 fill-current" />
                    <span>Free WebRTC Call</span>
                  </button>
                ) : (
                  <div className="space-y-3">
                    {/* In-Call Actions (Mute, Keypad, Speaker) */}
                    <div className="flex items-center justify-around px-2">
                      <button
                        onClick={() => setIsMuted(!isMuted)}
                        className={`p-3 rounded-full border transition ${isMuted ? 'bg-rose-500/20 border-rose-500 text-rose-400' : 'bg-slate-800/80 border-slate-700 text-slate-300'}`}
                      >
                        {isMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                      </button>
                      <button
                        onClick={() => setIsSpeaker(!isSpeaker)}
                        className={`p-3 rounded-full border transition ${isSpeaker ? 'bg-indigo-500/20 border-indigo-500 text-indigo-400' : 'bg-slate-800/80 border-slate-700 text-slate-300'}`}
                      >
                        <Volume2 className="w-5 h-5" />
                      </button>
                    </div>

                    {/* End Call Button */}
                    <button
                      onClick={endCall}
                      className="w-full py-4 rounded-2xl bg-gradient-to-r from-rose-600 to-red-700 hover:from-rose-500 hover:to-red-600 active:scale-95 text-white font-bold text-base flex items-center justify-center gap-2.5 shadow-lg shadow-rose-600/30 transition-all"
                    >
                      <PhoneOff className="w-5 h-5 fill-current" />
                      <span>End Connection</span>
                    </button>
                  </div>
                )}
              </div>

            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* RIGHT: RICH DIAGNOSTICS, SUBPAGES, & DESKTOP DETAILS      */}
        {/* ========================================================= */}
        <div className="flex-1 w-full max-w-2xl">
          
          {/* TAB 1: DIALER OVERVIEW & LIVE HUD */}
          {activeTab === 'dialer' && (
            <div className="space-y-6">
              
              {/* Hero Banner */}
              <div className="bg-gradient-to-br from-indigo-950/60 via-slate-900 to-slate-900 p-6 rounded-3xl border border-indigo-900/40 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
                <div className="flex items-center gap-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-2">
                  <Sparkles className="w-4 h-4" />
                  <span>Next-Generation Browser Calling</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight mb-3">
                  Make 100% Free Web Calls Globally Without Registration
                </h1>
                <p className="text-sm text-slate-300 leading-relaxed mb-4">
                  Enjoy crystal-clear WebRTC voice calling directly from your browser to any standard mobile or landline telephone in Bangladesh and across 100+ countries. Every session is securely tunneled through NebulaProxy rotating exit nodes.
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                  <div className="bg-slate-950/60 p-3 rounded-2xl border border-slate-800 text-center">
                    <span className="text-indigo-400 font-extrabold text-base block">4 Calls</span>
                    <span className="text-[11px] text-slate-400">Daily Free Quota</span>
                  </div>
                  <div className="bg-slate-950/60 p-3 rounded-2xl border border-slate-800 text-center">
                    <span className="text-emerald-400 font-extrabold text-base block">0.00 BDT</span>
                    <span className="text-[11px] text-slate-400">Zero Charges</span>
                  </div>
                  <div className="bg-slate-950/60 p-3 rounded-2xl border border-slate-800 text-center">
                    <span className="text-purple-400 font-extrabold text-base block">Opus HD</span>
                    <span className="text-[11px] text-slate-400">Audio Codec</span>
                  </div>
                  <div className="bg-slate-950/60 p-3 rounded-2xl border border-slate-800 text-center">
                    <span className="text-amber-400 font-extrabold text-base block">7 Nodes</span>
                    <span className="text-[11px] text-slate-400">Rotating Proxies</span>
                  </div>
                </div>
              </div>

              {/* Active NebulaProxy Node Card */}
              <div className="bg-slate-900/70 p-5 rounded-2xl border border-slate-800">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-indigo-950 border border-indigo-800/80 flex items-center justify-center text-indigo-400">
                      <Server className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-bold text-sm text-white">Active Signaling Gateway</h3>
                      <p className="text-xs text-slate-400">NebulaProxy Egress Tunneling</p>
                    </div>
                  </div>
                  <button
                    onClick={probeExitNodes}
                    disabled={isProbing}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs text-slate-200 transition"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isProbing ? 'animate-spin' : ''}`} />
                    <span>Ping Test</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div className="p-3 bg-slate-950/50 rounded-xl border border-slate-800/70">
                    <span className="text-slate-400 block mb-0.5">Exit Node:</span>
                    <span className="font-bold text-white">{selectedProxy.flag} {selectedProxy.name}</span>
                  </div>
                  <div className="p-3 bg-slate-950/50 rounded-xl border border-slate-800/70">
                    <span className="text-slate-400 block mb-0.5">Route Latency:</span>
                    <span className="font-bold text-emerald-400 font-mono">{proxyLatency} (Fastest)</span>
                  </div>
                  <div className="p-3 bg-slate-950/50 rounded-xl border border-slate-800/70">
                    <span className="text-slate-400 block mb-0.5">Network Architecture:</span>
                    <span className="font-bold text-purple-400">{selectedProxy.type}</span>
                  </div>
                </div>
              </div>

              {/* Bangladesh Quick Dialing Guide */}
              <div className="bg-slate-900/70 p-5 rounded-2xl border border-slate-800">
                <h3 className="font-bold text-sm text-white mb-2 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-emerald-400" />
                  <span>Bangladesh Calling Dialing Rules</span>
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed mb-3">
                  To dial mobile subscribers in Bangladesh (+880), select Bangladesh as the country and enter the local 11-digit mobile number (e.g., <code className="text-indigo-400 font-mono">017xxxxxxxx</code> or <code className="text-indigo-400 font-mono">019xxxxxxxx</code>). The system automatically formats the international E.164 string to <code className="text-emerald-400 font-mono">+88017xxxxxxxx</code>.
                </p>
                <div className="flex flex-wrap gap-2 text-[11px]">
                  <span className="px-2.5 py-1 rounded-lg bg-blue-950/60 text-blue-300 border border-blue-900/60">Grameenphone: 017, 013</span>
                  <span className="px-2.5 py-1 rounded-lg bg-orange-950/60 text-orange-300 border border-orange-900/60">Banglalink: 019, 014</span>
                  <span className="px-2.5 py-1 rounded-lg bg-red-950/60 text-red-300 border border-red-900/60">Robi: 018</span>
                  <span className="px-2.5 py-1 rounded-lg bg-rose-950/60 text-rose-300 border border-rose-900/60">Airtel: 016</span>
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-950/60 text-emerald-300 border border-emerald-900/60">Teletalk: 015</span>
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: NEBULAPROXY ROTATING NODES */}
          {activeTab === 'proxies' && (
            <div className="bg-slate-900/70 p-6 rounded-3xl border border-slate-800 space-y-5">
              <div>
                <h2 className="text-xl font-extrabold text-white flex items-center gap-2 mb-1">
                  <Server className="w-5 h-5 text-indigo-400" />
                  <span>NebulaProxy Rotating Exit Node Fabric</span>
                </h2>
                <p className="text-xs text-slate-400">
                  Select your preferred signaling tunnel. Built upon Cloudflare Worker edge compute and Proxium/AzureServ rotating exit nodes to bypass ISP SIP blocking and ensure end-to-end anonymity.
                </p>
              </div>

              <div className="space-y-3">
                {PROXY_EXIT_NODES.map(node => {
                  const isCurrent = selectedProxy.id === node.id;
                  return (
                    <div
                      key={node.id}
                      onClick={() => {
                        setSelectedProxy(node);
                        probeExitNodes();
                      }}
                      className={`p-4 rounded-2xl border cursor-pointer transition flex items-center justify-between ${isCurrent ? 'bg-indigo-950/40 border-indigo-600 shadow-md shadow-indigo-600/10' : 'bg-slate-950/50 border-slate-800 hover:border-slate-700'}`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{node.flag}</span>
                        <div>
                          <div className="font-bold text-sm text-white flex items-center gap-2">
                            <span>{node.name}</span>
                            {isCurrent && (
                              <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-600 text-white font-semibold">Active</span>
                            )}
                          </div>
                          <span className="text-xs text-slate-400">{node.region} • {node.type}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="font-mono text-xs font-bold text-emerald-400">{node.latency}</span>
                        <span className="block text-[10px] text-slate-500">RTT Ping</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 3: GLOBAL COVERAGE & RATES */}
          {activeTab === 'coverage' && (
            <div className="bg-slate-900/70 p-6 rounded-3xl border border-slate-800 space-y-4">
              <div>
                <h2 className="text-xl font-extrabold text-white flex items-center gap-2 mb-1">
                  <Globe className="w-5 h-5 text-indigo-400" />
                  <span>International VoIP Calling Coverage</span>
                </h2>
                <p className="text-xs text-slate-400">
                  Every user gets 4 free calls per calendar day with zero roaming charges. Below are all active international routes:
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[500px] overflow-y-auto pr-2">
                {COUNTRIES.map(c => (
                  <div key={c.iso} className="p-3 bg-slate-950/60 rounded-xl border border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span className="text-xl">{c.flag}</span>
                      <div>
                        <span className="font-bold text-xs text-white block">{c.name}</span>
                        <span className="text-[11px] text-slate-400 font-mono">{c.code}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-[11px] font-bold text-emerald-400 px-2 py-0.5 rounded-md bg-emerald-950/60 border border-emerald-900/60">
                        100% Free
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: BANGLADESH AREA CODES */}
          {activeTab === 'areacodes' && (
            <div className="bg-slate-900/70 p-6 rounded-3xl border border-slate-800 space-y-4">
              <div>
                <h2 className="text-xl font-extrabold text-white flex items-center gap-2 mb-1">
                  <MapPin className="w-5 h-5 text-indigo-400" />
                  <span>Bangladesh District Landline Area Codes</span>
                </h2>
                <p className="text-xs text-slate-400">
                  BTCL and landline telephone area prefix codes across divisions in Bangladesh.
                </p>
              </div>

              <div className="relative mb-3">
                <Search className="w-4 h-4 absolute left-3 top-3 text-slate-500" />
                <input
                  type="text"
                  placeholder="Search district (e.g. Dhaka, Chittagong, Sylhet)..."
                  value={areaSearch}
                  onChange={(e) => setAreaSearch(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="space-y-2 max-h-[460px] overflow-y-auto pr-2">
                {BD_AREA_CODES
                  .filter(a => a.city.toLowerCase().includes(areaSearch.toLowerCase()) || a.code.includes(areaSearch))
                  .map((item, idx) => (
                    <div key={idx} className="p-3 bg-slate-950/60 rounded-xl border border-slate-800/80 flex items-center justify-between">
                      <div>
                        <div className="font-bold text-xs text-white flex items-center gap-2">
                          <span>{item.city}</span>
                          <span className="text-[10px] text-slate-400 px-2 py-0.5 rounded bg-slate-800">{item.division}</span>
                        </div>
                        <span className="text-[11px] text-slate-500">{item.note}</span>
                      </div>
                      <div className="text-right">
                        <span className="font-mono text-sm font-bold text-indigo-400 bg-indigo-950/80 px-2 py-1 rounded border border-indigo-900/60">
                          0{item.code}
                        </span>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* TAB 5: HOW IT WORKS */}
          {activeTab === 'howitworks' && (
            <div className="bg-slate-900/70 p-6 rounded-3xl border border-slate-800 space-y-6">
              <div>
                <h2 className="text-xl font-extrabold text-white flex items-center gap-2 mb-1">
                  <Info className="w-5 h-5 text-indigo-400" />
                  <span>How NebulaCall WebRTC Calling Works</span>
                </h2>
                <p className="text-xs text-slate-400">
                  A high-level architectural walkthrough of browser-to-telephony signaling and media delivery.
                </p>
              </div>

              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 flex gap-4">
                  <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white font-bold text-sm flex items-center justify-center shrink-0">1</div>
                  <div>
                    <h3 className="font-bold text-sm text-white mb-1">Browser Web Audio & WebRTC Handshake</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Your browser captures microphone audio and encodes it using the high-definition Opus voice codec. The DTMF dial pad produces authentic dual-tone multi-frequency audio locally using Web Audio oscillators.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 flex gap-4">
                  <div className="w-8 h-8 rounded-xl bg-purple-600 text-white font-bold text-sm flex items-center justify-center shrink-0">2</div>
                  <div>
                    <h3 className="font-bold text-sm text-white mb-1">NebulaProxy Exit Tunneling</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Signaling packets (SDP offer/answer) and SIP INVITE messages are dispatched through your chosen rotating exit node (Flaregun / Proxium / AzureServ) to prevent carrier throttling and bypass ISP censorship.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 flex gap-4">
                  <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white font-bold text-sm flex items-center justify-center shrink-0">3</div>
                  <div>
                    <h3 className="font-bold text-sm text-white mb-1">Carrier Interconnect & PSTN Termination</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      The SIP server terminates the call into national telco gateways (such as Grameenphone or Banglalink in Bangladesh) so the destination phone rings like an ordinary incoming telephone call.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>

      </main>

      {/* ========================================================= */}
      {/* MODAL: COUNTRY SELECTOR WITH SEARCH & FLAGS                */}
      {/* ========================================================= */}
      {showCountryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-5 shadow-2xl flex flex-col max-h-[85vh]">
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="font-bold text-base text-white flex items-center gap-2">
                <Globe className="w-4 h-4 text-indigo-400" />
                <span>Select Destination Country</span>
              </h3>
              <button 
                onClick={() => setShowCountryModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative my-3">
              <Search className="w-4 h-4 absolute left-3 top-3 text-slate-500" />
              <input
                type="text"
                placeholder="Search country name or dial code..."
                value={countrySearch}
                onChange={(e) => setCountrySearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="flex-1 overflow-y-auto space-y-1 pr-1">
              {filteredCountries.map(c => (
                <button
                  key={c.iso}
                  onClick={() => {
                    setSelectedCountry(c);
                    setShowCountryModal(false);
                  }}
                  className={`w-full flex items-center justify-between p-3 rounded-xl transition ${selectedCountry.iso === c.iso ? 'bg-indigo-600/20 border border-indigo-500/50 text-white' : 'hover:bg-slate-800/60 text-slate-300'}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{c.flag}</span>
                    <span className="font-semibold text-xs text-left">{c.name}</span>
                  </div>
                  <span className="font-mono text-xs font-bold text-indigo-400">{c.code}</span>
                </button>
              ))}
            </div>

          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* MODAL: LOGIN / SIGN UP AUTH MODAL                          */}
      {/* ========================================================= */}
      {showAuthModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-sm w-full p-6 shadow-2xl">
            
            <div className="flex justify-between items-center mb-4">
              <div className="flex rounded-xl bg-slate-950 p-1 border border-slate-800">
                <button
                  onClick={() => setAuthMode('login')}
                  className={`px-3 py-1 text-xs font-bold rounded-lg transition ${authMode === 'login' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}
                >
                  Sign In
                </button>
                <button
                  onClick={() => setAuthMode('signup')}
                  className={`px-3 py-1 text-xs font-bold rounded-lg transition ${authMode === 'signup' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}
                >
                  Sign Up
                </button>
              </div>
              <button onClick={() => setShowAuthModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 mb-5">
              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">Email</label>
                <input
                  type="email"
                  value={userEmail}
                  onChange={(e) => setUserEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-indigo-500"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">Password</label>
                <input
                  type="password"
                  value={userPassword}
                  onChange={(e) => setUserPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <div className="p-3 bg-indigo-950/40 rounded-xl border border-indigo-900/50 text-[11px] text-indigo-300 mb-5">
              ✨ Signing in unlocks 20 free calls per day, custom caller ID spoofing, and call recording capabilities!
            </div>

            <button
              onClick={() => {
                if (userEmail) {
                  setIsLoggedIn(true);
                  setDailyCallsLeft(20);
                  setShowAuthModal(false);
                }
              }}
              className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md transition"
            >
              {authMode === 'login' ? 'Sign In to Account' : 'Create Free Account'}
            </button>
          </div>
        </div>
      )}

      {/* Mobile Bottom Navigation */}
      <nav className="fixed bottom-0 inset-x-0 z-40 bg-slate-900/95 backdrop-blur-md border-t border-slate-800 flex justify-around items-center h-16 md:hidden">
        {[
          { id: 'dialer', label: 'Dialer', icon: Phone },
          { id: 'proxies', label: 'Proxies', icon: Server },
          { id: 'coverage', label: 'Coverage', icon: Globe },
          { id: 'areacodes', label: 'Area Codes', icon: MapPin },
          { id: 'howitworks', label: 'How It Works', icon: Info },
        ].map(item => {
          const IconC = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center flex-1 py-1 transition ${isActive ? 'text-indigo-400 font-bold' : 'text-slate-400'}`}
            >
              <IconC className="w-5 h-5" />
              <span className="text-[10px] mt-0.5">{item.label}</span>
            </button>
          );
        })}
      </nav>

    </div>
  );
}
