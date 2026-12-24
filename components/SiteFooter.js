import Link from "next/link";
export default function SiteFooter(){return <footer className="site-footer"><Link className="wordmark footer-mark" href="/">AURELLE<span> SALON & BEAUTY STUDIO</span></Link><span>BEAUTY, CRAFTED AROUND YOU.</span><span>© {new Date().getFullYear()} AURELLE. TEMPLATE DEMO.</span><Link href="/">HOME ↑</Link></footer>}
