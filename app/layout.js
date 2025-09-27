// ✅ Named export for metadata (optional)
import React from 'react';
import './globals.css';
export const metadata = {
  title: 'My App',
  description: 'This is my app',
};

// ✅ Default export must be a React component
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

