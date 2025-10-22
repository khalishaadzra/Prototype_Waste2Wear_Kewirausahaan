@extends('layouts.app')

@section('title', 'Tambah Produk & Cerita - Waste2Wear')

@section('content')
<div class="bg-gradient-to-r from-teal-50 to-green-50 py-12">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
            <h1 class="section-title text-4xl mb-4">Bagikan Produk Daur Ulang Anda</h1>
            <p class="section-subtitle text-lg">Ceritakan kisah transformasi dan jual produk berkualitas Anda</p>
        </div>
    </div>
</div>

<!-- Main Content -->
<div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <!-- Progress Steps -->
    <div class="mb-12">
        <div class="flex items-center justify-between mb-8">
            <div class="flex flex-col items-center">
                <div class="w-12 h-12 bg-teal-600 text-white rounded-full flex items-center justify-center font-bold mb-2">1</div>
                <p class="text-sm font-semibold text-gray-800">Informasi Dasar</p>
            </div>
            <div class="flex-1 h-1 bg-teal-600 mx-4"></div>
            <div class="flex flex-col items-center">
                <div class="w-12 h-12 bg-teal-600 text-white rounded-full flex items-center justify-center font-bold mb-2">2</div>
                <p class="text-sm font-semibold text-gray-800">Foto & Deskripsi</p>
            </div>
            <div class="flex-1 h-1 bg-gray-300 mx-4"></div>
            <div class="flex flex-col items-center">
                <div class="w-12 h-12 bg-gray-300 text-gray-600 rounded-full flex items-center justify-center font-bold mb-2">3</div>
                <p class="text-sm font-semibold text-gray-600">Cerita Transformasi</p>
            </div>
            <div class="flex-1 h-1 bg-gray-300 mx-4"></div>
            <div class="flex flex-col items-center">
                <div class="w-12 h-12 bg-gray-300 text-gray-600 rounded-full flex items-center justify-center font-bold mb-2">4</div>
                <p class="text-sm font-semibold text-gray-600">Harga & Pengiriman</p>
            </div>
        </div>
    </div>

    <!-- Form -->
    <form class="space-y-8">
        <!-- Step 1: Basic Information -->
        <div class="card">
            <h2 class="text-2xl font-bold text-gray-800 mb-6">Informasi Dasar Produk</h2>

            <!-- Product Name -->
            <div class="mb-6">
                <label class="block text-sm font-semibold text-gray-700 mb-2">Nama Produk *</label>
                <input type="text" placeholder="Contoh: Jaket Denim Vintage" class="input-field" required>
                <p class="text-xs text-gray-500 mt-1">Gunakan nama yang deskriptif dan menarik</p>
            </div>

            <!-- Category -->
            <div class="mb-6">
                <label class="block text-sm font-semibold text-gray-700 mb-2">Kategori *</label>
                <select class="input-field" required>
                    <option value="">Pilih Kategori</option>
                    <option value="fashion">Fashion</option>
                    <option value="dekorasi">Dekorasi</option>
                    <option value="furnitur">Furnitur</option>
                    <option value="seni">Seni & Kerajinan</option>
                    <option value="elektronik">Elektronik</option>
                </select>
            </div>

            <!-- Material Source -->
            <div class="mb-6">
                <label class="block text-sm font-semibold text-gray-700 mb-2">Bahan Asal *</label>
                <div class="space-y-2">
                    <label class="flex items-center space-x-3 p-3 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-teal-300">
                        <input type="radio" name="material" value="plastik" class="w-4 h-4 text-teal-600" checked>
                        <span class="text-gray-700">Plastik Daur Ulang</span>
                    </label>
                    <label class="flex items-center space-x-3 p-3 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-teal-300">
                        <input type="radio" name="material" value="kayu" class="w-4 h-4 text-teal-600">
                        <span class="text-gray-700">Kayu Bekas</span>
                    </label>
                    <label class="flex items-center space-x-3 p-3 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-teal-300">
                        <input type="radio" name="material" value="kain" class="w-4 h-4 text-teal-600">
                        <span class="text-gray-700">Kain Sisa</span>
                    </label>
                    <label class="flex items-center space-x-3 p-3 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-teal-300">
                        <input type="radio" name="material" value="logam" class="w-4 h-4 text-teal-600">
                        <span class="text-gray-700">Logam Daur Ulang</span>
                    </label>
                    <label class="flex items-center space-x-3 p-3 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-teal-300">
                        <input type="radio" name="material" value="lainnya" class="w-4 h-4 text-teal-600">
                        <span class="text-gray-700">Lainnya</span>
                    </label>
                </div>
            </div>

            <!-- Condition -->
            <div class="mb-6">
                <label class="block text-sm font-semibold text-gray-700 mb-2">Kondisi Produk *</label>
                <select class="input-field" required>
                    <option value="">Pilih Kondisi</option>
                    <option value="baru">Baru (Belum Pernah Digunakan)</option>
                    <option value="seperti-baru">Seperti Baru</option>
                    <option value="sangat-baik">Sangat Baik</option>
                    <option value="baik">Baik</option>
                </select>
            </div>
        </div>

        <!-- Step 2: Photos & Description -->
        <div class="card">
            <h2 class="text-2xl font-bold text-gray-800 mb-6">Foto & Deskripsi Produk</h2>

            <!-- Photo Upload -->
            <div class="mb-6">
                <label class="block text-sm font-semibold text-gray-700 mb-3">Foto Produk *</label>
                <div class="border-2 border-dashed border-teal-300 rounded-lg p-8 text-center cursor-pointer hover:bg-teal-50 transition">
                    <svg class="w-12 h-12 text-teal-600 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                    </svg>
                    <p class="text-gray-800 font-semibold mb-1">Klik atau seret foto di sini</p>
                    <p class="text-sm text-gray-600">Format: JPG, PNG (Maksimal 5MB)</p>
                    <input type="file" class="hidden" accept="image/*" multiple>
                </div>
                <p class="text-xs text-gray-500 mt-2">Unggah minimal 3 foto untuk hasil terbaik</p>
            </div>

            <!-- Product Description -->
            <div class="mb-6">
                <label class="block text-sm font-semibold text-gray-700 mb-2">Deskripsi Produk *</label>
                <textarea placeholder="Jelaskan detail produk, ukuran, warna, fitur khusus, dan kondisi..." class="input-field h-32" required></textarea>
                <p class="text-xs text-gray-500 mt-1">Minimal 50 karakter</p>
            </div>

            <!-- Specifications -->
            <div class="mb-6">
                <label class="block text-sm font-semibold text-gray-700 mb-3">Spesifikasi Produk</label>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label class="block text-xs font-semibold text-gray-600 mb-1">Ukuran</label>
                        <input type="text" placeholder="Contoh: M, L, XL" class="input-field">
                    </div>
                    <div>
                        <label class="block text-xs font-semibold text-gray-600 mb-1">Warna</label>
                        <input type="text" placeholder="Contoh: Biru Klasik" class="input-field">
                    </div>
                    <div>
                        <label class="block text-xs font-semibold text-gray-600 mb-1">Berat (kg)</label>
                        <input type="number" placeholder="0.5" class="input-field" step="0.1">
                    </div>
                    <div>
                        <label class="block text-xs font-semibold text-gray-600 mb-1">Dimensi (cm)</label>
                        <input type="text" placeholder="P x L x T" class="input-field">
                    </div>
                </div>
            </div>
        </div>

        <!-- Step 3: Transformation Story -->
        <div class="card">
            <h2 class="text-2xl font-bold text-gray-800 mb-6">Cerita Transformasi</h2>
            <p class="text-gray-600 mb-6">Bagikan kisah menarik tentang bagaimana produk ini dibuat dari bahan daur ulang. Cerita yang menarik akan meningkatkan kepercayaan pembeli!</p>

            <!-- Story Title -->
            <div class="mb-6">
                <label class="block text-sm font-semibold text-gray-700 mb-2">Judul Cerita *</label>
                <input type="text" placeholder="Contoh: Dari Kain Bekas Menjadi Jaket Impian" class="input-field" required>
            </div>

            <!-- Story Content -->
            <div class="mb-6">
                <label class="block text-sm font-semibold text-gray-700 mb-2">Cerita Lengkap *</label>
                <textarea placeholder="Ceritakan perjalanan produk ini... Dari mana bahan asalnya? Bagaimana proses transformasinya? Apa yang membuat produk ini spesial?" class="input-field h-40" required></textarea>
                <p class="text-xs text-gray-500 mt-1">Minimal 100 karakter</p>
            </div>

            <!-- Story Photos -->
            <div class="mb-6">
                <label class="block text-sm font-semibold text-gray-700 mb-3">Foto Proses Transformasi</label>
                <div class="border-2 border-dashed border-green-300 rounded-lg p-8 text-center cursor-pointer hover:bg-green-50 transition">
                    <svg class="w-12 h-12 text-green-600 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                    </svg>
                    <p class="text-gray-800 font-semibold mb-1">Unggah foto proses transformasi</p>
                    <p class="text-sm text-gray-600">Tunjukkan perjalanan produk dari awal hingga akhir</p>
                    <input type="file" class="hidden" accept="image/*" multiple>
                </div>
            </div>

            <!-- Environmental Impact -->
            <div class="mb-6">
                <label class="block text-sm font-semibold text-gray-700 mb-2">Dampak Lingkungan (Opsional)</label>
                <textarea placeholder="Contoh: Produk ini mengurangi limbah tekstil sebanyak 2.5 kg dan menghemat 1,500 liter air..." class="input-field h-24"></textarea>
                <p class="text-xs text-gray-500 mt-1">Jelaskan kontribusi positif produk Anda terhadap lingkungan</p>
            </div>
        </div>

        <!-- Step 4: Price & Shipping -->
        <div class="card">
            <h2 class="text-2xl font-bold text-gray-800 mb-6">Harga & Pengiriman</h2>

            <!-- Price -->
            <div class="mb-6">
                <label class="block text-sm font-semibold text-gray-700 mb-2">Harga Produk (Rp) *</label>
                <input type="number" placeholder="250000" class="input-field" required>
            </div>

            <!-- Original Price (for discount) -->
            <div class="mb-6">
                <label class="block text-sm font-semibold text-gray-700 mb-2">Harga Asli (Opsional - untuk menampilkan diskon)</label>
                <input type="number" placeholder="350000" class="input-field">
            </div>

            <!-- Stock -->
            <div class="mb-6">
                <label class="block text-sm font-semibold text-gray-700 mb-2">Stok Tersedia *</label>
                <input type="number" placeholder="5" class="input-field" required>
            </div>

            <!-- Shipping -->
            <div class="mb-6">
                <label class="block text-sm font-semibold text-gray-700 mb-3">Opsi Pengiriman *</label>
                <div class="space-y-2">
                    <label class="flex items-center space-x-3 p-3 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-teal-300">
                        <input type="checkbox" class="w-4 h-4 text-teal-600" checked>
                        <span class="text-gray-700">Gratis Ongkir ke Seluruh Indonesia</span>
                    </label>
                    <label class="flex items-center space-x-3 p-3 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-teal-300">
                        <input type="checkbox" class="w-4 h-4 text-teal-600">
                        <span class="text-gray-700">Pengiriman Lokal Saja</span>
                    </label>
                    <label class="flex items-center space-x-3 p-3 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-teal-300">
                        <input type="checkbox" class="w-4 h-4 text-teal-600">
                        <span class="text-gray-700">Ambil Sendiri</span>
                    </label>
                </div>
            </div>

            <!-- Warranty -->
            <div class="mb-6">
                <label class="block text-sm font-semibold text-gray-700 mb-2">Garansi (Opsional)</label>
                <select class="input-field">
                    <option value="">Tidak Ada Garansi</option>
                    <option value="7">7 Hari</option>
                    <option value="14">14 Hari</option>
                    <option value="30">30 Hari</option>
                </select>
            </div>
        </div>

        <!-- Terms & Conditions -->
        <div class="card bg-teal-50 border-2 border-teal-200">
            <label class="flex items-start space-x-3 cursor-pointer">
                <input type="checkbox" class="w-5 h-5 text-teal-600 mt-1" required>
                <div>
                    <p class="font-semibold text-gray-800">Saya setuju dengan Syarat & Ketentuan Waste2Wear</p>
                    <p class="text-sm text-gray-600 mt-1">Saya menjamin bahwa produk ini dibuat dari bahan daur ulang berkualitas dan deskripsi produk akurat. Saya memahami bahwa pelanggaran dapat mengakibatkan penghapusan produk atau penutupan akun.</p>
                </div>
            </label>
        </div>

        <!-- Action Buttons -->
        <div class="flex gap-4">
            <button type="button" class="btn-secondary flex-1">Simpan Sebagai Draft</button>
            <button type="submit" class="btn-primary flex-1">Publikasikan Produk</button>
        </div>
    </form>
</div>

<!-- Help Section -->
<div class="bg-white py-12 mt-12">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-2xl font-bold text-gray-800 mb-8 text-center">Tips Menjual Produk Daur Ulang</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div class="card">
                <div class="text-4xl mb-4">📸</div>
                <h3 class="font-bold text-gray-800 mb-2">Foto Berkualitas</h3>
                <p class="text-sm text-gray-600">Gunakan pencahayaan alami dan ambil foto dari berbagai sudut untuk menampilkan produk dengan terbaik.</p>
            </div>
            <div class="card">
                <div class="text-4xl mb-4">📖</div>
                <h3 class="font-bold text-gray-800 mb-2">Cerita Menarik</h3>
                <p class="text-sm text-gray-600">Bagikan kisah transformasi yang autentik dan menarik untuk membangun koneksi emosional dengan pembeli.</p>
            </div>
            <div class="card">
                <div class="text-4xl mb-4">💚</div>
                <h3 class="font-bold text-gray-800 mb-2">Dampak Lingkungan</h3>
                <p class="text-sm text-gray-600">Jelaskan bagaimana produk Anda berkontribusi pada keberlanjutan lingkungan untuk menarik pembeli yang peduli.</p>
            </div>
        </div>
    </div>
</div>
@endsection
