import "./globals.css"
import Link from "next/link"
export default function RootLayout({children}: {children:React.ReactNode}) {
  return (
    <html>
      <body>
        <header>
          <nav style={{display:"flex", gap:"1em"}}>
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/products">Products</Link>
          </nav>
        </header>
        <main>
          
            {children}
          
        </main>
      </body>
    </html>
  )
}