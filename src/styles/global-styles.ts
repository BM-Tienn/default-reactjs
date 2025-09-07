import styled, { createGlobalStyle, css } from 'styled-components/macro';

export const Flex = css`
  display: flex;
`;

export const FlexCol = css`
  display: flex;
  flex-direction: column;
`;

export const FlexRowCenter = css`
  ${Flex};
  justify-content: center;
  align-items: center;
`;

export const FlexRowStart = css`
  ${Flex};
  justify-content: flex-start;
  align-items: center;
`;

export const FlexRowEnd = css`
  ${Flex};
  justify-content: flex-end;
  align-items: center;
`;

export const FlexRowBetween = css`
  ${Flex}
  justify-content: space-between;
  align-items: center;
`;

export const FlexRowAround = css`
  ${Flex}
  justify-content: space-around;
  align-items: center;
`;

export const FlexColCenter = css`
  ${FlexCol};
  ${FlexRowCenter}
`;

export const FlexColStart = css`
  ${FlexCol};
  justify-content: flex-start;
  align-items: flex-start;
`;

export const FlexColEnd = css`
  ${FlexCol};
  justify-content: flex-end;
  align-items: flex-end;
`;

export const FlexColBetween = css`
  ${FlexCol};
  justify-content: space-between;
  align-items: baseline;
`;

export const BackgroundCover = css<{ bgUrl: string | null | undefined }>`
  background-image: url(${props => props.bgUrl && props.bgUrl});
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
`;

export const BackgroundContain = css`
  ${BackgroundCover};
  background-size: contain;
`;

export const LoadingWrapper = styled.div`
  width: 100%;
  height: 100%;
  ${FlexRowCenter};
`;

export const GlobalStyle = createGlobalStyle`${css`
  * {
    box-sizing: border-box;
  }

  html,
  body {
    margin: 0;
    padding: 0;
    transition: var(--transition-smooth);
  }

  body {
    background-color: var(--color-bg-primary);
    color: var(--color-text-primary);
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto,
      'Helvetica Neue', Arial, sans-serif;
    line-height: 1.6;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  /* Smooth transitions for theme changes */
  *,
  *::before,
  *::after {
    /* Remove universal transitions to prevent performance issues */
    /* Only apply transitions to specific elements that need them */
  }

  /* Selective transitions for better performance */
  .theme-transition {
    transition: background-color var(--transition-smooth),
      color var(--transition-smooth), border-color var(--transition-smooth);
  }

  /* Root container */
  #root {
    min-height: 100vh;
    background-color: var(--color-bg-primary);
    /* Use contain for better performance */
    contain: layout style;
  }

  /* Scrollbar styling for webkit browsers */
  ::-webkit-scrollbar {
    width: 8px;
  }

  ::-webkit-scrollbar-track {
    background: var(--color-bg-secondary);
  }

  ::-webkit-scrollbar-thumb {
    background: var(--color-border-primary);
    border-radius: 4px;
  }

  ::-webkit-scrollbar-thumb:hover {
    background: var(--color-border-secondary);
  }

  /* Focus styles */
  :focus-visible {
    outline: 2px solid var(--color-theme);
    outline-offset: 2px;
  }

  /* Selection styles */
  ::selection {
    background-color: var(--color-theme);
    color: var(--color-bg-primary);
  }

  /* Typography improvements */
  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    color: var(--color-text-primary);
    margin: 0 0 0.5em 0;
    font-weight: 600;
  }

  p {
    color: var(--color-text-secondary);
    margin: 0 0 1em 0;
  }

  /* Link styles */
  a {
    color: var(--color-theme);
    text-decoration: none;
    transition: var(--transition-fast);
  }

  a:hover {
    color: var(--color-theme-hover);
    text-decoration: underline;
  }

  /* Button reset */
  button {
    border: none;
    background: none;
    cursor: pointer;
    font-family: inherit;
  }

  /* Input reset */
  input,
  textarea,
  select {
    font-family: inherit;
  }
`}`;
