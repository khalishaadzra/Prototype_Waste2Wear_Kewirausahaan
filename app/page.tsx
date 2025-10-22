"use client"

import Link from "next/link"
import Image from "next/image"
import { useAuth } from "@/app/auth-context"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

export default function LandingPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && user) {
      router.push("/home")
    }
  }, [user, isLoading, router])

  if (isLoading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  }

  const categories = [
    { name: "Kain Katun", image: "/cotton-fabric-waste.jpg" },
    { name: "Denim", image: "/denim-fabric-rolls.jpg" },
    { name: "Kain Jacquard", image: "/jacquard-fabric.jpg" },
    { name: "Kain Linen", image: "/linen-fabric.jpg" },
  ]

  return (
    <div className="bg-ivory">
      {/* Hero Section */}
      <section
        className="py-20 px-4 relative overflow-hidden"
        style={{
          backgroundImage: 'url("/fabric-textile-colorful-background.jpg")',
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-teal-50/70 to-green-50/70"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">Selamat datang!</h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Jelajahi bahan tekstil upcycling atau mulai berjualan
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/login"
                className="px-8 py-4 bg-teal text-white rounded-full font-semibold hover:bg-teal-light transition-colors text-center"
              >
                Jelajahi Sekarang
              </Link>
              <Link
                href="/login"
                className="px-8 py-4 bg-white text-teal border-2 border-teal rounded-full font-semibold hover:bg-teal-50 transition-colors text-center"
              >
                Mulai Berjualan
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Materials Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Bahan Tekstil Unggulan</h2>
            <p className="text-lg text-gray-600">Koleksi limbah tekstil berkualitas dari penyedia terpercaya</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((category) => (
              <Link key={category.name} href="/login">
                <div className="bg-gradient-to-br from-teal-50 to-teal-100 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow cursor-pointer h-full">
                  <div className="relative h-48 bg-gray-200">
                    <Image
                      src={category.image || "/placeholder.svg"}
                      alt={category.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-4 text-center">
                    <h3 className="font-semibold text-gray-900">{category.name}</h3>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 bg-ivory">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Bagaimana Waste2Wear Bekerja?</h2>
            <p className="text-lg text-gray-600">Platform yang menghubungkan penyedia bahan dengan produsen kreatif</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-teal-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">📦</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Penyedia Bahan</h3>
              <p className="text-gray-600">
                Penyedia bahan tekstil upcycling mengunggah bahan mereka dengan detail lengkap.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">🔗</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Koneksi</h3>
              <p className="text-gray-600">
                Produsen kreatif menemukan bahan yang mereka butuhkan dan terhubung langsung dengan penyedia.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">✨</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Transformasi</h3>
              <p className="text-gray-600">Produsen mengubah limbah tekstil menjadi produk fashion bernilai tinggi.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-teal to-green">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Hubungkan Limbah Tekstil dengan Kreativitas</h2>
          <p className="text-xl text-teal-50 mb-8">
            Platform yang menghubungkan penyedia bahan tekstil upcycling dengan produsen kreatif. Ubah limbah menjadi
            produk fashion bernilai tinggi dan berkontribusi pada keberlanjutan lingkungan.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/login"
              className="px-8 py-4 bg-white text-teal rounded-full font-semibold hover:bg-gray-100 transition-colors inline-block"
            >
              Cari Bahan Tekstil
            </Link>
            <Link
              href="/login"
              className="px-8 py-4 bg-teal-light text-white rounded-full font-semibold hover:bg-teal transition-colors inline-block"
            >
              Mulai Berjualan
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
