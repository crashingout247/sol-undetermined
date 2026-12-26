export const metadata = {
  title: 'Sol Undetermined',
  description: 'Interactive Star Map Archive',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo+Narrow:wght@400;600;700&family=EB+Garamond:ital,wght@0,400..700;1,400..700&family=IM+Fell+DW+Pica:ital@0;1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body style={{ margin: 0, padding: 0, backgroundColor: '#0B1528' }}>
        {children}
      </body>
    </html>
  );
}