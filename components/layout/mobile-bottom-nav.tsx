"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, Store, ShoppingBasket, CupSoda, Truck } from "lucide-react"

const links = [
  { href: "/", label: "Accueil", icon: Home },
  { href: "/produits", label: "Boutique", icon: Store },
  { href: "/#paniers", label: "Paniers", icon: ShoppingBasket },
  { href: "/jus-soupes", label: "Jus & soupes", icon: CupSoda },
  { href: "/livraison", label: "Livraison", icon: Truck },
]

export default function MobileBottomNav() {
  const pathname = usePathname()
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-white/15 bg-[#052e23]/95 px-1 pb-[max(.45rem,env(safe-area-inset-bottom))] pt-2 text-white shadow-[0_-10px_30px_rgba(0,0,0,.25)] backdrop-blur-xl md:hidden" aria-label="Navigation principale">
      <div className="mx-auto grid max-w-lg grid-cols-5 gap-0.5">
        {links.map(({ href, label, icon: Icon }) => (
          <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}
            className="flex min-h-12 flex-col items-center justify-center gap-1 rounded-xl text-center text-[10px] font-bold leading-tight transition-colors hover:bg-white/10 aria-[current=page]:bg-[#ffcd47] aria-[current=page]:text-[#052e23]">
            <Icon aria-hidden="true" className="h-5 w-5" />{label}
          </Link>
        ))}
      </div>
    </nav>
  )
}
