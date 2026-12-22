// The newest Bentoo release, read from the public bucket while the site builds.
// Shidashi's `release upload` writes releases/index.json (schema 1, newest
// first) and SHA256SUMS; this module only reads them. Any problem fails the
// build: the deployed page then keeps the last good release, never a broken one.
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { z } from 'astro/zod';

const DEFAULT_ORIGIN = 'https://downloads.obentoo.org';
const FETCH_TIMEOUT_MS = 20_000;

/** Fingerprint of the Bentoo Release Signing Key. Written here, not read from
 * the bucket, so that a tampered bucket cannot vouch for its own key. */
export const RELEASE_KEY_FINGERPRINT = '16FE19558E64E6A48EF85803C06A65916B945E2F'; // public key fingerprint, gitleaks:allow
export const RELEASE_KEY_FILE = 'bentoo-release-key.asc';

export const FLAVORS = ['minimal', 'kde', 'gnome', 'wm'] as const;
export type Flavor = (typeof FLAVORS)[number];

const ISO_NAME = /^bentoo-(\d{4}\.\d{2}\.\d{2})-([a-z]+)-(systemd|openrc)-([a-z0-9]+)\.iso$/;

const indexSchema = z.object({
  schema: z.literal(1),
  releases: z
    .array(
      z.object({
        date: z.string().regex(/^\d{4}\.\d{2}\.\d{2}$/),
        isos: z.array(z.string().regex(ISO_NAME)).min(1),
      }),
    )
    .min(1),
});

export interface Iso {
  file: string;
  url: string;
  flavor: Flavor;
  init: string;
  arch: string;
  bytes: number;
  sha256: string;
}

export interface Release {
  /** `YYYY.MM.DD`, as in the file names. */
  version: string;
  /** Base URL of the release's files, with a trailing slash. */
  baseUrl: string;
  isos: Iso[];
}

/** Where objects of the bucket come from: the network, or the test fixtures. */
export interface ReleaseSource {
  text(key: string): Promise<string>;
  size(key: string): Promise<number>;
}

/** Public origin of the bucket; `RELEASES_ORIGIN` overrides it. No trailing slash. */
export function releasesOrigin(): string {
  return (process.env.RELEASES_ORIGIN || DEFAULT_ORIGIN).replace(/\/$/, '');
}

function httpSource(origin: string): ReleaseSource {
  const request = async (key: string, method: 'GET' | 'HEAD'): Promise<Response> => {
    const url = `${origin}/${key}`;
    let res: Response;
    try {
      res = await fetch(url, { method, signal: AbortSignal.timeout(FETCH_TIMEOUT_MS) });
    } catch (err) {
      throw new Error(`releases: ${method} ${url} failed`, { cause: err });
    }
    if (!res.ok) throw new Error(`releases: ${method} ${url} answered ${res.status}`);
    return res;
  };
  return {
    text: async (key) => (await request(key, 'GET')).text(),
    size: async (key) => Number((await request(key, 'HEAD')).headers.get('content-length')),
  };
}

/** Fixture source: the bucket's layout on disk, sizes in `sizes.json`. */
function dirSource(dir: string): ReleaseSource {
  return {
    text: (key) => readFile(path.join(dir, key), 'utf8'),
    size: async (key) => {
      const sizes = JSON.parse(await readFile(path.join(dir, 'sizes.json'), 'utf8')) as Record<string, number>;
      return sizes[path.basename(key)] ?? Number.NaN;
    },
  };
}

/**
 * `RELEASES_DIR` replaces the bucket with a directory under the same rule as
 * `NOTICES_DIR` (src/content.config.ts): ignored in a production build unless
 * the Playwright webServer also sets `NOTICES_INTEGRATION_BUILD=true`.
 */
export function releaseSource(): ReleaseSource {
  const dir = process.env.RELEASES_DIR;
  const production = process.env.PUBLIC_IS_PRODUCTION === 'true' || process.env.CF_PAGES_BRANCH === 'main';
  if (dir && (!production || process.env.NOTICES_INTEGRATION_BUILD === 'true')) return dirSource(dir);
  return httpSource(releasesOrigin());
}

/** `file name -> sha256` of a SHA256SUMS file. */
export function parseSums(text: string): Map<string, string> {
  const sums = new Map<string, string>();
  for (const line of text.split('\n')) {
    const m = /^([0-9a-f]{64}) [ *](\S+)$/.exec(line);
    if (m) sums.set(m[2], m[1]);
  }
  return sums;
}

export async function readLatestRelease(source: ReleaseSource, origin: string): Promise<Release> {
  const index = indexSchema.parse(JSON.parse(await source.text('releases/index.json')));
  const { date, isos } = index.releases.reduce((a, b) => (b.date > a.date ? b : a));
  const prefix = `releases/${date}/`;
  const sums = parseSums(await source.text(`${prefix}SHA256SUMS`));

  const read = async (file: string): Promise<Iso> => {
    const [, isoDate, flavor, init, arch] = ISO_NAME.exec(file) as RegExpExecArray;
    if (isoDate !== date) throw new Error(`releases: ${file} is listed under ${date}`);
    if (!(FLAVORS as readonly string[]).includes(flavor)) {
      throw new Error(`releases: ${file}: unknown flavor "${flavor}"; add it to FLAVORS and the i18n strings`);
    }
    const sha256 = sums.get(file);
    if (!sha256) throw new Error(`releases: ${prefix}SHA256SUMS has no entry for ${file}`);
    const bytes = await source.size(prefix + file);
    if (!Number.isSafeInteger(bytes) || bytes <= 0) throw new Error(`releases: ${file} has no usable size: ${bytes}`);
    return { file, url: `${origin}/${prefix}${file}`, flavor: flavor as Flavor, init, arch, bytes, sha256 };
  };

  const order = (iso: Iso): number => FLAVORS.indexOf(iso.flavor);
  return {
    version: date,
    baseUrl: `${origin}/${prefix}`,
    isos: (await Promise.all(isos.map(read))).sort((a, b) => order(a) - order(b) || a.file.localeCompare(b.file)),
  };
}

let latest: Promise<Release> | undefined;

/** The newest release, read once per build and shared by every locale's page. */
export function loadLatestRelease(): Promise<Release> {
  latest ??= readLatestRelease(releaseSource(), releasesOrigin());
  return latest;
}

/** Size in decimal gigabytes with the locale's separator, e.g. "5.1 GB". */
export function formatSize(bytes: number, locale: string): string {
  return `${new Intl.NumberFormat(locale, { maximumFractionDigits: 1, minimumFractionDigits: 1 }).format(bytes / 1e9)} GB`;
}
