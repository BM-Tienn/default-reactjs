import { createGlobalStyle } from 'styled-components';

/* istanbul ignore next */
export const CustomStyle = createGlobalStyle<{
  primaryColor?: string;
}>`
  :root {
    /* Primary theme color */
    --color-theme: ${props => props.primaryColor || '#0c64ff'};
    --color-theme-hover: ${props =>
      props.primaryColor ? `${props.primaryColor}cc` : '#0c64ffcc'};
    
    /* Semantic colors - theme independent */
    --color-success: #52c41a;
    --color-warning: #f0c330;
    --color-error: #ff4d4f;
    --color-info: #1890ff;
    
    /* Status colors */
    --color-green: #2ec26a;
    --color-blue: #007aff;
    --color-yellow: #f0c330;
    --color-red: #e54d42;
    --color-lightgreen: rgba(180, 254, 210, 1);
    
    /* Typography scale */
    --fontSize-h1: 32px;
    --fontSize-h2: 28px;
    --fontSize-h3: 24px;
    --fontSize-h4: 20px;
    --fontSize-h5: 16px;
    --fontSize-body: 14px;
    --fontSize-small: 12px;
    --fontSize-xs: 10px;
    
    /* Spacing scale */
    --spacing-xs: 4px;
    --spacing-sm: 8px;
    --spacing-md: 16px;
    --spacing-lg: 24px;
    --spacing-xl: 32px;
    --spacing-xxl: 48px;
    
    /* Border radius */
    --border-radius-sm: 4px;
    --border-radius-md: 8px;
    --border-radius-lg: 12px;
    --border-radius-xl: 16px;
    
    /* Transitions */
    --transition-fast: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
    --transition-smooth: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    --transition-slow: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
    --transition-bounce: all 0.5s cubic-bezier(0.04, 1, 0.6, 0.97);
    
    /* Z-index scale */
    --z-index-dropdown: 1000;
    --z-index-sticky: 1020;
    --z-index-fixed: 1030;
    --z-index-modal-backdrop: 1040;
    --z-index-modal: 1050;
    --z-index-popover: 1060;
    --z-index-tooltip: 1070;
    --z-index-toast: 1080;
    
    /* Shadows */
    --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
    --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
    --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
    --shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
  }
  
  /* Theme-specific colors using data attribute */
  [data-theme="dark"] {
    /* Background colors */
    --color-bg-primary: #191919;
    --color-bg-secondary: #222222;
    --color-bg-tertiary: #2a2a2a;
    --color-bg-elevated: #1f1f1f;
    --color-bg-overlay: rgba(0, 0, 0, 0.75);
    
    /* Text colors */
    --color-text-primary: #ffffff;
    --color-text-secondary: rgba(255, 255, 255, 0.88);
    --color-text-tertiary: rgba(255, 255, 255, 0.65);
    --color-text-quaternary: rgba(255, 255, 255, 0.45);
    --color-text-disabled: rgba(255, 255, 255, 0.25);
    
    /* Border colors */
    --color-border-primary: rgba(255, 255, 255, 0.2);
    --color-border-secondary: rgba(255, 255, 255, 0.12);
    --color-border-tertiary: rgba(255, 255, 255, 0.08);
    
    /* Surface colors */
    --color-surface-hover: rgba(255, 255, 255, 0.05);
    --color-surface-active: rgba(255, 255, 255, 0.1);
    --color-surface-selected: rgba(255, 255, 255, 0.15);
    
    /* Legacy colors */
    --color-smoke: #969fa7;
    --color-dark: #212121;
    --color-dark-2: #393839;
    --color-dark-3: #191919;
    --color-light: #e3e8ee;
    --color-white: #fff;
    --color-gray: rgba(132, 142, 151, 1);
    --color-gray-2: rgba(255, 255, 255, 0.1);
    --color-gray-3: rgba(255, 255, 255, 0.2);
  }
  
  [data-theme="light"] {
    /* Background colors */
    --color-bg-primary: #ffffff;
    --color-bg-secondary: #f5f5f5;
    --color-bg-tertiary: #fafafa;
    --color-bg-elevated: #ffffff;
    --color-bg-overlay: rgba(0, 0, 0, 0.45);
    
    /* Text colors */
    --color-text-primary: #262626;
    --color-text-secondary: rgba(0, 0, 0, 0.88);
    --color-text-tertiary: rgba(0, 0, 0, 0.65);
    --color-text-quaternary: rgba(0, 0, 0, 0.45);
    --color-text-disabled: rgba(0, 0, 0, 0.25);
    
    /* Border colors */
    --color-border-primary: #d9d9d9;
    --color-border-secondary: #f0f0f0;
    --color-border-tertiary: #fafafa;
    
    /* Surface colors */
    --color-surface-hover: rgba(0, 0, 0, 0.04);
    --color-surface-active: rgba(0, 0, 0, 0.06);
    --color-surface-selected: rgba(0, 0, 0, 0.08);
    
    /* Legacy colors */
    --color-smoke: #969fa7;
    --color-dark: #212121;
    --color-dark-2: #393839;
    --color-dark-3: #191919;
    --color-light: #e3e8ee;
    --color-white: #fff;
    --color-gray: rgba(132, 142, 151, 1);
    --color-gray-2: rgba(0, 0, 0, 0.04);
    --color-gray-3: rgba(0, 0, 0, 0.06);
  }
`;
