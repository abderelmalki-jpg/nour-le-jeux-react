import React, { StrictMode, Component, ErrorInfo, ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { PostHogProvider } from '@posthog/react';
import './firebase.ts';
import './utils/analytics.ts';
import App from './App.tsx';
import './fonts.css';
import './index.css';
import './game.css';
import { LanguageProvider } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';
import { posthogApiKey, posthogOptions } from './utils/posthogConfig';
import { analyticsAllowed } from './utils/consent';
import { ConsentBanner } from './components/ConsentBanner';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

class ErrorBoundary extends React.Component<Props, State> {
  public state: State = { hasError: false };
  public props!: Props;

  constructor(props: Props) {
    super(props);
  }

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error in React lifecycle:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#0a3d56',
          color: '#fff8e9',
          fontFamily: 'serif',
          padding: '24px',
          textAlign: 'center'
        }}>
          <h1 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '12px' }}>
            NOUR — Un problème est survenu
          </h1>
          <p style={{ maxWidth: '420px', marginBottom: '20px', fontSize: '14px', lineHeight: '1.5' }}>
            Clique ci-dessous pour relancer le jeu. Ta progression est conservée.
          </p>
          {this.state.error && (
            <details style={{ marginBottom: '16px', fontSize: '12px', color: '#ffe9a8', textAlign: 'left', maxWidth: '400px' }}>
              <summary style={{ cursor: 'pointer' }}>Détails techniques</summary>
              <pre style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-all', marginTop: '8px' }}>
                {this.state.error.message}
              </pre>
            </details>
          )}
          <button
            onClick={() => {
              // La progression (étoiles, niveaux, succès) est conservée : on relance simplement le jeu.
              window.location.href = '/play';
            }}
            style={{
              padding: '12px 24px',
              borderRadius: '999px',
              backgroundColor: '#f5aa1c',
              color: '#3d2606',
              fontWeight: 'bold',
              fontSize: '14px',
              border: '2px solid #ffeaa6',
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(0,0,0,0.25)'
            }}
          >
            Relancer NOUR
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

const appTree = (
  <ErrorBoundary>
    <LanguageProvider>
      <ThemeProvider>
        <App />
        <ConsentBanner />
      </ThemeProvider>
    </LanguageProvider>
  </ErrorBoundary>
);

// Web : PostHog n'est même pas chargé tant que l'utilisateur n'a pas accepté (voir ConsentBanner).
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {analyticsAllowed() ? (
      <PostHogProvider apiKey={posthogApiKey} options={posthogOptions}>
        {appTree}
      </PostHogProvider>
    ) : (
      appTree
    )}
  </StrictMode>,
);
