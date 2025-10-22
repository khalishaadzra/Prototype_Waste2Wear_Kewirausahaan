@extends('layouts.app')

@section('title', 'Beranda - Waste2Wear')

@section('content')
<!-- Hero Section -->
<section class="bg-gradient-to-r from-teal-50 to-green-50 py-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <!-- Left Content -->
            <div>
                <h1 class="section-title text-4xl md:text-5xl mb-6">
                    Ubah Barang Lama Menjadi Karya Seni
                </h1>
                <p class="text-gray-600 text-lg mb-8 leading-relaxed">
                    Selamat datang di Waste2Wear, platform revolusioner untuk membeli dan menjual produk daur ulang berkualitas tinggi. Setiap produk memiliki cerita transformasi yang menginspirasi.
                </p>
                <div class="flex flex-col sm:flex-row gap-4">
                    <button class="btn-primary">Jelajahi Produk</button>
                    <button class="btn-secondary">Mulai Berjualan</button>
                </div>
            </div>

            <!-- Right Image -->
            <div class="relative">
                <div class="bg-white rounded-2xl p-8 shadow-lg">
                    <img src="/placeholder.svg?height=400&width=400" alt="Produk Daur Ulang" class="w-full rounded-xl">
                </div>
            </div>
        </div>
    </div>
</section>

<!-- Featured Products Section -->
<section class="py-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
            <h2 class="section-title text-3xl md:text-4xl">Produk Unggulan</h2>
            <p class="section-subtitle">Koleksi terbaik dari penjual kami yang telah dipercaya</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <!-- Product Card 1 -->
            <div class="card group">
                <div class="relative mb-4 overflow-hidden rounded-lg bg-gray-100 h-48">
                    <img src="/placeholder.svg?height=200&width=200" alt="Jaket Denim Vintage" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300">
                    <div class="absolute top-3 right-3">
                        <span class="badge-teal">Baru</span>
                    </div>
                </div>
                <h3 class="font-bold text-gray-800 mb-2">Jaket Denim Vintage</h3>
                <p class="text-sm text-gray-600 mb-3">Jaket denim klasik yang diubah dengan desain modern</p>
                <div class="flex justify-between items-center mb-4">
                    <span class="text-2xl font-bold text-teal-600">Rp 250K</span>
                    <span class="text-xs text-gray-500">⭐ 4.8 (24)</span>
                </div>
                <button class="btn-primary w-full text-sm">Lihat Detail</button>
            </div>

            <!-- Product Card 2 -->
            <div class="card group">
                <div class="relative mb-4 overflow-hidden rounded-lg bg-gray-100 h-48">
                    <img src="/placeholder.svg?height=200&width=200" alt="Tas Tangan Ramah Lingkungan" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300">
                    <div class="absolute top-3 right-3">
                        <span class="badge-green">Populer</span>
                    </div>
                </div>
                <h3 class="font-bold text-gray-800 mb-2">Tas Tangan Ramah Lingkungan</h3>
                <p class="text-sm text-gray-600 mb-3">Dibuat dari plastik daur ulang berkualitas premium</p>
                <div class="flex justify-between items-center mb-4">
                    <span class="text-2xl font-bold text-teal-600">Rp 180K</span>
                    <span class="text-xs text-gray-500">⭐ 4.9 (56)</span>
                </div>
                <button class="btn-primary w-full text-sm">Lihat Detail</button>
            </div>

            <!-- Product Card 3 -->
            <div class="card group">
                <div class="relative mb-4 overflow-hidden rounded-lg bg-gray-100 h-48">
                    <img src="/placeholder.svg?height=200&width=200" alt="Meja Kayu Daur Ulang" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300">
                    <div class="absolute top-3 right-3">
                        <span class="badge-gold">Premium</span>
                    </div>
                </div>
                <h3 class="font-bold text-gray-800 mb-2">Meja Kayu Daur Ulang</h3>
                <p class="text-sm text-gray-600 mb-3">Furnitur elegan dari kayu bekas yang diperbaharui</p>
                <div class="flex justify-between items-center mb-4">
                    <span class="text-2xl font-bold text-teal-600">Rp 1.2M</span>
                    <span class="text-xs text-gray-500">⭐ 5.0 (12)</span>
                </div>
                <button class="btn-primary w-full text-sm">Lihat Detail</button>
            </div>

            <!-- Product Card 4 -->
            <div class="card group">
                <div class="relative mb-4 overflow-hidden rounded-lg bg-gray-100 h-48">
                    <img src="/placeholder.svg?height=200&width=200" alt="Vas Keramik Seni" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300">
                    <div class="absolute top-3 right-3">
                        <span class="badge-teal">Terbatas</span>
                    </div>
                </div>
                <h3 class="font-bold text-gray-800 mb-2">Vas Keramik Seni</h3>
                <p class="text-sm text-gray-600 mb-3">Karya seni keramik dari bahan daur ulang</p>
                <div class="flex justify-between items-center mb-4">
                    <span class="text-2xl font-bold text-teal-600">Rp 320K</span>
                    <span class="text-xs text-gray-500">⭐ 4.7 (18)</span>
                </div>
                <button class="btn-primary w-full text-sm">Lihat Detail</button>
            </div>
        </div>

        <div class="text-center mt-12">
            <button class="btn-secondary">Lihat Semua Produk</button>
        </div>
    </div>
</section>

<!-- Transformation Stories Section -->
<section class="bg-white py-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
            <h2 class="section-title text-3xl md:text-4xl">Kisah Transformasi</h2>
            <p class="section-subtitle">Bagaimana barang lama menjadi produk berkualitas</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <!-- Story 1 -->
            <div class="card">
                <div class="mb-6 rounded-lg overflow-hidden h-48 bg-gray-100">
                    <img src="/placeholder.svg?height=200&width=300" alt="Transformasi 1" class="w-full h-full object-cover">
                </div>
                <h3 class="font-bold text-lg text-gray-800 mb-3">Dari Kain Bekas Menjadi Tas Cantik</h3>
                <p class="text-gray-600 text-sm mb-4">
                    Kain sisa produksi tekstil diubah menjadi tas tangan yang elegan dan fungsional. Setiap jahitan menceritakan kisah keberlanjutan.
                </p>
                <div class="flex items-center space-x-2">
                    <div class="w-10 h-10 bg-teal-100 rounded-full flex items-center justify-center">
                        <span class="text-teal-600 font-bold">SA</span>
                    </div>
                    <div>
                        <p class="font-semibold text-sm text-gray-800">Siti Aminah</p>
                        <p class="text-xs text-gray-500">Pengrajin Tas</p>
                    </div>
                </div>
            </div>

            <!-- Story 2 -->
            <div class="card">
                <div class="mb-6 rounded-lg overflow-hidden h-48 bg-gray-100">
                    <img src="/placeholder.svg?height=200&width=300" alt="Transformasi 2" class="w-full h-full object-cover">
                </div>
                <h3 class="font-bold text-lg text-gray-800 mb-3">Kayu Bekas Menjadi Furnitur Impian</h3>
                <p class="text-gray-600 text-sm mb-4">
                    Kayu dari bangunan tua dipulihkan dan dirancang ulang menjadi furnitur modern yang tahan lama dan indah.
                </p>
                <div class="flex items-center space-x-2">
                    <div class="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                        <span class="text-green-600 font-bold">BW</span>
                    </div>
                    <div>
                        <p class="font-semibold text-sm text-gray-800">Budi Wijaya</p>
                        <p class="text-xs text-gray-500">Tukang Kayu</p>
                    </div>
                </div>
            </div>

            <!-- Story 3 -->
            <div class="card">
                <div class="mb-6 rounded-lg overflow-hidden h-48 bg-gray-100">
                    <img src="/placeholder.svg?height=200&width=300" alt="Transformasi 3" class="w-full h-full object-cover">
                </div>
                <h3 class="font-bold text-lg text-gray-800 mb-3">Botol Plastik Menjadi Karya Seni</h3>
                <p class="text-gray-600 text-sm mb-4">
                    Botol plastik bekas dikumpulkan dan diubah menjadi dekorasi rumah yang unik dan penuh makna lingkungan.
                </p>
                <div class="flex items-center space-x-2">
                    <div class="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                        <span class="text-yellow-600 font-bold">RI</span>
                    </div>
                    <div>
                        <p class="font-semibold text-sm text-gray-800">Rini Indah</p>
                        <p class="text-xs text-gray-500">Seniman Daur Ulang</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- Call to Action Section -->
<section class="bg-gradient-to-r from-teal-600 to-green-600 py-16">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-3xl md:text-4xl font-bold text-white mb-4">Punya Produk Daur Ulang?</h2>
        <p class="text-teal-50 text-lg mb-8">Bergabunglah dengan ribuan penjual yang telah mengubah barang lama menjadi sumber penghasilan</p>
        <button class="btn-gold">Mulai Berjualan Sekarang</button>
    </div>
</section>

<!-- Categories Section -->
<section class="py-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
            <h2 class="section-title text-3xl md:text-4xl">Jelajahi Kategori</h2>
            <p class="section-subtitle">Temukan produk daur ulang sesuai kebutuhan Anda</p>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div class="card text-center cursor-pointer hover:border-2 hover:border-teal-500">
                <div class="text-4xl mb-3">👗</div>
                <h3 class="font-bold text-gray-800">Fashion</h3>
                <p class="text-xs text-gray-500 mt-1">245 produk</p>
            </div>
            <div class="card text-center cursor-pointer hover:border-2 hover:border-teal-500">
                <div class="text-4xl mb-3">🏠</div>
                <h3 class="font-bold text-gray-800">Dekorasi</h3>
                <p class="text-xs text-gray-500 mt-1">189 produk</p>
            </div>
            <div class="card text-center cursor-pointer hover:border-2 hover:border-teal-500">
                <div class="text-4xl mb-3">🪑</div>
                <h3 class="font-bold text-gray-800">Furnitur</h3>
                <p class="text-xs text-gray-500 mt-1">156 produk</p>
            </div>
            <div class="card text-center cursor-pointer hover:border-2 hover:border-teal-500">
                <div class="text-4xl mb-3">🎨</div>
                <h3 class="font-bold text-gray-800">Seni & Kerajinan</h3>
                <p class="text-xs text-gray-500 mt-1">312 produk</p>
            </div>
        </div>
    </div>
</section>
@endsection
