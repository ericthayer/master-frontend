import type { Feature } from '../types.js';
import { components2025 } from './2025-components.js';
import { interactions2025 } from './2025-interactions.js';
import { ergonomics2025 } from './2025-ergonomics.js';
import { ui2026 } from './2026-ui.js';
import { interactions2026 } from './2026-interactions.js';
import { layout2026 } from './2026-layout.js';
import { productivity2026 } from './2026-productivity.js';
import { nextgen2026 } from './2026-nextgen.js';

export const features: readonly Feature[] = [
  ...components2025,
  ...interactions2025,
  ...ergonomics2025,
  ...ui2026,
  ...interactions2026,
  ...layout2026,
  ...productivity2026,
  ...nextgen2026,
];
