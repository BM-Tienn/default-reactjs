import { lazyLoad } from 'utils/loadable';

export const ThemeToggle = lazyLoad(
  () => import('./index'),
  module => module.ThemeToggle,
);
