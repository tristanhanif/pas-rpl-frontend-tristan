import "./globals.css";

export const metadata = {
  title: "Task Manager PAS RPL",
  description: "Aplikasi Task Manager untuk PAS RPL dengan desain dinamis dan premium.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
