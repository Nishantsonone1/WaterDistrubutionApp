import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { AppContainer } from '@/components/app-container';
import { AuthProvider } from '@/components/auth-provider';

export const metadata: Metadata = {
  title: 'Jal Jeevan',
  description: 'Order RO-filtered water cans from nearby vendors.',
  manifest: '/manifest.json',
  icons: {
    apple: '/icon.png',
  },
};

export const viewport: Viewport = {
  themeColor: '#f0f8ff',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link
          href="https://fonts.googleapis.com/css2?family=PT+Sans:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">
        <AuthProvider>
          <AppContainer>{children}</AppContainer>
          <Toaster />
        </AuthProvider>
      </body>
    </html>
  );
}
