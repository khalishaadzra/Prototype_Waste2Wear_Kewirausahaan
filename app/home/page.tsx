"use client"

import Link from "next/link"
import Image from "next/image"
import { useAuth } from "@/app/auth-context"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

export default function HomePage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login")
    }
  }, [user, isLoading, router])

  if (isLoading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  }

  if (!user) {
    return null
  }

  const suppliers = [
    {
      id: 1,
      name: "Kain Perca Katun Premium",
      quantity: "50 kg",
      image: "/limbah-kain-katun-premium.jpg",
      category: "Kain Katun",
      rating: 4.8,
      reviews: 24,
      supplier: "PT Tekstil Jaya",
    },
    {
      id: 2,
      name: "Sisa Produksi Denim Berkualitas",
      quantity: "30 kg",
      image: "/denim-waste-rolls.jpg",
      category: "Denim",
      rating: 4.9,
      reviews: 18,
      supplier: "Konveksi Bandung",
    },
    {
      id: 3,
      name: "Kain Jacquard Motif",
      quantity: "25 kg",
      image: "/jacquard-fabric-waste.jpg",
      category: "Kain Jacquard",
      rating: 4.9,
      reviews: 31,
      supplier: "Pabrik Tekstil Surabaya",
    },
    {
      id: 4,
      name: "Sisa Kain Linen Berkualitas",
      quantity: "40 kg",
      image: "/linen-fabric-waste.jpg",
      category: "Kain Linen",
      rating: 4.7,
      reviews: 15,
      supplier: "Supplier Tekstil Jatim",
    },
  ];

  return (
    <div className="bg-gray-100">
      {/* Welcome Section */}
      <section className="bg-green-50 py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-gray-800 mb-2">
            Selamat datang, {user.name}!
          </h1>
          <p className="text-lg text-gray-700">
            Jelajahi bahan tekstil upcycling atau mulai berjualan
          </p>
        </div>
      </section>

      {/* Featured Materials */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Bahan Tekstil Unggulan
            </h2>
            <p className="text-lg text-gray-600">
              Koleksi limbah tekstil berkualitas dari penyedia terpercaya
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {suppliers.map((supplier) => (
              <Link key={supplier.id} href={`/product/${supplier.id}`}>
                <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-shadow cursor-pointer h-full transform hover:-translate-y-1">
                  <div className="relative h-64 bg-gray-200">
                    <Image
                      src={supplier.image || "/placeholder.svg"}
                      alt={supplier.name}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-4 right-4 bg-teal-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {supplier.category}
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-1 line-clamp-2">
                      {supplier.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-2">
                      Kuantitas: {supplier.quantity}
                    </p>
                    <p className="text-xs text-gray-500 mb-3">
                      Dari: {supplier.supplier}
                    </p>
                    <div className="flex items-center gap-1">
                      <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                          <span key={i}>
                            {i < Math.floor(supplier.rating) ? "★" : "☆"}
                          </span>
                        ))}
                      </div>
                      <span className="text-sm text-gray-600">
                        ({supplier.reviews})
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/products/search"
              className="px-8 py-3 bg-teal-600 text-white rounded-full font-semibold hover:bg-teal-700 transition-colors inline-block"
            >
              Lihat Semua Bahan Tekstil
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">
            Mulai Sekarang
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Link href="/products/search">
              <div className="bg-gradient-to-br from-teal-50 to-teal-100 rounded-2xl p-8 hover:shadow-lg transition-shadow cursor-pointer">
                <div className="text-5xl mb-4">🔍</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Cari Bahan Tekstil
                </h3>
                <p className="text-gray-600 mb-4">
                  Jelajahi koleksi lengkap bahan tekstil upcycling dari berbagai
                  penyedia terpercaya
                </p>
                <span className="text-teal-600 font-semibold">
                  Mulai Mencari →
                </span>
              </div>
            </Link>

            <Link href="/products/create">
              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-8 hover:shadow-lg transition-shadow cursor-pointer">
                <div className="text-5xl mb-4">📤</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Jual Bahan Tekstil
                </h3>
                <p className="text-gray-600 mb-4">
                  Unggah bahan tekstil upcycling Anda dan terhubung dengan
                  produsen kreatif
                </p>
                <span className="text-green-600 font-semibold">
                  Mulai Berjualan →
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}