import "./globals.css";
import Link from "next/link";
import ThemeToggle from "../components/ThemeToggle";
import { site } from "../lib/content";


export const metadata = {
  title: `${site.name} · ${site.title}`,
  description: site.bio,
};

// Runs before first paint so a saved theme choice never flashes.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t;}catch(e){}})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link
  rel="stylesheet"
  href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
/>
      </head>
      <body>
        <header className="topbar">
          <nav className="navlinks" style={{ marginLeft: "auto" }}>
            <Link href="/" className="brand">
              {site.name}
            </Link>
            {/* <Link href="/#projects">Projects</Link> */}
            <Link href="/cookbooks">Cookbooks</Link>
            <ThemeToggle />
          </nav>
        </header>
        {children}
        <footer className="footer">
          © {site.name} 
        </footer>
      </body>
    </html>
  );
}
