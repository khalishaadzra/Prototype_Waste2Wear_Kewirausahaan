@extends('layouts.app')

@section('title', 'Profil Saya - Waste2Wear')

@section('content')
<div class="bg-gradient-to-r from-teal-50 to-green-50 py-12">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Profile Header -->
        <div class="card mb-8">
            <div class="flex flex-col md:flex-row items-start md:items-center justify-between">
                <div class="flex items-center space-x-6 mb-6 md:mb-0">
                    <!-- Avatar -->
                    <div class="relative">
                        <div class="w-24 h-24 bg-gradient-to-br from-teal-500 to-green-600 rounded-full flex items-center justify-center shadow-lg">
                            <span class="text-white font-bold text-3xl">SA</span>
                        </div>
                        <button class="absolute bottom-0 right-0 bg-teal-600 text-white rounded-full p-2 hover:bg-teal-700">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"></path>
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"></path>
                            </svg>
                        </button>
                    </div>

                    <!-- User Info -->
                    <div>
                        <h1 class="text-3xl font-bold text-gray-800 mb-2">Siti Aminah</h1>
                        <p class="text-gray-600 mb-3">Pengrajin Tas & Fashion | Bergabung sejak Januari 2023</p>
                        <div class="flex items-center space-x-4">
                            <div class="text-center">
                                <p class="text-lg font-bold text-gray-800">4.8</p>
                                <p class="text-xs text-gray-500">Rating</p>
                            </div>
                            <div class="text-center">
                                <p class="text-lg font-bold text-gray-800">2.4K</p>
                                <p class="text-xs text-gray-500">Produk</p>
                            </div>
                            <div class="text-center">
                                <p class="text-lg font-bold text-gray-800">98%</p>
                                <p class="text-xs text-gray-500">Positif</p>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Action Buttons -->
                <div class="flex flex-col space-y-2 w-full md:w-auto">
                    <button class="btn-primary">Edit Profil</button>
                    <button class="btn-secondary">Pengaturan Akun</button>
                </div>
            </div>
        </div>
    </div>
</div>

<!-- Main Content -->
<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <div class="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <!-- Sidebar Navigation -->
        <div class="lg:col-span-1">
            <div class="card sticky top-24">
                <nav class="space-y-2">
                    <a href="#" class="block px-4 py-3 bg-teal-50 text-teal-600 rounded-lg font-semibold border-l-4 border-teal-600">
                        Produk Saya
                    </a>
                    <a href="#" class="block px-4 py-3 text-gray-700 rounded-lg hover:bg-gray-50">
                        Pembelian
                    </a>
                    <a href="#" class="block px-4 py-3 text-gray-700 rounded-lg hover:bg-gray-50">
                        Penjualan
                    </a>
                    <a href="#" class="block px-4 py-3 text-gray-700 rounded-lg hover:bg-gray-50">
                        Favorit
                    </a>
                    <a href="#" class="block px-4 py-3 text-gray-700 rounded-lg hover:bg-gray-50">
                        Ulasan
                    </a>
                    <a href="#" class="block px-4 py-3 text-gray-700 rounded-lg hover:bg-gray-50">
                        Pesan
                    </a>
                    <a href="#" class="block px-4 py-3 text-gray-700 rounded-lg hover:bg-gray-50">
                        Pengaturan
                    </a>
                </nav>
            </div>
        </div>

        <!-- Main Content Area -->
        <div class="lg:col-span-3">
            <!-- Tabs -->
            <div class="flex space-x-4 mb-8 border-b border-gray-200">
                <button class="px-4 py-3 font-semibold text-teal-600 border-b-2 border-teal-600">Semua Produk</button>
                <button class="px-4 py-3 font-semibold text-gray-600 hover:text-teal-600">Aktif</button>
                <button class="px-4 py-3 font-semibold text-gray-600 hover:text-teal-600">Terjual</button>
                <button class="px-4 py-3 font-semibold text-gray-600 hover:text-teal-600">Arsip</button>
            </div>

            <!-- Products Grid -->
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                <!-- Product Card 1 -->
                <div class="card group relative">
                    <div class="absolute top-3 right-3 flex space-x-2 z-10">
                        <button class="bg-white rounded-full p-2 hover:bg-gray-100 shadow">
                            <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                            </svg>
                        </button>
                        <button class="bg-white rounded-full p-2 hover:bg-gray-100 shadow">
                            <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                            </svg>
                        </button>
                    </div>

                    <div class="relative mb-4 overflow-hidden rounded-lg bg-gray-100 h-48">
                        <img src="/placeholder.svg?height=200&width=200" alt="Jaket Denim Vintage" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300">
                        <div class="absolute top-3 left-3">
                            <span class="badge-teal">Aktif</span>
                        </div>
                    </div>
                    <h3 class="font-bold text-gray-800 mb-2">Jaket Denim Vintage</h3>
                    <p class="text-sm text-gray-600 mb-3">Jaket denim klasik yang diubah dengan desain modern</p>
                    <div class="flex justify-between items-center mb-4">
                        <span class="text-2xl font-bold text-teal-600">Rp 250K</span>
                        <span class="text-xs text-gray-500">Terjual: 156</span>
                    </div>
                    <button class="btn-secondary w-full text-sm">Lihat Detail</button>
                </div>

                <!-- Product Card 2 -->
                <div class="card group relative">
                    <div class="absolute top-3 right-3 flex space-x-2 z-10">
                        <button class="bg-white rounded-full p-2 hover:bg-gray-100 shadow">
                            <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                            </svg>
                        </button>
                        <button class="bg-white rounded-full p-2 hover:bg-gray-100 shadow">
                            <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                            </svg>
                        </button>
                    </div>

                    <div class="relative mb-4 overflow-hidden rounded-lg bg-gray-100 h-48">
                        <img src="/placeholder.svg?height=200&width=200" alt="Tas Tangan Ramah Lingkungan" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300">
                        <div class="absolute top-3 left-3">
                            <span class="badge-green">Aktif</span>
                        </div>
                    </div>
                    <h3 class="font-bold text-gray-800 mb-2">Tas Tangan Ramah Lingkungan</h3>
                    <p class="text-sm text-gray-600 mb-3">Dibuat dari plastik daur ulang berkualitas premium</p>
                    <div class="flex justify-between items-center mb-4">
                        <span class="text-2xl font-bold text-teal-600">Rp 180K</span>
                        <span class="text-xs text-gray-500">Terjual: 89</span>
                    </div>
                    <button class="btn-secondary w-full text-sm">Lihat Detail</button>
                </div>

                <!-- Product Card 3 -->
                <div class="card group relative">
                    <div class="absolute top-3 right-3 flex space-x-2 z-10">
                        <button class="bg-white rounded-full p-2 hover:bg-gray-100 shadow">
                            <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                            </svg>
                        </button>
                        <button class="bg-white rounded-full p-2 hover:bg-gray-100 shadow">
                            <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                            </svg>
                        </button>
                    </div>

                    <div class="relative mb-4 overflow-hidden rounded-lg bg-gray-100 h-48">
                        <img src="/placeholder.svg?height=200&width=200" alt="Meja Kayu Daur Ulang" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300">
                        <div class="absolute top-3 left-3">
                            <span class="badge-gold">Aktif</span>
                        </div>
                    </div>
                    <h3 class="font-bold text-gray-800 mb-2">Meja Kayu Daur Ulang</h3>
                    <p class="text-sm text-gray-600 mb-3">Furnitur elegan dari kayu bekas yang diperbaharui</p>
                    <div class="flex justify-between items-center mb-4">
                        <span class="text-2xl font-bold text-teal-600">Rp 1.2M</span>
                        <span class="text-xs text-gray-500">Terjual: 12</span>
                    </div>
                    <button class="btn-secondary w-full text-sm">Lihat Detail</button>
                </div>
            </div>

            <!-- Statistics Section -->
            <div class="card mb-8">
                <h2 class="text-2xl font-bold text-gray-800 mb-6">Statistik Penjualan</h2>
                <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div class="text-center p-4 bg-teal-50 rounded-lg">
                        <p class="text-3xl font-bold text-teal-600">2.4K</p>
                        <p class="text-sm text-gray-600 mt-2">Total Produk</p>
                    </div>
                    <div class="text-center p-4 bg-green-50 rounded-lg">
                        <p class="text-3xl font-bold text-green-600">1.8K</p>
                        <p class="text-sm text-gray-600 mt-2">Terjual</p>
                    </div>
                    <div class="text-center p-4 bg-blue-50 rounded-lg">
                        <p class="text-3xl font-bold text-blue-600">Rp 450M</p>
                        <p class="text-sm text-gray-600 mt-2">Total Penjualan</p>
                    </div>
                    <div class="text-center p-4 bg-yellow-50 rounded-lg">
                        <p class="text-3xl font-bold text-yellow-600">98%</p>
                        <p class="text-sm text-gray-600 mt-2">Rating Positif</p>
                    </div>
                </div>
            </div>

            <!-- Recent Reviews -->
            <div class="card">
                <h2 class="text-2xl font-bold text-gray-800 mb-6">Ulasan Terbaru</h2>
                <div class="space-y-4">
                    <!-- Review 1 -->
                    <div class="pb-4 border-b border-gray-200">
                        <div class="flex items-start justify-between mb-2">
                            <div>
                                <p class="font-semibold text-gray-800">Budi Santoso</p>
                                <p class="text-xs text-gray-500">2 hari yang lalu</p>
                            </div>
                            <span class="text-yellow-400">⭐⭐⭐⭐⭐</span>
                        </div>
                        <p class="text-sm text-gray-600 mb-2">Jaketnya bagus banget! Kualitas jahitan rapi, bahan nyaman, dan pengiriman cepat.</p>
                        <p class="text-xs text-gray-500">Produk: Jaket Denim Vintage</p>
                    </div>

                    <!-- Review 2 -->
                    <div class="pb-4 border-b border-gray-200">
                        <div class="flex items-start justify-between mb-2">
                            <div>
                                <p class="font-semibold text-gray-800">Rina Wijaya</p>
                                <p class="text-xs text-gray-500">1 minggu yang lalu</p>
                            </div>
                            <span class="text-yellow-400">⭐⭐⭐⭐</span>
                        </div>
                        <p class="text-sm text-gray-600 mb-2">Produk sesuai dengan deskripsi. Ukurannya pas, warna bagus.</p>
                        <p class="text-xs text-gray-500">Produk: Tas Tangan Ramah Lingkungan</p>
                    </div>

                    <!-- Review 3 -->
                    <div>
                        <div class="flex items-start justify-between mb-2">
                            <div>
                                <p class="font-semibold text-gray-800">Ahmad Hidayat</p>
                                <p class="text-xs text-gray-500">2 minggu yang lalu</p>
                            </div>
                            <span class="text-yellow-400">⭐⭐⭐⭐⭐</span>
                        </div>
                        <p class="text-sm text-gray-600 mb-2">Suka banget sama konsep daur ulang ini. Akan beli lagi!</p>
                        <p class="text-xs text-gray-500">Produk: Meja Kayu Daur Ulang</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
@endsection
