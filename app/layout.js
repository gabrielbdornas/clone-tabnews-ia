import "./globals.css";

export const metadata = {
  title: "Em construção",
};

export default function RootLayout({ children }) {
  return (
    // Extensões do navegador (ex.: LanguageTool) adicionam atributos ao <html>
    // antes da hidratação; isto evita o aviso de divergência nesta tag.
    <html lang="pt-BR" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
