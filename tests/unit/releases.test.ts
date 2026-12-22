// The download page's data: the newest release of the public bucket.
import { describe, it, expect, afterEach, vi } from 'vitest';
import {
  formatSize,
  parseSums,
  readLatestRelease,
  releaseSource,
  releasesOrigin,
  type ReleaseSource,
} from '~/utils/releases';

const ORIGIN = 'https://downloads.example';
const KDE = 'bentoo-2026.10.11-kde-systemd-v3.iso';
const MINIMAL = 'bentoo-2026.10.11-minimal-systemd-v3.iso';

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

function source(over: { index?: unknown; sums?: string; size?: number } = {}): ReleaseSource {
  const index = over.index ?? {
    schema: 1,
    releases: [
      { date: '2026.10.04', isos: ['bentoo-2026.10.04-minimal-systemd-v3.iso'] },
      { date: '2026.10.11', isos: [KDE, MINIMAL] },
    ],
  };
  const sums = over.sums ?? `${'a'.repeat(64)}  ${KDE}\n${'b'.repeat(64)}  ${MINIMAL}\n`;
  return {
    text: async (key) => (key === 'releases/index.json' ? JSON.stringify(index) : sums),
    size: async () => over.size ?? 5_054_502_912,
  };
}

describe('readLatestRelease', () => {
  it('takes the newest date whatever the order, minimal first, with url, size and hash', async () => {
    const r = await readLatestRelease(source(), ORIGIN);
    expect(r.version).toBe('2026.10.11');
    expect(r.baseUrl).toBe(`${ORIGIN}/releases/2026.10.11/`);
    expect(r.isos.map((i) => i.flavor)).toEqual(['minimal', 'kde']);
    expect(r.isos[1]).toEqual({
      file: KDE,
      url: `${ORIGIN}/releases/2026.10.11/${KDE}`,
      flavor: 'kde',
      init: 'systemd',
      arch: 'v3',
      bytes: 5_054_502_912,
      sha256: 'a'.repeat(64),
    });
  });

  const release = (iso: string) => ({ schema: 1, releases: [{ date: '2026.10.11', isos: [iso] }] });
  it.each([
    ['an unknown schema', { index: { ...release(KDE), schema: 2 } }, /schema/],
    ['no release', { index: { schema: 1, releases: [] } }, /releases/],
    ['a name that is not an ISO of ours', { index: release('../evil.iso') }, /isos/],
    ['an ISO of another date', { index: release('bentoo-2026.10.04-kde-systemd-v3.iso') }, /listed under/],
    ['an unknown flavor', { index: release('bentoo-2026.10.11-xfce-systemd-v3.iso') }, /unknown flavor "xfce"/],
    ['an ISO without a checksum', { sums: '' }, /no entry for/],
    ['a missing size', { size: 0 }, /no usable size/],
  ])('fails on %s', async (_name, over, message) => {
    await expect(readLatestRelease(source(over), ORIGIN)).rejects.toThrow(message);
  });
});

describe('releaseSource', () => {
  it('reads the bucket at downloads.obentoo.org by default', async () => {
    vi.stubEnv('RELEASES_ORIGIN', '');
    vi.stubEnv('RELEASES_DIR', '');
    const fetched = vi.fn(async () => new Response('ok'));
    vi.stubGlobal('fetch', fetched);
    expect(releasesOrigin()).toBe('https://downloads.obentoo.org');
    await releaseSource().text('releases/index.json');
    expect(fetched).toHaveBeenCalledWith('https://downloads.obentoo.org/releases/index.json', expect.anything());
  });

  it('fails on an HTTP error, naming the URL', async () => {
    vi.stubEnv('RELEASES_DIR', '');
    vi.stubEnv('RELEASES_ORIGIN', `${ORIGIN}/`);
    vi.stubGlobal('fetch', vi.fn(async () => new Response('', { status: 404 })));
    await expect(releaseSource().size('releases/x.iso')).rejects.toThrow(`HEAD ${ORIGIN}/releases/x.iso answered 404`);
  });

  it('ignores RELEASES_DIR in a production build, unless it is the integration build', async () => {
    const fetched = vi.fn(async () => new Response('from the bucket'));
    vi.stubGlobal('fetch', fetched);
    vi.stubEnv('RELEASES_DIR', 'tests/fixtures/releases');
    vi.stubEnv('PUBLIC_IS_PRODUCTION', 'true');
    vi.stubEnv('NOTICES_INTEGRATION_BUILD', '');
    expect(await releaseSource().text('releases/index.json')).toBe('from the bucket');
    vi.stubEnv('NOTICES_INTEGRATION_BUILD', 'true');
    const r = await readLatestRelease(releaseSource(), ORIGIN);
    expect(r.version).toBe('2026.10.11');
    expect(fetched).toHaveBeenCalledTimes(1);
  });
});

it('parseSums reads text and binary entries and skips anything else', () => {
  const sums = parseSums(`${'a'.repeat(64)}  one.iso\n${'b'.repeat(64)} *two.iso\n# comment\nshort  x\n`);
  expect([...sums.keys()]).toEqual(['one.iso', 'two.iso']);
});

it('formatSize uses the locale separator', () => {
  expect(formatSize(5_054_502_912, 'en')).toBe('5.1 GB');
  expect(formatSize(5_054_502_912, 'pt-BR')).toBe('5,1 GB');
});
