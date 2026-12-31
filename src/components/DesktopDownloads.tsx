export const version = 'v0.0.4';
const root = `https://dl.rera21.com/releases/${version}/RERA21-${version}-`;
export const packages = [
  { os: 'Windows', arch: 'x64', file: 'windows-x64.zip' },
  { os: 'macOS', arch: 'Apple Silicon', file: 'macos-arm64.dmg' },
  { os: 'macOS', arch: 'Intel', file: 'macos-x64.dmg' },
  { os: 'Linux', arch: 'x64', file: 'linux-x64.tar.gz' },
].map(({ os, arch, file }) => ({ os, arch, url: root + file }));

export default function DesktopDownloads() {
  return (
    <div className="mx-auto grid max-w-3xl gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {packages.map(({ os, arch, url }) => (
        <a key={url} href={url} download
          className="flex min-h-16 flex-col items-center justify-center bg-[#ff9408] px-3 py-2 text-[#172332] transition-colors hover:bg-[#ffb444] focus-visible:outline-2 focus-visible:outline-offset-4">
          <strong className="text-lg">{os}</strong>
          <span className="text-sm">{arch}</span>
        </a>
      ))}
    </div>
  );
}
