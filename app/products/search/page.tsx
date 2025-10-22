"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function SearchPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [priceRange, setPriceRange] = useState([0, 5000000]);
  const [sortBy, setSortBy] = useState("relevant");
  const [showFilters, setShowFilters] = useState(false);

  const categories = [
    "Semua",
    "Kain Katun",
    "Denim",
    "Pakaian Bekas",
    "Limbah Konveksi",
    "Kain Spesial",
  ];

  const products = [
    {
      id: 1,
      name: "Kain Perca Katun Premium",
      price: 250000,
      image: "/limbah-kain-katun-premium.jpg",
      category: "Kain Katun",
      rating: 4.8,
      reviews: 24,
      condition: "Berkualitas",
      quantity: "50 kg",
    },
    {
      id: 2,
      name: "Sisa Produksi Denim Berkualitas",
      price: 180000,
      image: "/denim-waste-rolls.jpg",
      category: "Denim",
      rating: 4.9,
      reviews: 18,
      condition: "Baru",
      quantity: "30 kg",
    },
    {
      id: 3,
      name: "Kain Jacquard Motif",
      price: 120000,
      image: "/jacquard-fabric.jpg",
      category: "Pakaian Bekas",
      rating: 4.7,
      reviews: 12,
      condition: "Sangat Baik",
      quantity: "100 pcs",
    },
    {
      id: 4,
      name: "Sisa Kain Linen Berkualitas",
      price: 85000,
      image: "/linen-fabric-waste.jpg",
      category: "Kain Linen",
      rating: 4.6,
      reviews: 15,
      condition: "Sangat Baik",
      quantity: "15 kg",
    },
    {
      id: 5,
      name: "Sisa Kain Sutra Daur Ulang",
      price: 145000,
      image: "/recycled-silk-fabric.jpg",
      category: "Kain Sutra",
      rating: 4.8,
      reviews: 14,
      condition: "Baik",
      quantity: "10 kg",
    },
    {
      id: 6,
      name: "Limbah Konveksi Campuran",
      price: 95000,
      image: "/mixed-textile-waste.jpg",
      category: "Limbah Konveksi",
      rating: 4.8,
      reviews: 22,
      condition: "Baru",
      quantity: "40 kg",
    },
    {
      id: 7,
      name: "Pakaian Bekas Branded",
      price: 75000,
      image: "/branded-used-clothing.jpg",
      category: "Pakaian Bekas",
      rating: 4.7,
      reviews: 19,
      condition: "Baru",
      quantity: "50 pcs",
    },
    {
      id: 8,
      name: "Sisa Kain Katun Organik",
      price: 65000,
      image: "/cotton-fabric-waste.jpg",
      category: "Kain Katun",
      rating: 4.9,
      reviews: 28,
      condition: "Sangat Baik",
      quantity: "20 kg",
    },
  ];

  

  const filteredProducts = products.filter((product) => {
    const categoryMatch =
      selectedCategory === "all" ||
      product.category.toLowerCase() === selectedCategory.toLowerCase();
    const priceMatch =
      product.price >= priceRange[0] && product.price <= priceRange[1];
    return categoryMatch && priceMatch;
  });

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
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Jelajahi Bahan Tekstil Bekas
          </h1>
          <p className="text-gray-600">
            Temukan limbah tekstil berkualitas dari penyedia terpercaya untuk
            produksi Anda
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative">
            <input
              type="text"
              placeholder="Cari bahan tekstil (kain katun, denim, pakaian bekas, dll)..."
              className="w-full px-6 py-4 border-2 border-gray-200 rounded-full focus:outline-none focus:border-teal-600 text-lg"
            />
            <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-teal-600 text-white px-6 py-2 rounded-full hover:bg-teal-700 transition-colors">
              Cari
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Filters */}
          <div className={`${showFilters ? "block" : "hidden"} lg:block`}>
            <div className="bg-white rounded-2xl p-6 shadow-sm sticky top-24">
              <div className="flex justify-between items-center mb-6 lg:hidden">
                <h2 className="text-xl font-bold">Filter</h2>
                <button
                  onClick={() => setShowFilters(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>

              {/* Category Filter */}
              <div className="mb-8">
                <h3 className="font-semibold text-gray-900 mb-4">Kategori</h3>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() =>
                        setSelectedCategory(
                          category === "Semua" ? "all" : category.toLowerCase()
                        )
                      }
                      className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                        (category === "Semua" && selectedCategory === "all") ||
                        category.toLowerCase() === selectedCategory
                          ? "bg-teal-100 text-teal-700 font-semibold"
                          : "text-gray-700 hover:bg-gray-100"
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div className="mb-8">
                <h3 className="font-semibold text-gray-900 mb-4">Harga</h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-sm text-gray-600">
                      Dari: {formatPrice(priceRange[0])}
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="5000000"
                      step="50000"
                      value={priceRange[0]}
                      onChange={(e) =>
                        setPriceRange([Number(e.target.value), priceRange[1]])
                      }
                      className="w-full"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">
                      Hingga: {formatPrice(priceRange[1])}
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="5000000"
                      step="50000"
                      value={priceRange[1]}
                      onChange={(e) =>
                        setPriceRange([priceRange[0], Number(e.target.value)])
                      }
                      className="w-full"
                    />
                  </div>
                </div>
              </div>

              {/* Rating Filter */}
              <div className="mb-8">
                <h3 className="font-semibold text-gray-900 mb-4">Rating</h3>
                <div className="space-y-2">
                  {[5, 4, 3, 2, 1].map((rating) => (
                    <label
                      key={rating}
                      className="flex items-center gap-2 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        className="w-4 h-4 rounded border-gray-300 text-teal-600"
                      />
                      <span className="text-sm text-gray-700">
                        {"★".repeat(rating)}
                        {"☆".repeat(5 - rating)}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Condition Filter */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-4">Kondisi</h3>
                <div className="space-y-2">
                  {["Baru", "Sangat Baik", "Baik", "Cukup"].map((condition) => (
                    <label
                      key={condition}
                      className="flex items-center gap-2 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        className="w-4 h-4 rounded border-gray-300 text-teal-600"
                      />
                      <span className="text-sm text-gray-700">{condition}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            {/* Sort & View Options */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="lg:hidden px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors"
                >
                  Filter
                </button>
                <span className="text-gray-600">
                  Menampilkan{" "}
                  <span className="font-semibold">
                    {filteredProducts.length}
                  </span>{" "}
                  produk
                </span>
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-teal-600"
              >
                <option value="relevant">Paling Relevan</option>
                <option value="price-low">Harga: Terendah</option>
                <option value="price-high">Harga: Tertinggi</option>
                <option value="rating">Rating Tertinggi</option>
                <option value="newest">Terbaru</option>
              </select>
            </div>

            {/* Products */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <Link key={product.id} href={`/product/${product.id}`}>
                  <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow cursor-pointer h-full flex flex-col">
                    <div className="relative h-64 bg-gray-200">
                      <Image
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        fill
                        className="object-cover"
                      />
                      <div className="absolute top-4 right-4 bg-teal-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        {product.category}
                      </div>
                      <div className="absolute top-4 left-4 bg-green-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                        {product.quantity}
                      </div>
                    </div>
                    <div className="p-4 flex-1 flex flex-col">
                      <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 flex-1">
                        {product.name}
                      </h3>
                      <div className="flex items-center gap-1 mb-3">
                        <div className="flex text-yellow-400 text-sm">
                          {[...Array(5)].map((_, i) => (
                            <span key={i}>
                              {i < Math.floor(product.rating) ? "★" : "☆"}
                            </span>
                          ))}
                        </div>
                        <span className="text-xs text-gray-600">
                          ({product.reviews})
                        </span>
                      </div>
                      <p className="text-xl font-bold text-teal-600">
                        {formatPrice(product.price)}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center gap-2 mt-12">
              <button className="px-4 py-2 border-2 border-gray-200 rounded-lg hover:bg-gray-100 transition-colors">
                ← Sebelumnya
              </button>
              {[1, 2, 3, 4, 5].map((page) => (
                <button
                  key={page}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    page === 1
                      ? "bg-teal-600 text-white"
                      : "border-2 border-gray-200 hover:bg-gray-100"
                  }`}
                >
                  {page}
                </button>
              ))}
              <button className="px-4 py-2 border-2 border-gray-200 rounded-lg hover:bg-gray-100 transition-colors">
                Selanjutnya →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
