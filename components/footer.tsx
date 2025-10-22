"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"

export default function Footer() {
  const pathname = usePathname()

  const isPublicPage = pathname === "/" || pathname === "/login" || pathname === "/register"
  if (isPublicPage) {
    return null
  }

  return (
    <footer className="bg-gray-900 text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 relative rounded-lg overflow-hidden">
                <Image src="/images/logo-waste2wear.png" alt="Waste2Wear Logo" fill className="object-contain" />
              </div>
              <span className="text-xl font-bold">Waste2Wear</span>
            </div>
            <p className="text-gray-400 text-sm">Platform daur ulang fashion yang berkelanjutan dan berkualitas.</p>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-semibold mb-4">Jelajahi</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <Link href="/products/search" className="hover:text-white transition-colors">
                  Semua Bahan
                </Link>
              </li>
              <li>
                <Link href="/products/search?category=kain-katun" className="hover:text-white transition-colors">
                  Kain Katun
                </Link>
              </li>
              <li>
                <Link href="/products/search?category=denim" className="hover:text-white transition-colors">
                  Denim
                </Link>
              </li>
              <li>
                <Link href="/products/search?category=limbah-konveksi" className="hover:text-white transition-colors">
                  Limbah Konveksi
                </Link>
              </li>
            </ul>
          </div>

          {/* Seller */}
          <div>
            <h3 className="font-semibold mb-4">Untuk Penjual</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <Link href="/products/create" className="hover:text-white transition-colors">
                  Mulai Berjualan
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  Panduan Penjual
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  Kebijakan
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  Bantuan
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Hubungi Kami</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>Email: info@waste2wear.com</li>
              <li>Telepon: +62 812-3456-7890</li>
              <li className="pt-2 flex gap-3">
                <a href="#" className="hover:text-white transition-colors">
                  Facebook
                </a>
                <a href="#" className="hover:text-white transition-colors">
                  Instagram
                </a>
                <a href="#" className="hover:text-white transition-colors">
                  Twitter
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm">
          <p>&copy; 2025 Waste2Wear. Semua hak dilindungi.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="#" className="hover:text-white transition-colors">
              Privasi
            </Link>
            <Link href="#" className="hover:text-white transition-colors">
              Syarat & Ketentuan
            </Link>
            <Link href="#" className="hover:text-white transition-colors">
              Kebijakan Cookie
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
