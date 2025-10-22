"use client"

import type React from "react"

import Link from "next/link"
import Image from "next/image"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/app/auth-context"

export default function RegisterPage() {
  const router = useRouter()
  const { login } = useAuth()
  const [accountType, setAccountType] = useState("buyer")
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    agreeTerms: false,
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    try {
      // Validasi input
      if (!formData.name || !formData.email || !formData.password || !formData.phone) {
        setError("Semua field harus diisi")
        setIsLoading(false)
        return
      }

      // Validasi password match
      if (formData.password !== formData.confirmPassword) {
        setError("Kata sandi tidak cocok")
        setIsLoading(false)
        return
      }

      // Validasi password length
      if (formData.password.length < 6) {
        setError("Kata sandi minimal 6 karakter")
        setIsLoading(false)
        return
      }

      // Validasi terms
      if (!formData.agreeTerms) {
        setError("Anda harus menyetujui Syarat & Ketentuan")
        setIsLoading(false)
        return
      }

      // Simulasi delay API call
      await new Promise((resolve) => setTimeout(resolve, 1500))

      login(formData.email, formData.name)
      console.log("Register attempt:", { accountType, ...formData })
      setSuccess(true)

      // Redirect ke home page setelah 1 detik
      setTimeout(() => {
        router.push("/home")
      }, 1000)
    } catch (err) {
      setError("Terjadi kesalahan saat mendaftar. Silakan coba lagi.")
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-green-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 relative rounded-lg overflow-hidden">
              <Image src="/images/logo-waste2wear.png" alt="Waste2Wear Logo" fill className="object-contain" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Waste2Wear</h1>
          <p className="text-gray-600 mt-2">Buat akun baru Anda</p>
        </div>

        {/* Register Form */}
        <div className="bg-white rounded-3xl shadow-lg p-8 mb-6">
          {success && (
            <div className="mb-6 p-4 bg-green-50 border-2 border-green-200 rounded-xl">
              <p className="text-green-700 font-semibold text-center">Pendaftaran berhasil! Mengalihkan...</p>
            </div>
          )}

          {error && (
            <div className="mb-6 p-4 bg-red-50 border-2 border-red-200 rounded-xl">
              <p className="text-red-700 font-semibold text-center">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Account Type Selection */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-3">Tipe Akun</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setAccountType("buyer")}
                  disabled={isLoading}
                  className={`py-3 px-4 rounded-xl font-semibold transition-colors disabled:opacity-50 ${
                    accountType === "buyer" ? "bg-teal-600 text-white" : "bg-gray-100 text-gray-900 hover:bg-gray-200"
                  }`}
                >
                  Pembeli
                </button>
                <button
                  type="button"
                  onClick={() => setAccountType("seller")}
                  disabled={isLoading}
                  className={`py-3 px-4 rounded-xl font-semibold transition-colors disabled:opacity-50 ${
                    accountType === "seller" ? "bg-teal-600 text-white" : "bg-gray-100 text-gray-900 hover:bg-gray-200"
                  }`}
                >
                  Penjual
                </button>
              </div>
            </div>

            {/* Name */}
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-gray-900 mb-2">
                Nama Lengkap
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Nama Anda"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-teal-600 transition-colors disabled:bg-gray-100"
                disabled={isLoading}
                required
              />
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-gray-900 mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="nama@email.com"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-teal-600 transition-colors disabled:bg-gray-100"
                disabled={isLoading}
                required
              />
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="phone" className="block text-sm font-semibold text-gray-900 mb-2">
                Nomor Telepon
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+62 812-3456-7890"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-teal-600 transition-colors disabled:bg-gray-100"
                disabled={isLoading}
                required
              />
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-gray-900 mb-2">
                Kata Sandi
              </label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-teal-600 transition-colors disabled:bg-gray-100"
                disabled={isLoading}
                required
              />
            </div>

            {/* Confirm Password */}
            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-semibold text-gray-900 mb-2">
                Konfirmasi Kata Sandi
              </label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-teal-600 transition-colors disabled:bg-gray-100"
                disabled={isLoading}
                required
              />
            </div>

            {/* Terms & Conditions */}
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                name="agreeTerms"
                checked={formData.agreeTerms}
                onChange={handleChange}
                className="w-4 h-4 rounded border-gray-300 text-teal-600 focus:ring-teal-500 mt-1"
                disabled={isLoading}
                required
              />
              <span className="text-sm text-gray-600">
                Saya setuju dengan{" "}
                <Link href="#" className="text-teal-600 hover:text-teal-700 font-medium">
                  Syarat & Ketentuan
                </Link>{" "}
                dan{" "}
                <Link href="#" className="text-teal-600 hover:text-teal-700 font-medium">
                  Kebijakan Privasi
                </Link>
              </span>
            </label>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 bg-teal-600 text-white rounded-xl font-semibold hover:bg-teal-700 transition-colors disabled:bg-teal-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <svg
                    className="animate-spin h-5 w-5"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Sedang mendaftar...
                </>
              ) : (
                "Daftar"
              )}
            </button>
          </form>
        </div>

        {/* Login Link */}
        <div className="text-center">
          <p className="text-gray-600">
            Sudah punya akun?{" "}
            <Link href="/login" className="text-teal-600 font-semibold hover:text-teal-700">
              Masuk di sini
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
