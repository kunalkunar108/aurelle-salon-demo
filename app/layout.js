import "./globals.css";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
export const metadata = { title:{default:"AURELLE — Salon & Beauty Studio",template:"%s | AURELLE"}, description:"A thoughtful approach to beauty. Explore AURELLE salon services, studio and contact details.", openGraph:{title:"AURELLE — Salon & Beauty Studio",description:"Beauty, crafted around you.",type:"website"} };
export default function RootLayout({children}) { return <html lang="en"><body><div className="announcement">A little time for yourself. You deserve it. <span>— AURELLE</span></div><SiteHeader />{children}<SiteFooter /></body></html>; }
