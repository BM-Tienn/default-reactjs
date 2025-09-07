/**
 * ThemeToggle Component
 *
 * A toggle component for switching between dark and light themes
 */

import React, { memo } from 'react';
import { Switch, Tooltip } from 'antd';
import { SunOutlined, MoonOutlined } from '@ant-design/icons';
import { useTheme } from '../../../contexts/ThemeContext';
import { ThemeToggleWrapper } from './styled';

interface Props {
  size?: 'small' | 'default';
  showIcon?: boolean;
  showTooltip?: boolean;
  className?: string;
}

export const ThemeToggle = memo(
  ({
    size = 'default',
    showIcon = true,
    showTooltip = true,
    className = '',
  }: Props) => {
    const { theme, toggleTheme } = useTheme();
    const isDark = theme === 'dark';

    const toggleComponent = (
      <ThemeToggleWrapper className={className}>
        <Switch
          checked={isDark}
          onChange={toggleTheme}
          size={size}
          checkedChildren={showIcon ? <MoonOutlined /> : undefined}
          unCheckedChildren={showIcon ? <SunOutlined /> : undefined}
          style={{
            background: isDark ? '#1890ff' : '#bfbfbf',
          }}
        />
      </ThemeToggleWrapper>
    );

    if (showTooltip) {
      return (
        <Tooltip
          title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          placement="bottom"
        >
          {toggleComponent}
        </Tooltip>
      );
    }

    return toggleComponent;
  },
);
