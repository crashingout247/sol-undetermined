export const metadata = {
  title: 'Sol Undetermined',
  description: 'Interactive Star Map Archive',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, backgroundColor: '#05050A' }}>
        {children}
      </body>
    </html>
  );
}