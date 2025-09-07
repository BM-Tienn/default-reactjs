/**
 *
 * Dashboard
 *
 */

import React, { memo } from 'react';
import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';
import { Card, Row, Col, Divider } from 'antd';
import { useInjectReducer, useInjectSaga } from 'utils/redux-injectors';
import { reducer, sliceKey } from './slice';
import { dashboardSaga } from './saga';
import { DashboardContainer } from './styled';
import { LanguageSelector } from 'app/components/LanguageSelector/Loadable';
import { ThemeToggle } from 'app/components/ThemeToggle/Loadable';

interface Props {}

export const Dashboard = memo((props: Props) => {
  useInjectReducer({ key: sliceKey, reducer: reducer });
  useInjectSaga({ key: sliceKey, saga: dashboardSaga });

  const { t } = useTranslation();

  return (
    <>
      <Helmet>
        <title>{t('navigation.dashboard')}</title>
        <meta name="description" content="Dashboard page with i18n support" />
      </Helmet>

      <DashboardContainer className="w-full h-full flex flex-col p-6">
        <div className="flex justify-between items-center mb-6">
          <h1
            style={{
              fontSize: '28px',
              color: 'var(--color-text-primary)',
              margin: 0,
            }}
          >
            🎉 {t('messages.welcome')}
          </h1>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <LanguageSelector />
          </div>
        </div>

        <Divider style={{ borderColor: 'var(--color-border-primary)' }} />

        <Row gutter={[16, 16]}>
          <Col xs={24} md={12}>
            <Card
              title={t('routingFeature.title')}
              style={{
                backgroundColor: 'var(--color-bg-secondary)',
                border: '1px solid var(--color-border-secondary)',
              }}
              styles={{
                header: {
                  color: 'var(--color-text-primary)',
                  borderBottom: '1px solid var(--color-border-primary)',
                },
                body: { color: 'var(--color-text-secondary)' },
              }}
            >
              <p>{t('routingFeature.description')}</p>
            </Card>
          </Col>

          <Col xs={24} md={12}>
            <Card
              title={t('i18nFeature.title')}
              style={{
                backgroundColor: 'var(--color-bg-secondary)',
                border: '1px solid var(--color-border-secondary)',
              }}
              styles={{
                header: {
                  color: 'var(--color-text-primary)',
                  borderBottom: '1px solid var(--color-border-primary)',
                },
                body: { color: 'var(--color-text-secondary)' },
              }}
            >
              <p>{t('i18nFeature.description')}</p>
            </Card>
          </Col>

          <Col xs={24} md={12}>
            <Card
              title={t('feedbackFeature.title')}
              style={{
                backgroundColor: 'var(--color-bg-secondary)',
                border: '1px solid var(--color-border-secondary)',
              }}
              styles={{
                header: {
                  color: 'var(--color-text-primary)',
                  borderBottom: '1px solid var(--color-border-primary)',
                },
                body: { color: 'var(--color-text-secondary)' },
              }}
            >
              <p>{t('feedbackFeature.description')}</p>
            </Card>
          </Col>

          <Col xs={24} md={12}>
            <Card
              title={t('scaffoldingFeature.title')}
              style={{
                backgroundColor: 'var(--color-bg-secondary)',
                border: '1px solid var(--color-border-secondary)',
              }}
              styles={{
                header: {
                  color: 'var(--color-text-primary)',
                  borderBottom: '1px solid var(--color-border-primary)',
                },
                body: { color: 'var(--color-text-secondary)' },
              }}
            >
              <p>{t('scaffoldingFeature.description')}</p>
            </Card>
          </Col>
        </Row>

        <div
          style={{
            marginTop: '24px',
            padding: '16px',
            backgroundColor: 'var(--color-bg-tertiary)',
            borderRadius: '8px',
            border: '1px solid var(--color-border-secondary)',
          }}
        >
          <h3
            style={{ color: 'var(--color-text-primary)', marginBottom: '12px' }}
          >
            System Information:
          </h3>
          <p style={{ color: 'var(--color-text-tertiary)', margin: '4px 0' }}>
            Current URL: {window.location.pathname}
          </p>
          <p style={{ color: 'var(--color-text-tertiary)', margin: '4px 0' }}>
            Timestamp: {new Date().toLocaleString()}
          </p>
          <p style={{ color: 'var(--color-text-tertiary)', margin: '4px 0' }}>
            Language: {t('i18nFeature.selectLanguage')}
          </p>
        </div>
      </DashboardContainer>
    </>
  );
});
