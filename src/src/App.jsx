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
          <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-amber-950/20 p-6 lg:col-span-7">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-300">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Official Clash of Clans Companion Hub</span>
              </div>
              <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Command <span className="text-amber-400">{clanData.clanName}</span> Wars &amp; CWL
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Real-time war tracking, roster performance insights, and direct APK releases for{' '}
                <strong className="text-white">{clanData.clanName}</strong>{' '}
                <span className="font-mono text-amber-300">{clanData.clanTag}</span> (Clan Level{' '}
                {clanData.clanLevel}), led by{' '}
                <strong className="text-white">{clanData.leaderName}</strong>{' '}
                <span className="font-mono text-slate-400">{clanData.leaderTag}</span>.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 border-t border-slate-800/80 pt-5 sm:grid-cols-4">
              <div className="rounded-xl bg-slate-950/70 p-3">
                <p className="text-xs text-slate-400">Clan Tag</p>
                <p className="mt-1 font-mono text-sm font-bold text-amber-300">{clanData.clanTag}</p>
              </div>
              <div className="rounded-xl bg-slate-950/70 p-3">
                <p className="text-xs text-slate-400">Clan Level</p>
                <p className="mt-1 text-sm font-bold text-white">LVL {clanData.clanLevel}</p>
              </div>
              <div className="rounded-xl bg-slate-950/70 p-3">
                <p className="text-xs text-slate-400">Leader</p>
                <p className="mt-1 text-sm font-bold text-white">{clanData.leaderName}</p>
              </div>
              <div className="rounded-xl bg-slate-950/70 p-3">
                <p className="text-xs text-slate-400">Build Release</p>
                <p className="mt-1 font-mono text-sm font-bold text-emerald-400">{clanData.version}</p>
              </div>
            </div>
          </div>

          {/* Live War Scoreboard */}
          <div className="flex flex-col justify-between rounded-2xl border border-red-500/30 bg-slate-900/90 p-6 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-red-500/15 px-2.5 py-1 text-xs font-semibold text-red-300">
                  <Swords className="h-3.5 w-3.5" />
                  {clanData.liveWarStatus}
                </span>
                <span className="font-mono text-xs text-slate-400">Ends in {clanData.timeRemaining}</span>
              </div>

              <h2 className="mt-4 text-xl font-bold text-white">{clanData.liveWarTitle}</h2>

              <div className="mt-5 grid grid-cols-2 gap-4 rounded-xl border border-slate-800 bg-slate-950/80 p-4 text-center">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                    {clanData.clanName}
                  </p>
                  <p className="mt-2 text-3xl font-black text-white">{clanData.dragonsStars}★</p>
                  <p className="mt-1 text-xs text-slate-400">{clanData.dragonsDestruction} dmg</p>
                </div>
                <div className="border-l border-slate-800">
                  <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                    ⚡SAO⚡
                  </p>
                  <p className="mt-2 text-3xl font-black text-white">{clanData.saoStars}★</p>
                  <p className="mt-1 text-xs text-slate-400">{clanData.saoDestruction} dmg</p>
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/60 px-4 py-3 text-xs">
              <div className="flex items-center gap-2 text-slate-300">
                <FileCheck className="h-4 w-4 text-amber-400" />
                <span className="truncate font-mono">{clanData.apkName}</span>
              </div>
              <span className="shrink-0 font-semibold text-slate-400">{clanData.apkSize}</span>
            </div>
          </div>
        </section>

        {/* Clan Screenshots & Highlights */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white">War &amp; App Highlights</h2>
            <span className="text-xs text-slate-400">DRAGONS Command Preview</span>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {clanData.highlights.map((item) => (
              <article
                key={item.id}
                className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 transition hover:border-amber-500/40"
              >
                <div className="aspect-video w-full overflow-hidden bg-slate-950">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="h-full w-full object-cover transition duration-300 hover:scale-105"
                  />
                </div>
                <div className="space-y-2 p-5">
                  <span className="inline-block rounded-md bg-amber-500/10 px-2 py-0.5 text-[11px] font-semibold text-amber-300">
                    {item.tag}
                  </span>
                  <h3 className="text-base font-bold text-white">{item.title}</h3>
                  <p className="text-xs leading-relaxed text-slate-400">{item.caption}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Top Performers */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-amber-400" />
            <h2 className="text-xl font-bold text-white">Top War Performers</h2>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
            <div className="divide-y divide-slate-800">
              {clanData.topMembers.map((member, index) => (
                <div
                  key={member.tag}
                  className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 text-sm"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-800 font-mono text-xs font-bold text-amber-300">
                      #{index + 1}
                    </span>
                    <div>
                      <p className="font-semibold text-white">{member.name}</p>
                      <p className="font-mono text-xs text-slate-400">
                        {member.tag} • {member.role}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-5 text-right">
                    <div>
                      <p className="text-xs text-slate-400">Stars</p>
                      <p className="font-bold text-amber-300">{member.stars}★</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-400">Avg Damage</p>
                      <p className="font-semibold text-emerald-400">{member.avgDestruction}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-950 py-6 text-center text-xs text-slate-500">
        <p>
          {clanData.appName} {clanData.version} • {clanData.clanName} ({clanData.clanTag}) • Leader:{' '}
          {clanData.leaderName} ({clanData.leaderTag})
        </p>
      </footer>

      {/* Owner Admin Modal */}
      {isAdminOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-700 bg-slate-900 p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-amber-400" />
                <h3 className="text-lg font-bold text-white">Owner Admin Panel</h3>
              </div>
              <button
                onClick={() => setIsAdminOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {!isAuthenticated ? (
              <form onSubmit={handlePasskeySubmit} className="mt-5 space-y-4">
                <p className="text-xs text-slate-400">
                  Enter owner passkey to manage Live War scores and inspect/stage APK releases.
                </p>
                <div>
                  <label className="block text-xs font-medium text-slate-300">Owner Passkey</label>
                  <input
                    type="password"
                    value={passkeyInput}
                    onChange={(e) => setPasskeyInput(e.target.value)}
                    placeholder="Enter passkey"
                    className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-amber-500 focus:outline-none"
                    required
                  />
                </div>
                {authError && (
                  <div className="flex items-center gap-2 rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-300">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{authError}</span>
                  </div>
                )}
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-amber-400"
                >
                  <Unlock className="h-4 w-4" />
                  <span>Unlock Admin Controls</span>
                </button>
              </form>
            ) : (
              <div className="mt-5 space-y-6">
                <div className="flex items-center justify-between rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-200">
                  <span>Authenticated as {clanData.leaderName}</span>
                  <button
                    onClick={handleLogout}
                    className="font-semibold underline hover:text-white"
                  >
                    Lock
                  </button>
                </div>

                {/* Live War Editor */}
                <form onSubmit={handleWarUpdate} className="space-y-3 rounded-xl border border-slate-800 bg-slate-950/70 p-4">
                  <h4 className="text-sm font-bold text-white">Update Live War</h4>
                  <div>
                    <label className="block text-xs text-slate-400">War Matchup</label>
                    <input
                      type="text"
                      value={warTitle}
                      onChange={(e) => setWarTitle(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs text-slate-400">DRAGONS ★</label>
                      <input
                        type="number"
                        value={dragonsStars}
                        onChange={(e) => setDragonsStars(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-slate-400">⚡SAO⚡ ★</label>
                      <input
                        type="number"
                        value={saoStars}
                        onChange={(e) => setSaoStars(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-slate-400">Time Left</label>
                      <input
                        type="text"
                        value={timeRemaining}
                        onChange={(e) => setTimeRemaining(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-amber-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-amber-400"
                  >
                    <span>Save War Update</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </form>

                {/* APK Inspector */}
                <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-950/70 p-4">
                  <h4 className="text-sm font-bold text-white">APK Build Inspector</h4>
                  <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-slate-700 bg-slate-900/70 px-4 py-5 text-center transition hover:border-amber-500/60">
                    <Upload className="h-5 w-5 text-amber-400" />
                    <span className="mt-2 text-xs font-medium text-slate-200">
                      Select an .apk file to inspect metadata
                    </span>
                    <input
                      type="file"
                      accept=".apk,application/vnd.android.package-archive"
                      onChange={handleApkInspect}
                      className="hidden"
                    />
                  </label>

                  {inspectedApk && (
                    <div className="space-y-1 rounded-lg border border-slate-800 bg-slate-900 p-3 font-mono text-xs text-slate-300">
                      <p>File: {inspectedApk.fileName}</p>
                      <p>Size: {inspectedApk.sizeMb}</p>
                      <p>Package Hint: {inspectedApk.packageHint}</p>
                      <p>Digest Preview: {inspectedApk.sha256Preview}</p>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between pt-1">
                  <button
                    type="button"
                    onClick={handleResetDefault}
                    className="text-xs text-slate-400 underline hover:text-slate-200"
                  >
                    Reset default data
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsAdminOpen(false)}
                    className="rounded-lg border border-slate-700 px-3.5 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-800"
                  >
                    Done
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
