"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"

export default function CreateProductPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [showSuccessModal, setShowSuccessModal] = useState(false)
  const [formData, setFormData] = useState({
    productName: "",
    category: "",
    originalMaterial: "",
    condition: "",
    description: "",
    story: "",
    price: "",
    stock: "",
    size: "",
    color: "",
    weight: "",
    shippingOption: "standard",
  })

  const [images, setImages] = useState<string[]>([])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files) {
      const newImages = Array.from(files).map((file) => URL.createObjectURL(file))
      setImages((prev) => [...prev, ...newImages])
    }
  }

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Product submitted:", { ...formData, images })

    // Show success modal
    setShowSuccessModal(true)

    // Redirect to home after 2 seconds
    setTimeout(() => {
      router.push("/")
    }, 2000)
  }

  const steps = [
    { number: 1, title: "Informasi Bahan" },
    { number: 2, title: "Foto Bahan" },
    { number: 3, title: "Deskripsi & Detail" },
    { number: 4, title: "Harga & Pengiriman" },
  ]

  return (
    <div className="bg-ivory min-h-screen py-12 px-4">
      {showSuccessModal && (
      <div className="fixed inset-0 backdrop-blur-sm bg-white/40 flex items-center justify-center z-50 animate-fade-in">
        <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4 text-center shadow-2xl transform animate-scale-up">
          <div className="text-6xl mb-4 text-green-600">✓</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Produk Berhasil Dipublikasikan!</h2>
          <p className="text-gray-600 mb-6">
            Produk Anda telah berhasil ditambahkan ke marketplace. Anda akan diarahkan ke halaman utama dalam beberapa
            detik.
          </p>
          <div className="flex items-center justify-center gap-2 text-teal-600">
            <div className="w-2 h-2 bg-teal-600 rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-teal-600 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
            <div className="w-2 h-2 bg-teal-600 rounded-full animate-bounce" style={{ animationDelay: "0.4s" }}></div>
          </div>
        </div>
      </div>
    )}

      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Jual Limbah Tekstil Anda</h1>
          <p className="text-lg text-gray-600">
            Bagikan limbah tekstil berkualitas Anda dan hubungkan dengan produsen kreatif
          </p>
        </div>

        {/* Progress Steps */}
        <div className="mb-12">
          <div className="flex justify-between items-start mb-8 relative">
            {steps.map((s, index) => (
              <div key={s.number} className="flex flex-col items-center flex-1 relative">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg mb-2 transition-colors relative z-10 ${
                    step >= s.number ? "bg-teal-600 text-white" : "bg-gray-200 text-gray-600"
                  }`}
                >
                  {s.number}
                </div>
                <p
                  className={`text-sm font-semibold text-center ${step >= s.number ? "text-teal-600" : "text-gray-600"}`}
                >
                  {s.title}
                </p>
                {index < steps.length - 1 && (
                  <div
                    className={`absolute top-6 left-1/2 w-full h-1 transition-colors ${
                      step > s.number ? "bg-teal-600" : "bg-gray-200"
                    }`}
                    style={{ width: "calc(100% - 1.5rem)" }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm p-8">
          {/* Step 1: Basic Info */}
          {step === 1 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Informasi Bahan Tekstil</h2>

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Nama Bahan Tekstil *</label>
                <input
                  type="text"
                  name="productName"
                  value={formData.productName}
                  onChange={handleInputChange}
                  placeholder="Contoh: Limbah Kain Katun Premium, Sisa Denim Berkualitas"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-teal-600"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Jenis Bahan *</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-teal-600"
                    required
                  >
                    <option value="">Pilih Jenis Bahan</option>
                    <option value="kain-katun">Kain Katun</option>
                    <option value="denim">Denim</option>
                    <option value="pakaian-bekas">Pakaian Bekas</option>
                    <option value="limbah-konveksi">Limbah Konveksi</option>
                    <option value="kain-spesial">Kain Spesial</option>
                    <option value="lainnya">Lainnya</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Kondisi Bahan *</label>
                  <select
                    name="condition"
                    value={formData.condition}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-teal-600"
                    required
                  >
                    <option value="">Pilih Kondisi</option>
                    <option value="berkualitas">Berkualitas Tinggi</option>
                    <option value="sangat-baik">Sangat Baik</option>
                    <option value="baik">Baik</option>
                    <option value="cukup">Cukup</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Asal Bahan Tekstil *</label>
                <input
                  type="text"
                  name="originalMaterial"
                  value={formData.originalMaterial}
                  onChange={handleInputChange}
                  placeholder="Contoh: Limbah pabrik tekstil, Pakaian bekas pilihan, Sisa konveksi"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-teal-600"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Warna/Motif</label>
                  <input
                    type="text"
                    name="color"
                    value={formData.color}
                    onChange={handleInputChange}
                    placeholder="Contoh: Campuran, Putih, Biru"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-teal-600"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Kuantitas</label>
                  <input
                    type="text"
                    name="size"
                    value={formData.size}
                    onChange={handleInputChange}
                    placeholder="Contoh: 50 kg, 100 pcs"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-teal-600"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Berat Total (kg)</label>
                  <input
                    type="number"
                    name="weight"
                    value={formData.weight}
                    onChange={handleInputChange}
                    placeholder="Contoh: 50"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-teal-600"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Photos */}
          {step === 2 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Foto Bahan Tekstil</h2>

              <div className="border-2 border-dashed border-teal-300 rounded-2xl p-8 text-center bg-teal-50">
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                  id="imageUpload"
                />
                <label htmlFor="imageUpload" className="cursor-pointer">
                  <div className="text-4xl mb-3">📸</div>
                  <p className="text-lg font-semibold text-gray-900 mb-2">Drag & drop foto bahan di sini</p>
                  <p className="text-gray-600">atau klik untuk memilih file</p>
                  <p className="text-sm text-gray-500 mt-2">Format: JPG, PNG (Max 5MB per file)</p>
                </label>
              </div>

              {images.length > 0 && (
                <div>
                  <p className="font-semibold text-gray-900 mb-4">Foto yang Diunggah ({images.length})</p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {images.map((image, index) => (
                      <div key={index} className="relative group">
                        <img
                          src={image || "/placeholder.svg"}
                          alt={`Foto ${index + 1}`}
                          className="w-full h-32 object-cover rounded-lg"
                        />
                        <button
                          type="button"
                          onClick={() => removeImage(index)}
                          className="absolute top-2 right-2 bg-red-600 text-white rounded-full w-8 h-8 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="p-4 bg-blue-50 rounded-xl border-l-4 border-blue-600">
                <p className="text-sm text-blue-900">
                  <span className="font-semibold">Tips:</span> Unggah foto dari berbagai sudut untuk menunjukkan kondisi
                  bahan dengan jelas. Foto pertama akan menjadi thumbnail.
                </p>
              </div>
            </div>
          )}

          {/* Step 3: Description & Story */}
          {step === 3 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Deskripsi & Detail Bahan</h2>

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Deskripsi Bahan Tekstil *</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Jelaskan detail bahan, komposisi, kondisi, dan kegunaan..."
                  rows={5}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-teal-600"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Cerita Asal Bahan *</label>
                <textarea
                  name="story"
                  value={formData.story}
                  onChange={handleInputChange}
                  placeholder="Ceritakan asal bahan ini. Dari mana bahan ini berasal? Bagaimana kondisinya? Apa potensi penggunaannya?"
                  rows={6}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-teal-600"
                  required
                />
              </div>

              <div className="p-4 bg-green-50 rounded-xl border-l-4 border-green-600">
                <p className="text-sm text-green-900">
                  <span className="font-semibold">Cerita yang Menarik:</span> Produsen lebih tertarik pada bahan dengan
                  cerita yang jelas. Jelaskan asal bahan, kualitas, dan potensi penggunaannya.
                </p>
              </div>
            </div>
          )}

          {/* Step 4: Price & Shipping */}
          {step === 4 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Harga & Pengiriman</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Harga per Unit (Rp) *</label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    placeholder="Contoh: 250000"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-teal-600"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Stok Tersedia *</label>
                  <input
                    type="number"
                    name="stock"
                    value={formData.stock}
                    onChange={handleInputChange}
                    placeholder="Contoh: 5"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-teal-600"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Opsi Pengiriman *</label>
                <div className="space-y-3">
                  {[
                    { value: "standard", label: "Standar (3-5 hari)", price: "Rp 15.000" },
                    { value: "express", label: "Express (1-2 hari)", price: "Rp 30.000" },
                    { value: "pickup", label: "Ambil Sendiri", price: "Gratis" },
                  ].map((option) => (
                    <label
                      key={option.value}
                      className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-xl cursor-pointer hover:border-teal-600 transition-colors"
                    >
                      <input
                        type="radio"
                        name="shippingOption"
                        value={option.value}
                        checked={formData.shippingOption === option.value}
                        onChange={handleInputChange}
                        className="w-4 h-4"
                      />
                      <div className="flex-1">
                        <p className="font-semibold text-gray-900">{option.label}</p>
                      </div>
                      <p className="text-teal-600 font-semibold">{option.price}</p>
                    </label>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-yellow-50 rounded-xl border-l-4 border-yellow-600">
                <p className="text-sm text-yellow-900">
                  <span className="font-semibold">Harga Kompetitif:</span> Periksa harga bahan serupa untuk memastikan
                  harga Anda kompetitif dan menarik bagi produsen.
                </p>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between gap-4 mt-8 pt-8 border-t border-gray-200">
            <button
              type="button"
              onClick={() => setStep(Math.max(1, step - 1))}
              disabled={step === 1}
              className="px-6 py-3 bg-gray-200 text-gray-900 rounded-xl font-semibold hover:bg-gray-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              ← Sebelumnya
            </button>

            {step < 4 ? (
              <button
                type="button"
                onClick={() => setStep(step + 1)}
                className="px-6 py-3 bg-teal-600 text-white rounded-xl font-semibold hover:bg-teal-700 transition-colors"
              >
                Selanjutnya →
              </button>
            ) : (
              <button
                type="submit"
                className="px-6 py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition-colors"
              >
                Publikasikan Produk
              </button>
            )}
          </div>
        </form>

        {/* Tips Section */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="text-4xl mb-3">💡</div>
            <h3 className="font-semibold text-gray-900 mb-2">Deskripsi Jelas</h3>
            <p className="text-sm text-gray-600">
              Jelaskan detail bahan dengan jelas agar produsen memahami kualitas dan potensi penggunaannya.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="text-4xl mb-3">📸</div>
            <h3 className="font-semibold text-gray-900 mb-2">Foto Berkualitas</h3>
            <p className="text-sm text-gray-600">
              Gunakan foto yang jelas dari berbagai sudut untuk menampilkan kondisi bahan dengan baik.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="text-4xl mb-3">🌱</div>
            <h3 className="font-semibold text-gray-900 mb-2">Cerita Unik</h3>
            <p className="text-sm text-gray-600">
              Bagikan cerita asal bahan Anda untuk membuat produsen terhubung dan tertarik dengan bahan Anda.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
