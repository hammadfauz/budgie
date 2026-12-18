import { describe, expect, it } from 'vitest';
import { getUrl } from './getUrl';

describe('getUrl', () => {
  it('prefixes a path with the GitHub Pages project path', () => {
    expect(getUrl('/')).toBe('/budgie/');
    expect(getUrl('/icons/icon-192x192.png')).toBe('/budgie/icons/icon-192x192.png');
  });
});
