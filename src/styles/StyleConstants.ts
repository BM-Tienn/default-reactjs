import { theme } from 'antd';
import { ThemeMode } from '../contexts/ThemeContext';

export enum StyleConstants {
  NAV_BAR_HEIGHT = '4rem',
}

// Theme tokens that change based on light/dark mode
const getThemeTokens = (themeMode: ThemeMode) => {
  const isDark = themeMode === 'dark';

  return {
    wireframe: false,
    sizeStep: 4,
    colorText: isDark ? '#ffffff' : '#000000',
    colorTextSecondary: isDark
      ? 'rgba(255, 255, 255, 0.88)'
      : 'rgba(0, 0, 0, 0.88)',
    colorTextTertiary: isDark
      ? 'rgba(255, 255, 255, 0.65)'
      : 'rgba(0, 0, 0, 0.65)',
    colorBgBase: isDark ? '#000000' : '#ffffff',
    colorBgContainer: isDark ? '#141414' : '#ffffff',
    colorBgElevated: isDark ? '#1f1f1f' : '#ffffff',
    colorBgLayout: isDark ? '#000000' : '#f5f5f5',
    colorBorder: isDark ? '#424242' : '#d9d9d9',
    colorBorderSecondary: isDark ? '#303030' : '#f0f0f0',
    colorFill: isDark ? 'rgba(255, 255, 255, 0.18)' : 'rgba(0, 0, 0, 0.15)',
    colorFillSecondary: isDark
      ? 'rgba(255, 255, 255, 0.12)'
      : 'rgba(0, 0, 0, 0.06)',
    colorFillTertiary: isDark
      ? 'rgba(255, 255, 255, 0.08)'
      : 'rgba(0, 0, 0, 0.04)',
    colorFillQuaternary: isDark
      ? 'rgba(255, 255, 255, 0.04)'
      : 'rgba(0, 0, 0, 0.02)',
    colorWarning: '#f0c330',
    colorSuccess: isDark ? '#b4fed2' : '#52c41a',
    colorPrimary: '#0c64ff',
    colorInfo: '#0c64ff',
    colorError: isDark ? '#ff7875' : '#ff4d4f',
    fontSize: 12,
    sizeUnit: 4,
    borderRadius: 8,
    boxShadow: isDark
      ? '0 6px 16px 0 rgba(0, 0, 0, 0.08), 0 3px 6px -4px rgba(0, 0, 0, 0.12), 0 9px 28px 8px rgba(0, 0, 0, 0.05)'
      : '0 6px 16px 0 rgba(0, 0, 0, 0.08), 0 3px 6px -4px rgba(0, 0, 0, 0.12), 0 9px 28px 8px rgba(0, 0, 0, 0.05)',
  };
};

// Component-specific theme configurations
const getComponentConfig = (themeMode: ThemeMode) => {
  const isDark = themeMode === 'dark';

  return {
    Button: {
      contentFontSize: 12,
      paddingInline: 8,
      colorBgContainer: isDark ? 'rgba(255, 255, 255, 0.08)' : '#ffffff',
      colorBorder: isDark ? 'rgba(255, 255, 255, 0.2)' : '#d9d9d9',
    },
    Input: {
      activeBorderColor: isDark ? 'rgb(255,255,255)' : '#1890ff',
      hoverBorderColor: isDark ? 'rgba(255,255,255,0.5)' : '#40a9ff',
      inputFontSize: 12,
      lineType: 'solid',
      colorBgContainer: isDark ? 'rgba(0,0,0,0.1)' : '#ffffff',
      colorBorder: isDark ? 'rgba(255,255,255,0.2)' : '#d9d9d9',
      motionDurationMid: '0s',
      motionDurationSlow: '0s',
    },
    InputNumber: {
      controlHeight: 32,
      activeBorderColor: isDark ? 'rgb(255,255,255)' : '#1890ff',
      hoverBorderColor: isDark ? 'rgba(255,255,255,0.5)' : '#40a9ff',
      filledHandleBg: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.04)',
      handleBg: isDark ? 'rgba(255,255,255,0.1)' : '#ffffff',
      handleHoverColor: isDark ? 'rgb(255,255,255)' : '#1890ff',
    },
    Select: {
      colorBgContainer: isDark ? 'rgba(0,0,0,0.1)' : '#ffffff',
      colorBorder: isDark ? 'rgba(255,255,255,0.2)' : '#d9d9d9',
      colorPrimaryHover: isDark ? 'rgba(255,255,255,0.5)' : '#40a9ff',
      colorPrimary: isDark ? 'rgb(255,255,255)' : '#1890ff',
      motionDurationMid: '0s',
      motionDurationSlow: '0s',
      optionSelectedBg: isDark ? 'rgb(12,100,255)' : '#e6f7ff',
      selectorBg: isDark ? 'rgba(0,0,0,0.1)' : '#ffffff',
    },
    Card: {
      colorBgContainer: isDark ? '#141414' : '#ffffff',
      colorBorderSecondary: isDark ? '#424242' : '#f0f0f0',
      colorTextHeading: isDark ? '#ffffff' : 'rgba(0, 0, 0, 0.88)',
      colorTextDescription: isDark
        ? 'rgba(255, 255, 255, 0.65)'
        : 'rgba(0, 0, 0, 0.65)',
    },
    Collapse: {
      headerPadding: '12px 12px',
      contentPadding: '8px 8px',
      colorBgContainer: isDark ? '#1f1f1f' : '#fafafa',
      colorBorder: isDark ? '#424242' : '#d9d9d9',
    },
    Switch: {
      handleSize: 24,
      trackHeight: 32,
      trackPadding: 4,
      innerMaxMargin: 32,
      innerMinMargin: 16,
      trackMinWidth: 48,
      colorPrimary: '#0c64ff',
      trackBg: isDark ? 'rgba(255, 255, 255, 0.25)' : 'rgba(0, 0, 0, 0.25)',
    },
    Radio: {
      buttonSolidCheckedBg: isDark ? 'rgb(255,255,255)' : '#1890ff',
      buttonSolidCheckedColor: isDark ? 'rgb(51,51,51)' : '#ffffff',
      buttonColor: isDark ? 'rgba(255,255,255,0.5)' : 'rgba(0, 0, 0, 0.65)',
      buttonSolidCheckedHoverBg: isDark ? 'rgb(255,255,255)' : '#40a9ff',
      colorPrimary: isDark ? 'rgb(255,255,255)' : '#1890ff',
      buttonPaddingInline: 8,
    },
    Modal: {
      contentBg: isDark ? '#222' : '#ffffff',
      headerBg: isDark ? '#222' : '#ffffff',
      borderRadiusLG: 16,
      boxShadow: isDark
        ? '0 8px 16px 0 rgba(0, 0, 0, 0.08), 0 3px 6px -4px rgba(0, 0, 0, 0.12), 0 9px 28px 8px rgba(0, 0, 0, 0.5)'
        : '0 6px 16px 0 rgba(0, 0, 0, 0.08), 0 3px 6px -4px rgba(0, 0, 0, 0.12), 0 9px 28px 8px rgba(0, 0, 0, 0.05)',
    },
    Tabs: {
      inkBarColor: '#0c64ff',
      itemHoverColor: isDark ? 'rgb(255,255,255)' : 'rgba(0, 0, 0, 0.88)',
      itemSelectedColor: isDark ? 'rgb(255,255,255)' : '#1890ff',
      colorBorderSecondary: isDark
        ? 'rgba(255,255,255,0)'
        : 'rgba(0, 0, 0, 0.06)',
      colorText: isDark ? 'rgba(255,255,255,0.5)' : 'rgba(0, 0, 0, 0.65)',
      horizontalItemGutter: 16,
      horizontalMargin: '0 0 0 0',
      itemActiveColor: isDark ? 'rgb(250,219,20)' : '#1890ff',
      colorBgContainer: isDark
        ? 'rgba(255,255,255,0.2)'
        : 'rgba(0, 0, 0, 0.02)',
    },
    Table: {
      bodySortBg: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0, 0, 0, 0.01)',
      colorBgContainer: isDark ? 'rgb(34,34,34)' : '#ffffff',
      headerBorderRadius: 20,
      borderRadius: 20,
      headerBg: isDark ? 'rgba(255,255,255,0.1)' : '#fafafa',
      rowSelectedBg: isDark ? 'rgba(255,255,255,0.05)' : '#e6f7ff',
      rowHoverBg: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0, 0, 0, 0.04)',
      colorBorder: isDark ? '#424242' : '#f0f0f0',
      colorText: isDark ? 'rgba(255, 255, 255, 0.88)' : 'rgba(0, 0, 0, 0.88)',
    },
    Form: {
      labelColor: isDark ? 'rgb(150,159,167)' : 'rgba(0, 0, 0, 0.88)',
      verticalLabelPadding: '0 0 4px',
    },
    Drawer: {
      colorBgElevated: isDark ? 'rgba(255,255,255,0)' : '#ffffff',
      colorBgMask: isDark ? 'rgba(0,0,0,0.75)' : 'rgba(0, 0, 0, 0.45)',
      motionDurationMid: '0s',
      motionDurationSlow: '0.2s',
      boxShadow: isDark
        ? ''
        : '6px 0 16px 0 rgba(0, 0, 0, 0.08), 3px 0 6px -4px rgba(0, 0, 0, 0.12), 9px 0 28px 8px rgba(0, 0, 0, 0.05)',
    },
    Slider: {
      colorBgElevated: '#0c64ff',
      trackBg: isDark ? 'rgb(255,255,255)' : 'rgba(0, 0, 0, 0.04)',
      handleColor: isDark ? 'rgb(255,255,255)' : '#1890ff',
      handleActiveOutlineColor: isDark ? 'rgb(255,255,255)' : '#1890ff',
      colorPrimaryBorderHover: isDark ? 'rgba(255,255,255,0.5)' : '#40a9ff',
    },
  };
};

// Generate theme config based on current theme mode
export const getThemeConfig = (themeMode: ThemeMode = 'dark') => {
  const isDark = themeMode === 'dark';

  return {
    algorithm: isDark ? theme.darkAlgorithm : theme.defaultAlgorithm,
    hashed: false,
    token: getThemeTokens(themeMode),
    components: getComponentConfig(themeMode),
    cssVar: true,
  };
};

// Legacy support - default to dark theme
export const THEME_CONFIG = getThemeConfig('dark');
