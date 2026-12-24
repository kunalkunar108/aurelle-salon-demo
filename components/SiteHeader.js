"use client";
import {useState} from "react";
import Link from "next/link";
import {usePathname} from "next/navigation";
const links=[{href:"/about",label:"Our Story"},{href:"/services",label:"Services"},{href:"/gallery",label:"The Studio"},{href:"/contact",label:"Contact"}];
export default function SiteHeader(){const [open,setOpen]=useState(false);const pathname=usePathname();return <header className="site-header"><Link className="wordmark" href="/" aria-label="AURELLE home">AURELLE<span> SALON & BEAUTY STUDIO</span></Link><button className="menu-toggle" type="button" aria-label={open?"Close navigation":"Open navigation"} aria-expanded={open} aria-controls="main-navigation" onClick={()=>setOpen(!open)}><span/><span/></button><nav className={open?"main-nav open":"main-nav"} id="main-navigation" aria-label="Main navigation">{links.map(link=><Link key={link.href} href={link.href} aria-current={pathname===link.href?"page":undefined} onClick={()=>setOpen(false)}>{link.label}</Link>)}<Link className="nav-cta" href="/contact" onClick={()=>setOpen(false)}>Get in touch <span>↗</span></Link></nav></header>}
