@extends('layouts.app')

@section('title', 'Detail Produk - Waste2Wear')

@section('content')
<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <!-- Breadcrumb -->
    <div class="flex items-center space-x-2 text-sm text-gray-600 mb-8">
        <a href="#" class="hover:text-teal-600">Beranda</a>
        <span>/</span>
        <a href="#" class="hover:text-teal-600">Fashion</a>
        <span>/</span>
        <span class="text-gray-800 font-medium">Jaket Denim Vintage</span>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <!-- Product Images -->
        <div>
            <!-- Main Image -->
            <div class="mb-4 rounded-2xl overflow-hidden bg-gray-100 h-96 flex items-center justify-center">
                <img src="/placeholder.svg?height=400&width=400" alt="Jaket Denim Vintage" class="w-full h-full object-cover">
            </div>

            <!-- Thumbnail Images -->
            <div class="grid grid-cols-4 gap-3">
                <div class="rounded-lg overflow-hidden bg-gray-100 h-24 cursor-pointer border-2 border-teal-600">
                    <img src="/placeholder.svg?height=100&width=100" alt="Thumbnail 1" class="w-full h-full object-cover">
                </div>
                <div class="rounded-lg overflow-hidden bg-gray-100 h-24 cursor-pointer border-2 border-gray-300 hover:border-teal-300">
                    <img src="/placeholder.svg?height=100&width=100" alt="Thumbnail 2" class="w-full h-full object-cover">
                </div>
                <div class="rounded-lg overflow-hidden bg-gray-100 h-24 cursor-pointer border-2 border-gray-300 hover:border-teal-300">
                    <img src="/placeholder.svg?height=100&width=100" alt="Thumbnail 3" class="w-full h-full object-cover">
                </div>
                <div class="rounded-lg overflow-hidden bg-gray-100 h-24 cursor-pointer border-2 border-gray-300 hover:border-teal-300">
                    <img src="/placeholder.svg?height=100&width=100" alt="Thumbnail 4" class="w-full h-full object-cover">
                </div>
            </div>
        </div>

        <!-- Product Details -->
        <div>
            <!-- Title & Rating -->
            <div class="mb-6">
                <div class="flex items-start justify-between mb-3">
                    <h1 class="text-3xl font-bold text-gray-800">Jaket Denim Vintage</h1>
                    <button class="bg-white rounded-full p-3 hover:bg-gray-100 border-2 border-gray-200">
                        <svg class="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                        </svg>
                    </button>
                </div>
                <div class="flex items-center space-x-4 mb-4">
                    <div class="flex items-center space-x-1">
                        <span class="text-lg font-bold text-gray-800">4.8</span>
                        <span class="text-yellow-400">⭐⭐⭐⭐⭐</span>
                    </div>
                    <span class="text-gray-600">(24 ulasan)</span>
                    <span class="text-gray-600">|</span>
                    <span class="text-gray-600">Terjual 156</span>
                </div>
                <span class="badge-teal">Baru</span>
            </div>

            <!-- Price Section -->
            <div class="bg-gradient-to-r from-teal-50 to-green-50 rounded-xl p-6 mb-6">
                <div class="flex items-baseline space-x-3 mb-2">
                    <span class="text-4xl font-bold text-teal-600">Rp 250.000</span>
                    <span class="text-lg text-gray-500 line-through">Rp 350.000</span>
                </div>
                <p class="text-green-600 font-semibold">Hemat Rp 100.000 (29%)</p>
            </div>

            <!-- Product Info -->
            <div class="space-y-4 mb-6">
                <div class="flex justify-between items-center pb-3 border-b border-gray-200">
                    <span class="text-gray-600">Kategori</span>
                    <span class="font-semibold text-gray-800">Fashion</span>
                </div>
                <div class="flex justify-between items-center pb-3 border-b border-gray-200">
                    <span class="text-gray-600">Bahan Asal</span>
                    <span class="font-semibold text-gray-800">Kain Denim Bekas</span>
                </div>
                <div class="flex justify-between items-center pb-3 border-b border-gray-200">
                    <span class="text-gray-600">Ukuran</span>
                    <span class="font-semibold text-gray-800">M, L, XL</span>
                </div>
                <div class="flex justify-between items-center pb-3 border-b border-gray-200">
                    <span class="text-gray-600">Stok Tersedia</span>
                    <span class="font-semibold text-green-600">5 unit</span>
                </div>
                <div class="flex justify-between items-center pb-3 border-b border-gray-200">
                    <span class="text-gray-600">Pengiriman</span>
                    <span class="font-semibold text-gray-800">Gratis ke seluruh Indonesia</span>
                </div>
            </div>

            <!-- Size Selection -->
            <div class="mb-6">
                <label class="block text-sm font-semibold text-gray-700 mb-3">Pilih Ukuran</label>
                <div class="flex gap-3">
                    <button class="px-6 py-3 border-2 border-teal-600 text-teal-600 rounded-lg font-semibold hover:bg-teal-50">S</button>
                    <button class="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:border-teal-300">M</button>
                    <button class="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:border-teal-300">L</button>
                    <button class="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:border-teal-300">XL</button>
                </div>
            </div>

            <!-- Quantity Selection -->
            <div class="mb-6">
                <label class="block text-sm font-semibold text-gray-700 mb-3">Jumlah</label>
                <div class="flex items-center space-x-4">
                    <button class="w-12 h-12 border-2 border-gray-300 rounded-lg hover:border-teal-600 flex items-center justify-center">−</button>
                    <input type="number" value="1" class="w-16 text-center text-lg font-semibold border-2 border-gray-300 rounded-lg py-2">
                    <button class="w-12 h-12 border-2 border-gray-300 rounded-lg hover:border-teal-600 flex items-center justify-center">+</button>
                </div>
            </div>

            <!-- Action Buttons -->
            <div class="flex gap-4 mb-6">
                <button class="flex-1 btn-secondary">Tambah ke Keranjang</button>
                <button class="flex-1 btn-primary">Beli Sekarang</button>
            </div>

            <!-- Seller Info -->
            <div class="card">
                <div class="flex items-center justify-between mb-4">
                    <div class="flex items-center space-x-3">
                        <div class="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center">
                            <span class="text-teal-600 font-bold">SA</span>
                        </div>
                        <div>
                            <p class="font-bold text-gray-800">Siti Aminah</p>
                            <p class="text-xs text-gray-500">Pengrajin Tas & Fashion</p>
                        </div>
                    </div>
                    <button class="btn-secondary text-sm">Ikuti</button>
                </div>
                <div class="grid grid-cols-3 gap-4 pt-4 border-t border-gray-200">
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
    </div>

    <!-- Product Description & Story -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-16">
        <!-- Main Description -->
        <div class="lg:col-span-2">
            <!-- Description Tab -->
            <div class="card mb-8">
                <h2 class="text-2xl font-bold text-gray-800 mb-6">Deskripsi Produk</h2>
                <p class="text-gray-600 leading-relaxed mb-4">
                    Jaket denim vintage ini adalah hasil transformasi sempurna dari kain denim berkualitas tinggi yang telah digunakan. Setiap jahitan dirancang dengan cermat untuk memberikan kenyamanan maksimal dan gaya yang timeless.
                </p>
                <p class="text-gray-600 leading-relaxed mb-4">
                    Dengan desain modern yang elegan, jaket ini cocok untuk berbagai acara casual maupun semi-formal. Material yang digunakan adalah 100% denim daur ulang yang telah melalui proses pembersihan dan perbaikan profesional.
                </p>
                <h3 class="font-bold text-gray-800 mt-6 mb-3">Spesifikasi:</h3>
                <ul class="space-y-2 text-gray-600">
                    <li>• Bahan: Denim 100% daur ulang</li>
                    <li>• Ukuran: S, M, L, XL</li>
                    <li>• Warna: Biru Klasik</li>
                    <li>• Fitur: 4 kantong, kancing logam</li>
                    <li>• Perawatan: Cuci tangan atau mesin dengan air dingin</li>
                </ul>
            </div>

            <!-- Transformation Story -->
            <div class="card">
                <h2 class="text-2xl font-bold text-gray-800 mb-6">Kisah Transformasi</h2>
                <div class="mb-6 rounded-lg overflow-hidden h-64 bg-gray-100">
                    <img src="/placeholder.svg?height=300&width=600" alt="Proses Transformasi" class="w-full h-full object-cover">
                </div>
                <p class="text-gray-600 leading-relaxed mb-4">
                    Jaket ini dimulai dari koleksi kain denim bekas yang dikumpulkan dari berbagai sumber. Siti Aminah, pengrajin berpengalaman, memilih potongan terbaik dan merancang ulang menjadi jaket yang indah dan fungsional.
                </p>
                <p class="text-gray-600 leading-relaxed mb-4">
                    Proses transformasi memakan waktu 3 minggu, mulai dari pemilihan bahan, desain, penjahitan, hingga quality control. Setiap detail diperhatikan untuk memastikan produk akhir memenuhi standar kualitas tertinggi.
                </p>
                <div class="bg-green-50 border-l-4 border-green-600 p-4 rounded">
                    <p class="text-green-800 font-semibold mb-2">Dampak Lingkungan:</p>
                    <p class="text-green-700 text-sm">Dengan membeli produk ini, Anda telah membantu mengurangi limbah tekstil sebanyak 2.5 kg dan menghemat 1,500 liter air yang biasanya digunakan dalam produksi pakaian baru.</p>
                </div>
            </div>
        </div>

        <!-- Reviews Section -->
        <div class="card">
            <h2 class="text-xl font-bold text-gray-800 mb-6">Ulasan Pembeli</h2>

            <!-- Rating Summary -->
            <div class="mb-6 pb-6 border-b border-gray-200">
                <div class="flex items-center space-x-4 mb-4">
                    <div class="text-center">
                        <p class="text-4xl font-bold text-gray-800">4.8</p>
                        <p class="text-yellow-400">⭐⭐⭐⭐⭐</p>
                    </div>
                    <div class="flex-1">
                        <div class="flex items-center space-x-2 mb-2">
                            <span class="text-xs text-gray-600 w-8">5⭐</span>
                            <div class="flex-1 bg-gray-200 rounded-full h-2">
                                <div class="bg-yellow-400 h-2 rounded-full" style="width: 80%"></div>
                            </div>
                            <span class="text-xs text-gray-600">19</span>
                        </div>
                        <div class="flex items-center space-x-2 mb-2">
                            <span class="text-xs text-gray-600 w-8">4⭐</span>
                            <div class="flex-1 bg-gray-200 rounded-full h-2">
                                <div class="bg-yellow-400 h-2 rounded-full" style="width: 15%"></div>
                            </div>
                            <span class="text-xs text-gray-600">4</span>
                        </div>
                        <div class="flex items-center space-x-2">
                            <span class="text-xs text-gray-600 w-8">3⭐</span>
                            <div class="flex-1 bg-gray-200 rounded-full h-2">
                                <div class="bg-yellow-400 h-2 rounded-full" style="width: 5%"></div>
                            </div>
                            <span class="text-xs text-gray-600">1</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Individual Reviews -->
            <div class="space-y-4">
                <!-- Review 1 -->
                <div class="pb-4 border-b border-gray-200">
                    <div class="flex items-center justify-between mb-2">
                        <p class="font-semibold text-gray-800">Budi Santoso</p>
                        <span class="text-yellow-400 text-sm">⭐⭐⭐⭐⭐</span>
                    </div>
                    <p class="text-xs text-gray-500 mb-2">2 hari yang lalu</p>
                    <p class="text-sm text-gray-600">Jaketnya bagus banget! Kualitas jahitan rapi, bahan nyaman, dan pengiriman cepat. Puas dengan pembelian ini!</p>
                </div>

                <!-- Review 2 -->
                <div class="pb-4 border-b border-gray-200">
                    <div class="flex items-center justify-between mb-2">
                        <p class="font-semibold text-gray-800">Rina Wijaya</p>
                        <span class="text-yellow-400 text-sm">⭐⭐⭐⭐</span>
                    </div>
                    <p class="text-xs text-gray-500 mb-2">1 minggu yang lalu</p>
                    <p class="text-sm text-gray-600">Produk sesuai dengan deskripsi. Ukurannya pas, warna bagus. Hanya saja ada sedikit noda kecil tapi tidak mengganggu.</p>
                </div>

                <!-- Review 3 -->
                <div>
                    <div class="flex items-center justify-between mb-2">
                        <p class="font-semibold text-gray-800">Ahmad Hidayat</p>
                        <span class="text-yellow-400 text-sm">⭐⭐⭐⭐⭐</span>
                    </div>
                    <p class="text-xs text-gray-500 mb-2">2 minggu yang lalu</p>
                    <p class="text-sm text-gray-600">Suka banget sama konsep daur ulang ini. Jaketnya berkualitas dan harganya terjangkau. Akan beli lagi!</p>
                </div>
            </div>

            <button class="btn-secondary w-full mt-6">Lihat Semua Ulasan</button>
        </div>
    </div>

    <!-- Related Products -->
    <div class="mt-20">
        <h2 class="section-title text-3xl mb-8">Produk Serupa</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <!-- Related Product 1 -->
            <div class="card group">
                <div class="relative mb-4 overflow-hidden rounded-lg bg-gray-100 h-48">
                    <img src="/placeholder.svg?height=200&width=200" alt="Celana Jeans Upcycled" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300">
                    <div class="absolute top-3 right-3">
                        <span class="badge-teal">Baru</span>
                    </div>
                </div>
                <h3 class="font-bold text-gray-800 mb-2">Celana Jeans Upcycled</h3>
                <p class="text-sm text-gray-600 mb-3">Celana jeans dari bahan daur ulang</p>
                <div class="flex justify-between items-center mb-4">
                    <span class="text-2xl font-bold text-teal-600">Rp 200K</span>
                    <span class="text-xs text-gray-500">⭐ 4.7</span>
                </div>
                <button class="btn-primary w-full text-sm">Lihat Detail</button>
            </div>

            <!-- Related Product 2 -->
            <div class="card group">
                <div class="relative mb-4 overflow-hidden rounded-lg bg-gray-100 h-48">
                    <img src="/placeholder.svg?height=200&width=200" alt="Tas Denim Vintage" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300">
                    <div class="absolute top-3 right-3">
                        <span class="badge-green">Populer</span>
                    </div>
                </div>
                <h3 class="font-bold text-gray-800 mb-2">Tas Denim Vintage</h3>
                <p class="text-sm text-gray-600 mb-3">Tas tangan dari denim bekas</p>
                <div class="flex justify-between items-center mb-4">
                    <span class="text-2xl font-bold text-teal-600">Rp 150K</span>
                    <span class="text-xs text-gray-500">⭐ 4.9</span>
                </div>
                <button class="btn-primary w-full text-sm">Lihat Detail</button>
            </div>

            <!-- Related Product 3 -->
            <div class="card group">
                <div class="relative mb-4 overflow-hidden rounded-lg bg-gray-100 h-48">
                    <img src="/placeholder.svg?height=200&width=200" alt="Kemeja Denim Casual" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300">
                    <div class="absolute top-3 right-3">
                        <span class="badge-teal">Terbatas</span>
                    </div>
                </div>
                <h3 class="font-bold text-gray-800 mb-2">Kemeja Denim Casual</h3>
                <p class="text-sm text-gray-600 mb-3">Kemeja santai dari denim premium</p>
                <div class="flex justify-between items-center mb-4">
                    <span class="text-2xl font-bold text-teal-600">Rp 180K</span>
                    <span class="text-xs text-gray-500">⭐ 4.6</span>
                </div>
                <button class="btn-primary w-full text-sm">Lihat Detail</button>
            </div>

            <!-- Related Product 4 -->
            <div class="card group">
                <div class="relative mb-4 overflow-hidden rounded-lg bg-gray-100 h-48">
                    <img src="/placeholder.svg?height=200&width=200" alt="Topi Denim Upcycled" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300">
                    <div class="absolute top-3 right-3">
                        <span class="badge-green">Trending</span>
                    </div>
                </div>
                <h3 class="font-bold text-gray-800 mb-2">Topi Denim Upcycled</h3>
                <p class="text-sm text-gray-600 mb-3">Topi stylish dari denim daur ulang</p>
                <div class="flex justify-between items-center mb-4">
                    <span class="text-2xl font-bold text-teal-600">Rp 85K</span>
                    <span class="text-xs text-gray-500">⭐ 4.8</span>
                </div>
                <button class="btn-primary w-full text-sm">Lihat Detail</button>
            </div>
        </div>
    </div>
</div>
@endsection
