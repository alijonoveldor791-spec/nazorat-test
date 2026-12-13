// Umumiy React ildizi, tema va bildirishnomalar bilan router ochadi.
import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { App } from './app.jsx';
import { ThemeProvider } from './components/theme-context.jsx';
import { ToastProvider } from './components/toast-context.jsx';
import { PageErrorBoundary } from './components/ui/page-error-boundary.jsx';
createRoot(document.getElementById('app')).render(
  <BrowserRouter>
    <ThemeProvider>
      <ToastProvider>
        <PageErrorBoundary>
          <App />
        </PageErrorBoundary>
      </ToastProvider>
    </ThemeProvider>
  </BrowserRouter>
);
