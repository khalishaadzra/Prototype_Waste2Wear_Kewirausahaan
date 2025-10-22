"use client"

import Link from "next/link"
import Image from "next/image"
import { useState } from "react"
import { useAuth } from "@/app/auth-context"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

export default function CheckoutPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const [isProcessing, setIsProcessing] = useState(false)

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

  // Mock cart data - in real app, this would come from state/context
  const cartItems = [
    {
      id: 1,
      name: "Kain Perca Katun Premium 50kg",
      price: 250000,
      quantity: 2,
      image: "/limbah-kain-katun-premium.jpg",
      seller: "PT Tekstil Jaya",
    },
    {
      id: 2,
      name: "Sisa Produksi Denim Berkualitas",
      price: 180000,
      quantity: 1,
      image: "/denim-waste-rolls.jpg",
      seller: "Konveksi Bandung",
    },
  ];

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shippingCost = 50000
  const tax = Math.round(subtotal * 0.1)
  const total = subtotal + shippingCost + tax

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price)
  }

  const handleCheckout = async () => {
    setIsProcessing(true)
    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsProcessing(false)
    // In real app, redirect to payment gateway or success page
    alert("Pesanan berhasil dibuat! Silakan lanjutkan ke pembayaran.")
  }

  return (
    <div className="bg-ivory min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link href="/products/search" className="text-teal-600 hover:text-teal-700 font-semibold mb-4 inline-block">
            ← Kembali ke Belanja
          </Link>
          <h1 className="text-4xl font-bold text-gray-900">Checkout</h1>
          <p className="text-gray-600 mt-2">Selesaikan pembelian bahan tekstil Anda</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Checkout Form */}
          <div className="lg:col-span-2 space-y-8">
            {/* Shipping Address */}
            <div className="bg-white rounded-2xl p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Alamat Pengiriman</h2>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">Nama Lengkap</label>
                    <input
                      type="text"
                      defaultValue={user?.name || ""}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-teal-600"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">Nomor Telepon</label>
                    <input
                      type="tel"
                      placeholder="+62 812 3456 7890"
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-teal-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Alamat Lengkap</label>
                  <textarea
                    placeholder="Jalan, Nomor, Kelurahan, Kecamatan"
                    rows={3}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-teal-600"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">Provinsi</label>
                    <select className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-teal-600">
                      <option>Pilih Provinsi</option>
                      <option>Jawa Barat</option>
                      <option>Jawa Timur</option>
                      <option>DKI Jakarta</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">Kota</label>
                    <select className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-teal-600">
                      <option>Pilih Kota</option>
                      <option>Bandung</option>
                      <option>Jakarta</option>
                      <option>Surabaya</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">Kode Pos</label>
                    <input
                      type="text"
                      placeholder="40123"
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-teal-600"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Shipping Method */}
            <div className="bg-white rounded-2xl p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Metode Pengiriman</h2>
              <div className="space-y-3">
                {[
                  { id: "standard", label: "Standar (3-5 hari)", price: 50000 },
                  { id: "express", label: "Express (1-2 hari)", price: 100000 },
                  { id: "overnight", label: "Overnight", price: 150000 },
                ].map((method) => (
                  <label
                    key={method.id}
                    className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-xl cursor-pointer hover:border-teal-600 transition-colors"
                  >
                    <input type="radio" name="shipping" defaultChecked={method.id === "standard"} className="w-4 h-4" />
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900">{method.label}</p>
                    </div>
                    <p className="text-teal-600 font-semibold">{formatPrice(method.price)}</p>
                  </label>
                ))}
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white rounded-2xl p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Metode Pembayaran</h2>
              <div className="space-y-3">
                {[
                  { id: "transfer", label: "Transfer Bank", icon: "🏦" },
                  { id: "ewallet", label: "E-Wallet (GCash, Dana, OVO)", icon: "📱" },
                  { id: "card", label: "Kartu Kredit/Debit", icon: "💳" },
                ].map((method) => (
                  <label
                    key={method.id}
                    className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-xl cursor-pointer hover:border-teal-600 transition-colors"
                  >
                    <input type="radio" name="payment" defaultChecked={method.id === "transfer"} className="w-4 h-4" />
                    <span className="text-2xl">{method.icon}</span>
                    <p className="font-semibold text-gray-900">{method.label}</p>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-8 sticky top-24">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Ringkasan Pesanan</h2>

              {/* Cart Items */}
              <div className="space-y-4 mb-6 pb-6 border-b border-gray-200">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-200 shrink-0">
                      <Image
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        width={64}
                        height={64}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-gray-900 line-clamp-2">{item.name}</p>
                      <p className="text-xs text-gray-600 mb-1">{item.seller}</p>
                      <p className="text-sm font-semibold text-teal-600">
                        {item.quantity}x {formatPrice(item.price)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Price Breakdown */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-semibold text-gray-900">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Pengiriman</span>
                  <span className="font-semibold text-gray-900">{formatPrice(shippingCost)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Pajak (10%)</span>
                  <span className="font-semibold text-gray-900">{formatPrice(tax)}</span>
                </div>
              </div>

              {/* Total */}
              <div className="p-4 bg-teal-50 rounded-xl mb-6 border-2 border-teal-200">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-gray-900">Total</span>
                  <span className="text-2xl font-bold text-teal-600">{formatPrice(total)}</span>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                onClick={handleCheckout}
                disabled={isProcessing}
                className="w-full py-3 bg-teal-600 text-white rounded-xl font-semibold hover:bg-teal-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isProcessing ? "Memproses..." : "Lanjutkan ke Pembayaran"}
              </button>

              <p className="text-xs text-gray-600 text-center mt-4">
                Dengan melanjutkan, Anda setuju dengan syarat dan ketentuan kami
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
