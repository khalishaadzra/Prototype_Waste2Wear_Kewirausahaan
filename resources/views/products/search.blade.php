@extends('layouts.app')

@section('title', 'Cari Produk - Waste2Wear')

@section('content')
<div class="bg-gradient-to-r from-teal-50 to-green-50 py-8">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Search Header -->
        <div class="mb-8">
            <h1 class="section-title text-3xl md:text-4xl mb-4">Cari Produk Daur Ulang</h1>
            <div class="relative">
                <input type="text" placeholder="Cari produk, penjual, atau kategori..." class="input-field w-full text-lg py-4 pl-5 pr-14" value="">
                <button class="absolute right-4 top-1/2 transform -translate-y-1/2 bg-teal-600 text-white p-2 rounded-lg hover:bg-teal-700">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                    </svg>
                </button>
            </div>
        </div>

        <!-- Quick Filters -->
        <div class="flex flex-wrap gap-2">
            <button class="px-4 py-2 bg-white border-2 border-teal-600 text-teal-600 rounded-full font-medium hover:bg-teal-50">Semua Kategori</button>
            <button class="px-4 py-2 bg-white border-2 border-gray-300 text-gray-700 rounded-full font-medium hover:border-teal-300">Harga Terendah</button>
            <button class="px-4 py-2 bg-white border-2 border-gray-300 text-gray-700 rounded-full font-medium hover:border-teal-300">Rating Tertinggi</button>
            <button class="px-4 py-2 bg-white border-2 border-gray-300 text-gray-700 rounded-full font-medium hover:border-teal-300">Terbaru</button>
        </div>
    </div>
</div>

<!-- Main Content -->
<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <div class="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <!-- Sidebar Filters -->
        <div class="lg:col-span-1">
            <div class="card sticky top-24">
                <h3 class="font-bold text-lg text-gray-800 mb-6">Filter</h3>

                <!-- Category Filter -->
                <div class="mb-6">
                    <h4 class="font-semibold text-gray-800 mb-3">Kategori</h4>
                    <div class="space-y-2">
                        <label class="flex items-center space-x-2 cursor-pointer">
                            <input type="checkbox" class="w-4 h-4 text-teal-600 rounded" checked>
                            <span class="text-gray-700">Fashion (245)</span>
                        </label>
                        <label class="flex items-center space-x-2 cursor-pointer">
                            <input type="checkbox" class="w-4 h-4 text-teal-600 rounded">
                            <span class="text-gray-700">Dekorasi (189)</span>
                        </label>
                        <label class="flex items-center space-x-2 cursor-pointer">
                            <input type="checkbox" class="w-4 h-4 text-teal-600 rounded">
                            <span class="text-gray-700">Furnitur (156)</span>
                        </label>
                        <label class="flex items-center space-x-2 cursor-pointer">
                            <input type="checkbox" class="w-4 h-4 text-teal-600 rounded">
                            <span class="text-gray-700">Seni & Kerajinan (312)</span>
                        </label>
                        <label class="flex items-center space-x-2 cursor-pointer">
                            <input type="checkbox" class="w-4 h-4 text-teal-600 rounded">
                            <span class="text-gray-700">Elektronik (78)</span>
                        </label>
                    </div>
                </div>

                <div class="divider"></div>

                <!-- Price Range Filter -->
                <div class="mb-6">
                    <h4 class="font-semibold text-gray-800 mb-3">Harga</h4>
                    <div class="space-y-2">
                        <label class="flex items-center space-x-2 cursor-pointer">
                            <input type="checkbox" class="w-4 h-4 text-teal-600 rounded">
                            <span class="text-gray-700">Rp 0 - Rp 100K</span>
                        </label>
                        <label class="flex items-center space-x-2 cursor-pointer">
                            <input type="checkbox" class="w-4 h-4 text-teal-600 rounded">
                            <span class="text-gray-700">Rp 100K - Rp 500K</span>
                        </label>
                        <label class="flex items-center space-x-2 cursor-pointer">
                            <input type="checkbox" class="w-4 h-4 text-teal-600 rounded">
                            <span class="text-gray-700">Rp 500K - Rp 1M</span>
                        </label>
                        <label class="flex items-center space-x-2 cursor-pointer">
                            <input type="checkbox" class="w-4 h-4 text-teal-600 rounded">
                            <span class="text-gray-700">Rp 1M+</span>
                        </label>
                    </div>
                </div>

                <div class="divider"></div>

                <!-- Rating Filter -->
                <div class="mb-6">
                    <h4 class="font-semibold text-gray-800 mb-3">Rating</h4>
                    <div class="space-y-2">
                        <label class="flex items-center space-x-2 cursor-pointer">
                            <input type="checkbox" class="w-4 h-4 text-teal-600 rounded">
                            <span class="text-gray-700">⭐⭐⭐⭐⭐ (5.0)</span>
                        </label>
                        <label class="flex items-center space-x-2 cursor-pointer">
                            <input type="checkbox" class="w-4 h-4 text-teal-600 rounded">
                            <span class="text-gray-700">⭐⭐⭐⭐ (4.0+)</span>
                        </label>
                        <label class="flex items-center space-x-2 cursor-pointer">
                            <input type="checkbox" class="w-4 h-4 text-teal-600 rounded">
                            <span class="text-gray-700">⭐⭐⭐ (3.0+)</span>
                        </label>
                    </div>
                </div>

                <div class="divider"></div>

                <!-- Material Filter -->
                <div class="mb-6">
                    <h4 class="font-semibold text-gray-800 mb-3">Bahan Asal</h4>
                    <div class="space-y-2">
                        <label class="flex items-center space-x-2 cursor-pointer">
                            <input type="checkbox" class="w-4 h-4 text-teal-600 rounded">
                            <span class="text-gray-700">Plastik Daur Ulang</span>
                        </label>
                        <label class="flex items-center space-x-2 cursor-pointer">
                            <input type="checkbox" class="w-4 h-4 text-teal-600 rounded">
                            <span class="text-gray-700">Kayu Bekas</span>
                        </label>
                        <label class="flex items-center space-x-2 cursor-pointer">
                            <input type="checkbox" class="w-4 h-4 text-teal-600 rounded">
                            <span class="text-gray-700">Kain Sisa</span>
                        </label>
                        <label class="flex items-center space-x-2 cursor-pointer">
                            <input type="checkbox" class="w-4 h-4 text-teal-600 rounded">
                            <span class="text-gray-700">Logam Daur Ulang</span>
                        </label>
                    </div>
                </div>

                <!-- Reset Button -->
                <button class="btn-secondary w-full">Reset Filter</button>
            </div>
        </div>

        <!-- Products Grid -->
        <div class="lg:col-span-3">
            <!-- Results Info -->
            <div class="flex justify-between items-center mb-6">
                <p class="text-gray-600">Menampilkan <span class="font-bold">24</span> dari <span class="font-bold">245</span> produk</p>
                <select class="input-field w-40">
                    <option>Urutkan: Relevan</option>
                    <option>Harga Terendah</option>
                    <option>Harga Tertinggi</option>
                    <option>Rating Tertinggi</option>
                    <option>Terbaru</option>
                </select>
            </div>

            <!-- Products Grid -->
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <!-- Product Card 1 -->
                <div class="card group cursor-pointer">
                    <div class="relative mb-4 overflow-hidden rounded-lg bg-gray-100 h-48">
                        <img src="/placeholder.svg?height=200&width=200" alt="Jaket Denim Vintage" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300">
                        <div class="absolute top-3 right-3">
                            <span class="badge-teal">Baru</span>
                        </div>
                        <button class="absolute top-3 left-3 bg-white rounded-full p-2 hover:bg-gray-100">
                            <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                            </svg>
                        </button>
                    </div>
                    <h3 class="font-bold text-gray-800 mb-2">Jaket Denim Vintage</h3>
                    <p class="text-sm text-gray-600 mb-3">Jaket denim klasik yang diubah dengan desain modern</p>
                    <div class="flex items-center space-x-2 mb-3">
                        <span class="text-xs text-gray-500">⭐ 4.8</span>
                        <span class="text-xs text-gray-500">(24 ulasan)</span>
                    </div>
                    <div class="flex justify-between items-center mb-4">
                        <span class="text-2xl font-bold text-teal-600">Rp 250K</span>
                        <span class="text-xs text-gray-500">Stok: 5</span>
                    </div>
                    <button class="btn-primary w-full text-sm">Lihat Detail</button>
                </div>

                <!-- Product Card 2 -->
                <div class="card group cursor-pointer">
                    <div class="relative mb-4 overflow-hidden rounded-lg bg-gray-100 h-48">
                        <img src="/placeholder.svg?height=200&width=200" alt="Tas Tangan Ramah Lingkungan" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300">
                        <div class="absolute top-3 right-3">
                            <span class="badge-green">Populer</span>
                        </div>
                        <button class="absolute top-3 left-3 bg-white rounded-full p-2 hover:bg-gray-100">
                            <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                            </svg>
                        </button>
                    </div>
                    <h3 class="font-bold text-gray-800 mb-2">Tas Tangan Ramah Lingkungan</h3>
                    <p class="text-sm text-gray-600 mb-3">Dibuat dari plastik daur ulang berkualitas premium</p>
                    <div class="flex items-center space-x-2 mb-3">
                        <span class="text-xs text-gray-500">⭐ 4.9</span>
                        <span class="text-xs text-gray-500">(56 ulasan)</span>
                    </div>
                    <div class="flex justify-between items-center mb-4">
                        <span class="text-2xl font-bold text-teal-600">Rp 180K</span>
                        <span class="text-xs text-gray-500">Stok: 12</span>
                    </div>
                    <button class="btn-primary w-full text-sm">Lihat Detail</button>
                </div>

                <!-- Product Card 3 -->
                <div class="card group cursor-pointer">
                    <div class="relative mb-4 overflow-hidden rounded-lg bg-gray-100 h-48">
                        <img src="/placeholder.svg?height=200&width=200" alt="Meja Kayu Daur Ulang" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300">
                        <div class="absolute top-3 right-3">
                            <span class="badge-gold">Premium</span>
                        </div>
                        <button class="absolute top-3 left-3 bg-white rounded-full p-2 hover:bg-gray-100">
                            <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                            </svg>
                        </button>
                    </div>
                    <h3 class="font-bold text-gray-800 mb-2">Meja Kayu Daur Ulang</h3>
                    <p class="text-sm text-gray-600 mb-3">Furnitur elegan dari kayu bekas yang diperbaharui</p>
                    <div class="flex items-center space-x-2 mb-3">
                        <span class="text-xs text-gray-500">⭐ 5.0</span>
                        <span class="text-xs text-gray-500">(12 ulasan)</span>
                    </div>
                    <div class="flex justify-between items-center mb-4">
                        <span class="text-2xl font-bold text-teal-600">Rp 1.2M</span>
                        <span class="text-xs text-gray-500">Stok: 2</span>
                    </div>
                    <button class="btn-primary w-full text-sm">Lihat Detail</button>
                </div>

                <!-- Product Card 4 -->
                <div class="card group cursor-pointer">
                    <div class="relative mb-4 overflow-hidden rounded-lg bg-gray-100 h-48">
                        <img src="/placeholder.svg?height=200&width=200" alt="Vas Keramik Seni" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300">
                        <div class="absolute top-3 right-3">
                            <span class="badge-teal">Terbatas</span>
                        </div>
                        <button class="absolute top-3 left-3 bg-white rounded-full p-2 hover:bg-gray-100">
                            <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                            </svg>
                        </button>
                    </div>
                    <h3 class="font-bold text-gray-800 mb-2">Vas Keramik Seni</h3>
                    <p class="text-sm text-gray-600 mb-3">Karya seni keramik dari bahan daur ulang</p>
                    <div class="flex items-center space-x-2 mb-3">
                        <span class="text-xs text-gray-500">⭐ 4.7</span>
                        <span class="text-xs text-gray-500">(18 ulasan)</span>
                    </div>
                    <div class="flex justify-between items-center mb-4">
                        <span class="text-2xl font-bold text-teal-600">Rp 320K</span>
                        <span class="text-xs text-gray-500">Stok: 3</span>
                    </div>
                    <button class="btn-primary w-full text-sm">Lihat Detail</button>
                </div>

                <!-- Product Card 5 -->
                <div class="card group cursor-pointer">
                    <div class="relative mb-4 overflow-hidden rounded-lg bg-gray-100 h-48">
                        <img src="/placeholder.svg?height=200&width=200" alt="Sepatu Sneaker Upcycled" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300">
                        <div class="absolute top-3 right-3">
                            <span class="badge-green">Trending</span>
                        </div>
                        <button class="absolute top-3 left-3 bg-white rounded-full p-2 hover:bg-gray-100">
                            <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                            </svg>
                        </button>
                    </div>
                    <h3 class="font-bold text-gray-800 mb-2">Sepatu Sneaker Upcycled</h3>
                    <p class="text-sm text-gray-600 mb-3">Sepatu olahraga dari bahan daur ulang berkualitas</p>
                    <div class="flex items-center space-x-2 mb-3">
                        <span class="text-xs text-gray-500">⭐ 4.6</span>
                        <span class="text-xs text-gray-500">(34 ulasan)</span>
                    </div>
                    <div class="flex justify-between items-center mb-4">
                        <span class="text-2xl font-bold text-teal-600">Rp 420K</span>
                        <span class="text-xs text-gray-500">Stok: 8</span>
                    </div>
                    <button class="btn-primary w-full text-sm">Lihat Detail</button>
                </div>

                <!-- Product Card 6 -->
                <div class="card group cursor-pointer">
                    <div class="relative mb-4 overflow-hidden rounded-lg bg-gray-100 h-48">
                        <img src="/placeholder.svg?height=200&width=200" alt="Lampu Gantung Kreatif" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300">
                        <div class="absolute top-3 right-3">
                            <span class="badge-teal">Baru</span>
                        </div>
                        <button class="absolute top-3 left-3 bg-white rounded-full p-2 hover:bg-gray-100">
                            <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                            </svg>
                        </button>
                    </div>
                    <h3 class="font-bold text-gray-800 mb-2">Lampu Gantung Kreatif</h3>
                    <p class="text-sm text-gray-600 mb-3">Lampu dekoratif dari botol kaca daur ulang</p>
                    <div class="flex items-center space-x-2 mb-3">
                        <span class="text-xs text-gray-500">⭐ 4.8</span>
                        <span class="text-xs text-gray-500">(22 ulasan)</span>
                    </div>
                    <div class="flex justify-between items-center mb-4">
                        <span class="text-2xl font-bold text-teal-600">Rp 280K</span>
                        <span class="text-xs text-gray-500">Stok: 6</span>
                    </div>
                    <button class="btn-primary w-full text-sm">Lihat Detail</button>
                </div>
            </div>

            <!-- Pagination -->
            <div class="flex justify-center items-center space-x-2 mt-12">
                <button class="px-3 py-2 border-2 border-gray-300 rounded-lg hover:border-teal-600">←</button>
                <button class="px-4 py-2 bg-teal-600 text-white rounded-lg font-medium">1</button>
                <button class="px-4 py-2 border-2 border-gray-300 rounded-lg hover:border-teal-600">2</button>
                <button class="px-4 py-2 border-2 border-gray-300 rounded-lg hover:border-teal-600">3</button>
                <span class="text-gray-600">...</span>
                <button class="px-4 py-2 border-2 border-gray-300 rounded-lg hover:border-teal-600">10</button>
                <button class="px-3 py-2 border-2 border-gray-300 rounded-lg hover:border-teal-600">→</button>
            </div>
        </div>
    </div>
</div>
@endsection
