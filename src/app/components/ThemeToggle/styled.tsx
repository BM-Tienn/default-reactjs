import styled from 'styled-components/macro';

export const ThemeToggleWrapper = styled.div`
  display: inline-flex;
  align-items: center;

  .ant-switch {
    transition: var(--transition-smooth);

    &:hover {
      box-shadow: 0 0 0 2px rgba(24, 144, 255, 0.1);
    }

    &:focus {
      box-shadow: 0 0 0 2px rgba(24, 144, 255, 0.2);
    }
  }

  .ant-switch-checked {
    background-color: var(--color-theme) !important;

    &:hover {
      background-color: var(--color-theme-hover) !important;
    }
  }

  .ant-switch .ant-switch-inner {
    display: flex;
    align-items: center;
    justify-content: center;

    .anticon {
      font-size: 12px;
      color: currentColor;
    }
  }
`;
