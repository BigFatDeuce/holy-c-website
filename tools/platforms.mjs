// Platforms guessed from a release's file names, shared by auto-add.mjs and sync-releases.mjs.
const ORDER = ['Browser', 'Windows', 'Linux', 'macOS', 'Android'];

export function platformsOf(assets, homepage) {
  const n = assets.map((a) => a.name.toLowerCase()).join(' ');
  const out = [];
  if (homepage) out.push('Browser');
  if (/\.exe|\.msi|windows|win64|win-x64|_x64-setup/.test(n)) out.push('Windows');
  if (/\.appimage|\.deb|\.rpm|linux/.test(n)) out.push('Linux');
  if (/\.dmg|macos|darwin|osx/.test(n)) out.push('macOS');
  if (/\.apk|\.aab|android/.test(n)) out.push('Android');
  return out;
}

// Adds the detected platforms a project does not list yet, in ORDER; never removes or renames one
// ("Windows 10/11", "Android TV" and other hand-written labels stay as they are).
const rank = (label) => { const i = ORDER.findIndex((o) => label.startsWith(o)); return i < 0 ? ORDER.length : i; };
export function addPlatforms(list, detected) {
  const out = [...list];
  for (const p of detected) {
    if (out.some((l) => l.startsWith(p))) continue;
    const at = out.findIndex((l) => rank(l) > rank(p));
    out.splice(at < 0 ? out.length : at, 0, p);
  }
  return out;
}
