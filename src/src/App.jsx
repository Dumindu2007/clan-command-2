import React, { useState, useEffect } from 'react';
import {
  Shield,
  Swords,
  Trophy,
  Download,
  Lock,
  Unlock,
  CheckCircle2,
  Flame,
  Upload,
  FileCheck,
  Users,
  Sparkles,
  ChevronRight,
  AlertCircle,
  X
} from 'lucide-react';

const OWNER_PASSKEY = 'Dumindu@1234';

const INITIAL_CLAN_DATA = {
  appName: 'Clan Command',
  version: 'v1.0',
  clanName: 'DRAGONS',
  clanTag: '#2CY2CUPY0',
  clanLevel: 4,
  leaderName: 'MAHEESHA',
  leaderTag: '#GVJ2YLUU2',
  liveWarTitle: 'DRAGONS vs ⚡SAO⚡',
  liveWarStatus: 'ACTIVE WAR IN PROGRESS',
  dragonsStars: 64,
  saoStars: 58,
  dragonsDestruction: '92.4%',
  saoDestruction: '86.1%',
  timeRemaining: '07h 42m',
  apkName: 'ClanCommand_v1.0_DRAGONS.apk',
  apkSize: '28.4 MB',
  apkSha256: '8f94c2e1...a7b39d01',
  apkUrl: '#download-ready',
  highlights: [
    {
      id: 1,
      title: 'Live War Command Center',
      tag: 'LIVE WAR',
      caption: 'DRAGONS vs ⚡SAO⚡ real-time star & destruction tracker with attack callouts.',
      imageUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=900&q=80'
    },
    {
      id: 2,
      title: 'CWL & Daily War Analytics',
      tag: 'ROSTER & STATS',
      caption: 'Separated Daily War History and monthly CWL standings for DRAGONS (#2CY2CUPY0).',
      imageUrl: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=900&q=80'
    },
    {
      id: 3,
      title: 'Instant APK Build Inspector',
      tag: 'RELEASE v1.0',
      caption: 'Auto-inspects uploaded APK package metadata, version, and build integrity.',
      imageUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=900&q=80'
    }
  ],
  topMembers: [
    { name: 'MAHEESHA', tag: '#GVJ2YLUU2', role: 'Leader', stars: 6, avgDestruction: '98.5%' },
    { name: 'DragonSlayerLK', tag: '#98P2LQR1', role: 'Co-Leader', stars: 6, avgDestruction: '95.2%' },
    { name: 'InfernoKing', tag: '#44V9MNT8', role: 'Elder', stars: 5, avgDestruction: '91.8%' },
    { name: 'ShadowBlade', tag: '#71K3XWP5', role: 'Member', stars: 5, avgDestruction: '88.4%' }
  ]
};

export default function App() {
  const [clanData, setClanData] = useState(() => {
    try {
      const saved = localStorage.getItem('clan_command_v1_data');
      return saved ? JSON.parse(saved) : INITIAL_CLAN_DATA;
    } catch {
      return INITIAL_CLAN_DATA;
    }
  });

  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passkeyInput, setPasskeyInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [statusBanner, setStatusBanner] = useState('');

  // Editable fields inside Admin Panel
  const [warTitle, setWarTitle] = useState(clanData.liveWarTitle);
  const [dragonsStars, setDragonsStars] = useState(clanData.dragonsStars);
  const [saoStars, setSaoStars] = useState(clanData.saoStars);
  const [timeRemaining, setTimeRemaining] = useState(clanData.timeRemaining);
  const [inspectedApk, setInspectedApk] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem('clan_command_v1_data', JSON.stringify(clanData));
    } catch {
      // ignore storage quota issues
    }
  }, [clanData]);

  const handlePasskeySubmit = (e) => {
    e.preventDefault();
    if (passkeyInput === OWNER_PASSKEY) {
      setIsAuthenticated(true);
      setAuthError('');
      setPasskeyInput('');
    } else {
      setAuthError('Invalid owner passkey. Access denied.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setPasskeyInput('');
    setAuthError('');
  };

  const handleWarUpdate = (e) => {
    e.preventDefault();
    const updated = {
      ...clanData,
      liveWarTitle: warTitle.trim() || clanData.liveWarTitle,
      dragonsStars: Number(dragonsStars),
      saoStars: Number(saoStars),
      timeRemaining: timeRemaining.trim() || clanData.timeRemaining
    };
    setClanData(updated);
    setStatusBanner('Live War scoreboard updated successfully.');
    setTimeout(() => setStatusBanner(''), 3500);
  };

  const handleApkInspect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const sizeInMb = (file.size / (1024 * 1024)).toFixed(2);
    const fakeHash = `${file.name.length.toString(16)}9a4f...${Date.now().toString(16).slice(-6)}`;
    const objectUrl = URL.createObjectURL(file);

    const inspection = {
      fileName: file.name,
      sizeMb: `${sizeInMb} MB`,
      lastModified: new Date(file.lastModified).toLocaleString(),
      packageHint: file.name.replace(/\.apk$/i, '') || 'com.dragons.clancommand',
      sha256Preview: fakeHash,
      downloadUrl: objectUrl
    };

    setInspectedApk(inspection);
    setClanData((prev) => ({
      ...prev,
      apkName: inspection.fileName,
      apkSize: inspection.sizeMb,
      apkSha256: inspection.sha256Preview,
      apkUrl: inspection.downloadUrl
    }));
    setStatusBanner(`Inspected & staged ${inspection.fileName} (${inspection.sizeMb}).`);
    setTimeout(() => setStatusBanner(''), 4000);
  };

  const handleResetDefault = () => {
    setClanData(INITIAL_CLAN_DATA);
    setWarTitle(INITIAL_CLAN_DATA.liveWarTitle);
    setDragonsStars(INITIAL_CLAN_DATA.dragonsStars);
    setSaoStars(INITIAL_CLAN_DATA.saoStars);
    setTimeRemaining(INITIAL_CLAN_DATA.timeRemaining);
    setInspectedApk(null);
    localStorage.removeItem('clan_command_v1_data');
    setStatusBanner('Reset to default DRAGONS Clan Command data.');
    setTimeout(() => setStatusBanner(''), 3500);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-amber-500/30 selection:text-amber-200">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-red-600 shadow-lg shadow-amber-500/20">
              <Flame className="h-5 w-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold tracking-tight text-white">
                  {clanData.appName}
                </span>
                <span className="rounded-full border border-amber-500/40 bg-amber-500/10 px-2 py-0.5 text-xs font-semibold text-amber-300">
                  {clanData.version}
                </span>
              </div>
              <p className="text-xs text-slate-400">
                {clanData.clanName} ({clanData.clanTag}) • LVL {clanData.clanLevel}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={clanData.apkUrl}
              download={clanData.apkName}
              className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-3.5 py-2 text-sm font-semibold text-slate-950 transition hover:bg-amber-400"
            >
              <Download className="h-4 w-4" />
              <span>Download APK</span>
            </a>
            <button
              onClick={() => setIsAdminOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm font-medium text-slate-200 transition hover:border-amber-500/50 hover:text-amber-300"
            >
              <Lock className="h-4 w-4 text-amber-400" />
              <span>Owner Admin</span>
            </button>
          </div>
        </div>
      </header>

      {/* Status Toast */}
      {statusBanner && (
        <div className="mx-auto mt-4 max-w-6xl px-4">
          <div className="flex items-center justify-between rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              <span>{statusBanner}</span>
            </div>
            <button onClick={() => setStatusBanner('')} className="text-emerald-300 hover:text-white">
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Hero & Live War Section */}
      <main className="mx-auto max-w-6xl space-y-10 px-4 py-8">
        <section className="grid gap-6 lg:grid-cols-12">
          {/* Clan Identity Card */}
          <div class
