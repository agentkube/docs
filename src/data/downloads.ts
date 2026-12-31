/** Change this when a new version is released. */
const version = '0.0.12';
const base = `https://github.com/agentkube/agentkube/releases/download/v${version}`;

export const downloads = {
  mac: [
    { label: 'Apple silicon (DMG)', url: `${base}/Agentkube_${version}_aarch64.dmg` },
    { label: 'Intel (DMG)', url: `${base}/Agentkube_${version}_x64.dmg` },
  ],
  windows: [
    { label: '64-bit (EXE)', url: `${base}/Agentkube_${version}_x64-setup.exe` },
    { label: '32-bit (EXE)', url: `${base}/Agentkube_${version}_x86-setup.exe` },
  ],
  linux: [
    { label: 'x64 (DEB)', url: `${base}/Agentkube_${version}_amd64.deb` },
    { label: 'ARM64 (DEB)', url: `${base}/Agentkube_${version}_arm64.deb` },
    { label: 'x64 (RPM)', url: `${base}/Agentkube-${version}-1.x86_64.rpm` },
    { label: 'ARM64 (RPM)', url: `${base}/Agentkube-${version}-1.aarch64.rpm` },
  ],
};
