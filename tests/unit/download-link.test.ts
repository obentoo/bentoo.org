// Every themed home page links to the download page, beside the privacy link.
import { readdirSync, readFileSync } from 'node:fs';
import { describe, it, expect } from 'vitest';

const DIR = 'src/components/variants';
const variants = readdirSync(DIR).filter((f) => f.endsWith('.astro'));

describe('download link on the themed home pages', () => {
  it('covers all 21 variants', () => expect(variants).toHaveLength(21));

  it.each(variants)('%s links to /download/ in its own locale', (file) => {
    const source = readFileSync(`${DIR}/${file}`, 'utf8');
    expect(source).toContain("const downloadHref = localizedPath('/download/', lang);");
    expect(source).toContain('<a href={downloadHref}>{strings.downloadTitle}</a>');
  });
});
