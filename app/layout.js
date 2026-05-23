export const metadata = {
  title: "ChamGPT",
  description: "L'IA de Monaco. Beach volley. Bâton bâton faucon.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  );
}
