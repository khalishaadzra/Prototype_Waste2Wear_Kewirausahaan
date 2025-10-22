"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState("products");

  const user = {
    name: "Khalisha Adzraini",
    email: "khalisha@waste2wear.com",
    phone: "+62 812-3456-7890",
    avatar: "/seller-avatar.jpg",
    bio: "Pengrajin tekstil daur ulang dengan pengalaman 5 tahun. Mengubah kain bekas menjadi produk fashion yang stylish dan fungsional.",
    joinDate: "2022",
    location: "Jakarta, Indonesia",
    stats: {
      products: 24,
      sold: 156,
      revenue: 12500000,
      rating: 4.9,
      reviews: 89,
    },
  };

  const products = [
    {
      id: 1,
      name: "Tas Tote Upcycled Denim",
      price: 250000,
      image: "/upcycled-denim-tote.jpg",
      status: "Aktif",
      sold: 12,
    },
    {
      id: 2,
      name: "Jaket Patchwork Vintage",
      price: 450000,
      image: "/vintage-patchwork-jacket.jpg",
      status: "Aktif",
      sold: 8,
    },
    {
      id: 3,
      name: "Bantal Hias dari Kain Bekas",
      price: 120000,
      image: "/upcycled-fabric-pillow.jpg",
      status: "Aktif",
      sold: 5,
    },
  ];

  const purchases = [
    {
      id: 1,
      productName: "Kemeja Denim Vintage",
      seller: "Siti Nurhaliza",
      price: 250000,
      date: "15 Oktober 2024",
      status: "Diterima",
      image: "/vintage-denim-shirt.jpg",
    },
    {
      id: 2,
      productName: "Tas Tangan Upcycled",
      seller: "Rina Wijaya",
      price: 180000,
      date: "10 Oktober 2024",
      status: "Diterima",
      image: "/upcycled-handbag.jpg",
    },
    {
      id: 3,
      productName: "Bantal Hias Patchwork",
      seller: "Ahmad Wijaya",
      price: 150000,
      date: "5 Oktober 2024",
      status: "Dalam Pengiriman",
      image: "/patchwork-pillow.jpg",
    },
  ];

  const reviews = [
    {
      id: 1,
      reviewer: "Siti Nurhaliza",
      rating: 5,
      comment:
        "Produk tekstil daur ulangnya sangat bagus! Kualitas premium dan pengiriman cepat.",
      date: "2 minggu lalu",
      avatar: "/reviewer-avatar-1.jpg",
    },
    {
      id: 2,
      reviewer: "Tari Wijaya",
      rating: 4,
      comment:
        "Kualitas kain bagus, hanya sedikit ada noda kecil tapi masih bisa dibersihkan.",
      date: "1 bulan lalu",
      avatar: "/reviewer-avatar-2.jpg",
    },
    {
      id: 3,
      reviewer: "Rina Wijaya",
      rating: 5,
      comment:
        "Tas upcycled yang sempurna! Model stylish dan kualitas kain premium.",
      date: "1 bulan lalu",
      avatar: "/reviewer-avatar-3.jpg",
    },
  ];

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="bg-ivory min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Profile Header */}
        <div className="bg-white rounded-2xl shadow-sm p-8 mb-8">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-8 mb-8">
            <div className="w-24 h-24 rounded-full bg-gray-200 flex-shrink-0">
              <Image
                src={user.avatar || "/placeholder.svg"}
                alt={user.name}
                width={96}
                height={96}
                className="rounded-full"
              />
            </div>
            <div className="flex-1">
              <h1 className="text-4xl font-bold text-gray-900 mb-2">
                {user.name}
              </h1>
              <p className="text-gray-600 mb-4">{user.bio}</p>
              <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                <span>📍 {user.location}</span>
                <span>📅 Bergabung {user.joinDate}</span>
                <span>⏱️ Respon &lt; 1 jam</span>
              </div>
            </div>
            <button className="px-6 py-3 bg-teal-600 text-white rounded-xl font-semibold hover:bg-teal-700 transition-colors">
              Edit Profil
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="bg-teal-50 rounded-xl p-4 text-center">
              <p className="text-2xl font-bold text-teal-600">
                {user.stats.products}
              </p>
              <p className="text-sm text-gray-600">Produk</p>
            </div>
            <div className="bg-green-50 rounded-xl p-4 text-center">
              <p className="text-2xl font-bold text-green-600">
                {user.stats.sold}
              </p>
              <p className="text-sm text-gray-600">Terjual</p>
            </div>
            <div className="bg-blue-50 rounded-xl p-4 text-center">
              <p className="text-2xl font-bold text-blue-600">
                {formatPrice(user.stats.revenue)}
              </p>
              <p className="text-sm text-gray-600">Revenue</p>
            </div>
            <div className="bg-yellow-50 rounded-xl p-4 text-center">
              <p className="text-2xl font-bold text-yellow-600">
                {user.stats.rating}
              </p>
              <p className="text-sm text-gray-600">Rating</p>
            </div>
            <div className="bg-purple-50 rounded-xl p-4 text-center">
              <p className="text-2xl font-bold text-purple-600">
                {user.stats.reviews}
              </p>
              <p className="text-sm text-gray-600">Ulasan</p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-gray-200 overflow-x-auto">
          {[
            { id: "products", label: "Produk Saya" },
            { id: "purchases", label: "Pembelian" },
            { id: "reviews", label: "Ulasan" },
            { id: "settings", label: "Pengaturan" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-4 font-semibold whitespace-nowrap transition-colors border-b-2 ${
                activeTab === tab.id
                  ? "text-teal-600 border-teal-600"
                  : "text-gray-600 border-transparent hover:text-gray-900"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === "products" && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Produk Saya</h2>
              <Link
                href="/products/create"
                className="px-6 py-3 bg-teal-600 text-white rounded-xl font-semibold hover:bg-teal-700 transition-colors"
              >
                + Tambah Produk
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
                >
                  <div className="relative h-48 bg-gray-200">
                    <Image
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-4 right-4 bg-green-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {product.status}
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-2">
                      {product.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-3">
                      Terjual: {product.sold}
                    </p>
                    <p className="text-xl font-bold text-teal-600 mb-4">
                      {formatPrice(product.price)}
                    </p>
                    <div className="flex gap-2">
                      <button className="flex-1 px-4 py-2 bg-teal-100 text-teal-700 rounded-lg font-semibold hover:bg-teal-200 transition-colors">
                        Edit
                      </button>
                      <button className="flex-1 px-4 py-2 bg-red-100 text-red-700 rounded-lg font-semibold hover:bg-red-200 transition-colors">
                        Hapus
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "purchases" && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Riwayat Pembelian
            </h2>
            <div className="space-y-4">
              {purchases.map((purchase) => (
                <div
                  key={purchase.id}
                  className="bg-white rounded-2xl p-6 flex items-center gap-6 shadow-sm hover:shadow-lg transition-shadow"
                >
                  <div className="w-24 h-24 rounded-lg bg-gray-200 flex-shrink-0">
                    <Image
                      src={purchase.image || "/placeholder.svg"}
                      alt={purchase.productName}
                      width={96}
                      height={96}
                      className="rounded-lg"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-1">
                      {purchase.productName}
                    </h3>
                    <p className="text-sm text-gray-600 mb-2">
                      Dari: {purchase.seller}
                    </p>
                    <p className="text-sm text-gray-600">{purchase.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-teal-600 mb-2">
                      {formatPrice(purchase.price)}
                    </p>
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                        purchase.status === "Diterima"
                          ? "bg-green-100 text-green-700"
                          : "bg-blue-100 text-blue-700"
                      }`}
                    >
                      {purchase.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "reviews" && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Ulasan dari Pembeli
            </h2>
            <div className="space-y-6">
              {reviews.map((review) => (
                <div
                  key={review.id}
                  className="bg-white rounded-2xl p-6 shadow-sm"
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 rounded-full bg-gray-200 flex-shrink-0">
                      <Image
                        src={review.avatar || "/placeholder.svg"}
                        alt={review.reviewer}
                        width={48}
                        height={48}
                        className="rounded-full"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold text-gray-900">
                          {review.reviewer}
                        </h4>
                        <span className="text-sm text-gray-600">
                          {review.date}
                        </span>
                      </div>
                      <div className="flex text-yellow-400 mb-2">
                        {[...Array(5)].map((_, i) => (
                          <span key={i}>{i < review.rating ? "★" : "☆"}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-700">{review.comment}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "settings" && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Pengaturan Akun
            </h2>
            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h3 className="font-semibold text-gray-900 mb-4">
                  Informasi Pribadi
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                      Nama Lengkap
                    </label>
                    <input
                      type="text"
                      defaultValue={user.name}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-teal-600"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      defaultValue={user.email}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-teal-600"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                      Nomor Telepon
                    </label>
                    <input
                      type="tel"
                      defaultValue={user.phone}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-teal-600"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                      Bio
                    </label>
                    <textarea
                      defaultValue={user.bio}
                      rows={4}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-teal-600"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h3 className="font-semibold text-gray-900 mb-4">Keamanan</h3>
                <button className="px-6 py-3 bg-teal-600 text-white rounded-xl font-semibold hover:bg-teal-700 transition-colors">
                  Ubah Kata Sandi
                </button>
              </div>

              <div className="flex gap-4">
                <button className="px-6 py-3 bg-teal-600 text-white rounded-xl font-semibold hover:bg-teal-700 transition-colors">
                  Simpan Perubahan
                </button>
                <button className="px-6 py-3 bg-gray-200 text-gray-900 rounded-xl font-semibold hover:bg-gray-300 transition-colors">
                  Batal
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
