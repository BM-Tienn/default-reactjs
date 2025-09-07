/**
 *
 * LanguageSelector
 *
 */
import React, { memo } from 'react';
import { Select } from 'antd';
import { useTranslation } from 'react-i18next';
import { LanguageSelectorWrapper } from './styled';

interface Props {
  className?: string;
}

const { Option } = Select;

const languages = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'vi', name: 'Tiếng Việt', flag: '🇻🇳' },
];

export const LanguageSelector = memo((props: Props) => {
  const { i18n, t } = useTranslation();

  const handleLanguageChange = (languageCode: string) => {
    i18n.changeLanguage(languageCode);
  };

  return (
    <LanguageSelectorWrapper className={props.className}>
      <Select
        value={i18n.language}
        onChange={handleLanguageChange}
        style={{ minWidth: 120 }}
        placeholder={t('i18nFeature.selectLanguage')}
      >
        {languages.map(lang => (
          <Option key={lang.code} value={lang.code}>
            <span style={{ marginRight: 8 }}>{lang.flag}</span>
            {lang.name}
          </Option>
        ))}
      </Select>
    </LanguageSelectorWrapper>
  );
});
