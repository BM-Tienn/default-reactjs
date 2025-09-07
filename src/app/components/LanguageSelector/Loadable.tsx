/**
 *
 * Asynchronously loads the component for LanguageSelector
 *
 */
import { lazyLoad } from 'utils/loadable';

export const LanguageSelector = lazyLoad(
  () => import('./index'),
  module => module.LanguageSelector,
);
