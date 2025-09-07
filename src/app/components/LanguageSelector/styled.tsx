import styled from 'styled-components/macro';

export const LanguageSelectorWrapper = styled.div`
  display: flex;
  align-items: center;

  .ant-select {
    border-radius: 8px;
  }

  .ant-select-selector {
    border: 1px solid rgba(255, 255, 255, 0.2) !important;
    background: rgba(0, 0, 0, 0.1) !important;
  }

  .ant-select-selection-item {
    color: white !important;
  }
`;
