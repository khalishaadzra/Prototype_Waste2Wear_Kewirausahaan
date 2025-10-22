"use client";

import { useState } from "react";
import { Heart, Leaf, Truck, Shield, RotateCcw } from "lucide-react";
import Link from "next/link";

const productData: Record<string, any> = {
  "1": {
    id: "1",
    title: "Kain Perca Katun Premium",
    price: 250000,
    rating: 4.0,
    reviews: 24,
    seller: "Supplier Tekstil Berkelanjutan",
    sellerRating: 4.8,
    images: ["/limbah-kain-katun-premium.jpg"],
    material: "Kain Katun",
    originalMaterial: "Sisa Produksi Kain Katun Berkualitas Tinggi",
    weight: "50 kg",
    description:
      "Kain Perca Katun premium dari sisa produksi pabrik tekstil terpercaya. Bahan berkualitas tinggi yang cocok untuk berbagai kebutuhan produksi fashion dan home textile. Setiap batch telah melalui quality control ketat.",
    story:
      "Kami bermitra dengan pabrik tekstil terkemuka untuk mengumpulkan Kain Perca Katun berkualitas tinggi. Limbah ini adalah sisa produksi yang masih dalam kondisi sempurna namun tidak dapat dijual sebagai produk utama. Dengan program ini, kami membantu mengurangi limbah tekstil sambil memberikan akses ke bahan berkualitas dengan harga terjangkau untuk produsen kreatif.",
    features: [
      "Berat: 50 kg per batch",
      "Jenis: Kain Katun 100%",
      "Kondisi: Baru, tidak pernah digunakan",
      "Warna: Campuran (putih, cream, warna pastel)",
      "Lebar: Bervariasi 50 cm",
      "Packaging: Dalam karung rapi",
    ],
    shipping: "Gratis ongkir ke seluruh Indonesia",
    warranty: "Garansi kualitas bahan",
    returns: "Pengembalian gratis dalam 7 hari",
  },
  "2": {
    id: "2",
    title: "Sisa Produksi Denim Berkualitas",
    price: 180000,
    rating: 4.0,
    reviews: 18,
    seller: "Pabrik Denim Eco",
    sellerRating: 4.7,
    images: ["/sisa-produksi-denim-berkualitas.jpg"],
    material: "Denim",
    originalMaterial: "Sisa Produksi Celana Jeans Berkualitas",
    weight: "30 kg",
    description:
      "Sisa produksi denim berkualitas dari pabrik jeans terkemuka. Bahan denim premium yang cocok untuk tas, jaket, dan produk fashion lainnya. Tersedia dalam berbagai warna denim klasik.",
    story:
      "Pabrik denim kami menghasilkan limbah denim berkualitas tinggi dari proses produksi celana jeans. Limbah ini adalah potongan-potongan denim yang masih bagus namun terlalu kecil untuk produksi utama. Kami mengumpulkan dan menjualnya dengan harga terjangkau untuk mendukung produsen kreatif yang ingin membuat produk upcycled berkualitas.",
    features: [
      "Berat: 30 kg per batch",
      "Jenis: Denim 100% Cotton",
      "Kondisi: Baru, sisa produksi",
      "Warna: Biru tua, biru muda, hitam",
      "Ketebalan: Medium weight (12-14 oz)",
      "Format: Potongan dan roll",
    ],
    shipping: "Gratis ongkir ke seluruh Indonesia",
    warranty: "Garansi kualitas bahan",
    returns: "Pengembalian gratis dalam 7 hari",
  },
  "3": {
    id: "3",
    title: "Kain Jacquard Motif",
    price: 120000,
    rating: 4.0,
    reviews: 12,
    seller: "Koleksi Pakaian Upcycled",
    sellerRating: 4.6,
    images: ["/jacquard-fabric.jpg"],
    material: "Kain Bekas",
    originalMaterial: "Pakaian Bekas Pilihan dari Donasi Berkualitas",
    weight: "100 pcs",
    description:
      "Koleksi pakaian bekas pilihan premium yang telah dikurasi dengan teliti. Setiap item dipilih berdasarkan kualitas, kondisi, dan potensi untuk diupcycle menjadi produk fashion baru. Cocok untuk produsen yang ingin membuat produk upcycled dengan karakter unik.",
    story:
      "Kami mengumpulkan pakaian bekas berkualitas dari berbagai sumber donasi dan penjualan. Setiap item melalui proses kurasi ketat untuk memastikan hanya pakaian berkualitas baik yang kami jual. Pakaian-pakaian ini memiliki potensi besar untuk diubah menjadi produk fashion unik dan bernilai tinggi melalui proses upcycling kreatif.",
    features: [
      "Jumlah: 100 pcs per batch",
      "Jenis: Campuran (kemeja, kaos, celana, dress)",
      "Kondisi: Baik hingga sangat baik",
      "Ukuran: Bervariasi (XS-XL)",
      "Bahan: Campuran (katun, polyester, blend)",
      "Warna: Beragam",
    ],
    shipping: "Gratis ongkir ke seluruh Indonesia",
    warranty: "Garansi kualitas bahan",
    returns: "Pengembalian gratis dalam 7 hari",
  },
  "4": {
    id: "4",
    title: "Sisa Kain Linen Berkualitas",
    price: 95000,
    rating: 4.7,
    reviews: 15,
    seller: "Supplier Tekstil Jatim",
    sellerRating: 4.8,
    images: ["/linen-fabric-waste.jpg"],
    material: "Kain Linen",
    originalMaterial:
      "Sisa kain linen premium dari industri tekstil Jawa Timur",
    weight: "40 kg",
    description:
      "Sisa kain linen berkualitas tinggi dari industri tekstil, cocok untuk berbagai kebutuhan produksi seperti pakaian, dekorasi rumah, atau proyek upcycle. Kain memiliki tekstur lembut, serat kuat, dan daya serap tinggi.",
    story:
      "Kami bekerja sama dengan pabrik tekstil di Jawa Timur untuk mengumpulkan sisa potongan kain linen berkualitas. Daripada dibuang, kain ini kami pilah dan bersihkan agar dapat digunakan kembali oleh pelaku industri kreatif dan pengrajin lokal. Setiap batch kain memiliki karakter alami yang membuatnya istimewa.",
    features: [
      "Berat: 40 kg per batch",
      "Jenis: Linen polos dan bermotif ringan",
      "Kondisi: Baru (sisa produksi pabrik)",
      "Tekstur: Lembut dan kuat",
      "Warna: Natural beige, putih, dan pastel",
      "Cocok untuk: pakaian, home decor, dan produk upcycle",
    ],
    shipping: "Gratis ongkir ke seluruh Indonesia",
    warranty: "Garansi bahan sesuai deskripsi",
    returns: "Pengembalian gratis dalam 7 hari",
  },
};

export default function ProductDetail({ params }: { params: { id: string } }) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const product = productData[params.id] || productData["1"];

  return (
    <div className="min-h-screen bg-ivory">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Link href="/" className="hover:text-teal">
            Beranda
          </Link>
          <span>/</span>
          <Link href="/" className="hover:text-teal">
            Produk
          </Link>
          <span>/</span>
          <span className="text-gray-900 font-medium">{product.title}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Images */}
          <div className="space-y-4">
            <div className="bg-teal-50 rounded-3xl overflow-hidden h-96 lg:h-[500px]">
              <img
                src={product.images[0] || "/placeholder.svg"}
                alt={product.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-4 gap-3">
              {product.images.map((img: string, idx: number) => (
                <div
                  key={idx}
                  className="bg-teal-50 rounded-2xl overflow-hidden h-24 cursor-pointer hover:ring-2 ring-teal transition-all"
                >
                  <img
                    src={img || "/placeholder.svg"}
                    alt={`View ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Details */}
          <div className="space-y-6">
            {/* Header */}
            <div>
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h1 className="text-3xl font-bold text-gray-900 mb-3 text-balance">
                    {product.title}
                  </h1>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <div className="flex gap-1">
                        {[...Array(5)].map((_, i) => (
                          <span
                            key={i}
                            className={`text-lg ${
                              i < Math.floor(product.rating)
                                ? "text-gold"
                                : "text-gray-300"
                            }`}
                          >
                            ★
                          </span>
                        ))}
                      </div>
                      <span className="text-sm text-gray-600">
                        {product.rating} ({product.reviews} ulasan)
                      </span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setIsFavorite(!isFavorite)}
                  className="p-3 bg-white rounded-full shadow-sm hover:bg-teal-50 transition-colors"
                >
                  <Heart
                    size={24}
                    className={
                      isFavorite ? "fill-red-500 text-red-500" : "text-gray-400"
                    }
                  />
                </button>
              </div>
            </div>

            {/* Material Info */}
            <div className="bg-green-50 rounded-2xl p-4 flex items-start gap-3">
              <Leaf className="text-green flex-shrink-0 mt-1" size={20} />
              <div>
                <p className="font-semibold text-gray-900">Bahan Asal</p>
                <p className="text-sm text-gray-600">
                  {product.originalMaterial}
                </p>
              </div>
            </div>

            {/* Price */}
            <div className="border-b-2 border-gray-200 pb-6">
              <p className="text-sm text-gray-600 mb-2">Harga</p>
              <p className="text-4xl font-bold text-teal">
                Rp {product.price.toLocaleString("id-ID")}
              </p>
              <p className="text-sm text-gray-600 mt-2">
                Berat/Jumlah: {product.weight}
              </p>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <span className="text-gray-700 font-medium">Jumlah Batch:</span>
                <div className="flex items-center border-2 border-gray-200 rounded-xl">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 text-gray-600 hover:bg-gray-100"
                  >
                    −
                  </button>
                  <span className="px-6 py-2 font-semibold">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-2 text-gray-600 hover:bg-gray-100"
                  >
                    +
                  </button>
                </div>
              </div>

              <button className="w-full btn-primary text-lg py-4">
                Tambah ke Keranjang
              </button>
              <button className="w-full btn-secondary text-lg py-4">
                Hubungi Penjual
              </button>
            </div>

            {/* Seller Info */}
            <div className="bg-white rounded-2xl p-5 border-2 border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="font-semibold text-gray-900">
                    {product.seller}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className="text-sm text-gold">
                          ★
                        </span>
                      ))}
                    </div>
                    <span className="text-sm text-gray-600">
                      {product.sellerRating}
                    </span>
                  </div>
                </div>
                <button className="px-4 py-2 border-2 border-teal text-teal rounded-full font-semibold hover:bg-teal-50 transition-colors">
                  Kunjungi Toko
                </button>
              </div>
            </div>

            {/* Benefits */}
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <Truck className="text-teal mx-auto mb-2" size={24} />
                <p className="text-sm font-medium text-gray-900">
                  {product.shipping}
                </p>
              </div>
              <div className="text-center">
                <Shield className="text-teal mx-auto mb-2" size={24} />
                <p className="text-sm font-medium text-gray-900">
                  {product.warranty}
                </p>
              </div>
              <div className="text-center">
                <RotateCcw className="text-teal mx-auto mb-2" size={24} />
                <p className="text-sm font-medium text-gray-900">
                  {product.returns}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Description & Story */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-16">
          {/* Description */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Deskripsi Produk
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              {product.description}
            </p>

            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              Spesifikasi
            </h3>
            <ul className="space-y-2">
              {product.features.map((feature: string, idx: number) => (
                <li key={idx} className="flex items-start gap-3 text-gray-600">
                  <span className="text-teal font-bold mt-1">•</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Story */}
          <div className="bg-white rounded-3xl p-8 border-2 border-teal-50">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Cerita di Balik Produk
            </h2>
            <p className="text-gray-600 leading-relaxed">{product.story}</p>
            <div className="mt-6 pt-6 border-t-2 border-gray-200">
              <p className="text-sm text-gray-600">
                <span className="font-semibold text-teal">
                  Dampak Lingkungan:
                </span>{" "}
                Dengan membeli produk ini, Anda telah membantu mengurangi limbah
                tekstil dan mendukung ekonomi sirkular yang berkelanjutan.
              </p>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-16 border-t-2 border-gray-200 pt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">
            Ulasan Pembeli
          </h2>
          <div className="space-y-6">
            {[1, 2, 3].map((idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 border-2 border-gray-100"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-semibold text-gray-900">
                      Pembeli Terverifikasi
                    </p>
                    <div className="flex gap-1 mt-1">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className="text-gold">
                          ★
                        </span>
                      ))}
                    </div>
                  </div>
                  <span className="text-sm text-gray-600">
                    2 hari yang lalu
                  </span>
                </div>
                <p className="text-gray-600">
                  Bahan berkualitas sangat baik dan sesuai dengan deskripsi.
                  Pengiriman cepat dan packaging rapi. Sangat puas dengan
                  pembelian ini!
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
