// The three hand-drawn scenes, easiest first: 8, 10, then 12 differences.
import { drawMarket, MARKET_DIFFS } from './draw-market.js';
import { drawHarbor, HARBOR_DIFFS } from './draw-harbor.js';
import { drawForest, FOREST_DIFFS } from './draw-forest.js';

export const PANEL_W = 596;
export const PANEL_H = 468;

export const SCENES = [
  {
    id: 'market',
    name: 'Moonlit Market',
    tagline: 'Lanterns, stalls and one sneaky orange',
    seconds: 150,
    draw: drawMarket,
    diffs: MARKET_DIFFS,
  },
  {
    id: 'harbor',
    name: 'Harbor Dawn',
    tagline: 'Boats, a lighthouse and a missing gull',
    seconds: 180,
    draw: drawHarbor,
    diffs: HARBOR_DIFFS,
  },
  {
    id: 'forest',
    name: 'Firefly Observatory',
    tagline: 'A picnic under the stars, twelve secrets deep',
    seconds: 210,
    draw: drawForest,
    diffs: FOREST_DIFFS,
  },
];
