export type SourceId = 'youtube' | 'podcast' | 'casabona' | 'streamlined' | 'note' | 'photo';

export interface Source {
  id: SourceId;
  label: string;
  color: string;
  /** Text color on light and dark backgrounds. */
  ink: [light: string, dark: string];
  /** SVG shapes on a 24×24 grid. */
  icon: string;
  /** External feed URL. Native sources (notes, photos) have none. */
  feed?: string;
  kind?: 'atom' | 'rss';
}

export const YOUTUBE_CHANNEL_ID = 'UCCtkGL8t8FBb9FJl9TQcXRA'; // @streamlinedsolopreneur

export const sources: Record<SourceId, Source> = {
  youtube: {
    id: 'youtube',
    label: 'YouTube',
    color: '#FF0000', // confirm against brand.youtube
    ink: ['#D60000', '#FF6B6B'], icon: '<path d="M9 7v10l8-5z" fill="currentColor"/>',
    feed: `https://www.youtube.com/feeds/videos.xml?channel_id=${YOUTUBE_CHANNEL_ID}`,
  },
  podcast: {
    id: 'podcast',
    label: 'Podcast',
    color: '#687C87',
    ink: ['#566974', '#A9BCC6'], icon: '<rect x="9" y="3.5" width="6" height="10.5" rx="3"/><path d="M6 11.5a6 6 0 0 0 12 0M12 17.5v3"/>',
    feed: 'https://streamlined.fm/feed/podcast',
  },
  casabona: {
    id: 'casabona',
    label: 'casabona.org',
    color: '#082C45',
    ink: ['#082C45', '#9CC7E6'], icon: '<path d="M7 3.5h7l4 4v13H7zM10 11h5M10 14.5h5"/>',
    feed: 'https://casabona.org/feed.xml',
  },
  streamlined: {
    id: 'streamlined',
    label: 'Streamlined',
    color: '#F7D677',
    ink: ['#806000', '#F7D677'], icon: '<path d="M4 7h16M4 12h11M4 17h6"/>',
    feed: 'https://streamlined.fm/category/articles/feed',
  },
  note: { id: 'note', label: 'Note', color: '#B5462E', ink: ['#B5462E', '#EB8A73'], icon: '<path d="M4.5 5h15v11h-8l-4 3.5V16h-3z"/>' },
  photo: { id: 'photo', label: 'Photo', color: '#5C8A3A', ink: ['#4B7430', '#9CCB78'], icon: '<rect x="3.5" y="5" width="17" height="14" rx="2"/><circle cx="9" cy="10" r="1.5"/><path d="m4 17 5-4 3 2.5 4-4 4.5 4"/>' },
};

/** Black or white label text, whichever contrasts better (WCAG relative luminance). */
export function labelTextColor(hex: string): '#000' | '#fff' {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) =>
    c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4,
  );
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return lum > 0.4 ? '#000' : '#fff';
}

/** Podcast subscribe buttons, from https://streamlined.fm/podcast/ */
export const podcastLinks = [
  { name: 'Apple Podcasts', url: 'https://podcasts.apple.com/us/podcast/how-i-built-it-case-studies-coaching-for-creators-and/id1139480348' },
  { name: 'Spotify', url: 'https://open.spotify.com/show/2UqiXrltmIZSINbfTJwcLp' },
  { name: 'YouTube', url: 'https://www.youtube.com/playlist?list=PLBDzkPlPsdHlRhNlc1xTzM_l1c43aFT_9' },
  { name: 'RSS', url: 'https://streamlined.fm/feed/podcast' },
];

export const SITE_TITLE = 'The Feed by Joe Casabona';
export const PAGE_SIZE = 20;
export const TIMEZONE = 'America/New_York';
