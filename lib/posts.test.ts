import { describe, expect, it } from 'vitest';
import { isLivePost, isScheduled, livePosts } from './posts';

const now = new Date(2026, 11, 10, 9, 0); // 10 Dec 2026, local

describe('scheduled posts', () => {
  it('holds a published post back until its date', () => {
    expect(isScheduled({ published: true, date: 'Dec 11, 2026' }, now)).toBe(true);
    expect(isLivePost({ published: true, date: 'Dec 11, 2026' }, now)).toBe(false);
  });

  it('releases it on the day', () => {
    expect(isLivePost({ published: true, date: 'Dec 10, 2026' }, now)).toBe(true);
    expect(isLivePost({ published: true, date: '2026-12-09' }, now)).toBe(true);
  });

  it('leaves undated and unparseable dates alone', () => {
    expect(isLivePost({ published: true, date: '' }, now)).toBe(true);
    expect(isLivePost({ published: true, date: 'soon' }, now)).toBe(true);
  });

  it('never publishes a draft because of its date', () => {
    expect(isLivePost({ published: false, date: 'Jan 1, 2020' }, now)).toBe(false);
  });

  it('keeps scheduled posts out of the listing', () => {
    const data = {
      blogs: [
        { id: 'a', slug: 'a', published: true, date: 'Dec 1, 2026' },
        { id: 'b', slug: 'b', published: true, date: '2099-01-01' },
      ],
    } as any;
    expect(livePosts(data).map((post) => post.slug)).toEqual(['a']);
  });
});
