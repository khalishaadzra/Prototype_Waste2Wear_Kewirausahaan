<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>@yield('title', 'Waste2Wear - Platform Daur Ulang Produk')</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&family=Nunito:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <style>
        :root {
            --color-teal: #0D9488;
            --color-teal-light: #14B8A6;
            --color-teal-dark: #0F766E;
            --color-green: #16A34A;
            --color-green-light: #22C55E;
            --color-ivory: #FFFBF0;
            --color-gold: #D4AF37;
            --color-gold-light: #E5C158;
            --color-gray-light: #F5F5F5;
            --color-gray-medium: #E0E0E0;
            --color-gray-dark: #333333;
            --color-white: #FFFFFF;
        }

        * {
            font-family: 'Poppins', 'Nunito', sans-serif;
        }

        body {
            background-color: var(--color-ivory);
            color: var(--color-gray-dark);
        }

        /* Utility Classes */
        .btn-primary {
            background-color: var(--color-teal);
            color: var(--color-white);
            padding: 12px 24px;
            border-radius: 12px;
            font-weight: 600;
            transition: all 0.3s ease;
            border: none;
            cursor: pointer;
        }

        .btn-primary:hover {
            background-color: var(--color-teal-dark);
            transform: translateY(-2px);
            box-shadow: 0 8px 16px rgba(13, 148, 136, 0.2);
        }

        .btn-secondary {
            background-color: var(--color-white);
            color: var(--color-teal);
            padding: 12px 24px;
            border-radius: 12px;
            font-weight: 600;
            border: 2px solid var(--color-teal);
            transition: all 0.3s ease;
            cursor: pointer;
        }

        .btn-secondary:hover {
            background-color: var(--color-teal);
            color: var(--color-white);
        }

        .btn-gold {
            background-color: var(--color-gold);
            color: var(--color-gray-dark);
            padding: 12px 24px;
            border-radius: 12px;
            font-weight: 600;
            border: none;
            transition: all 0.3s ease;
            cursor: pointer;
        }

        .btn-gold:hover {
            background-color: var(--color-gold-light);
            transform: translateY(-2px);
            box-shadow: 0 8px 16px rgba(212, 175, 55, 0.2);
        }

        .card {
            background-color: var(--color-white);
            border-radius: 16px;
            padding: 24px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
            transition: all 0.3s ease;
        }

        .card:hover {
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
            transform: translateY(-4px);
        }

        .input-field {
            width: 100%;
            padding: 12px 16px;
            border: 2px solid var(--color-gray-medium);
            border-radius: 12px;
            font-size: 14px;
            transition: all 0.3s ease;
            font-family: 'Poppins', sans-serif;
        }

        .input-field:focus {
            outline: none;
            border-color: var(--color-teal);
            box-shadow: 0 0 0 3px rgba(13, 148, 136, 0.1);
        }

        .badge-teal {
            background-color: rgba(13, 148, 136, 0.1);
            color: var(--color-teal);
            padding: 6px 12px;
            border-radius: 8px;
            font-size: 12px;
            font-weight: 600;
        }

        .badge-green {
            background-color: rgba(22, 163, 74, 0.1);
            color: var(--color-green);
            padding: 6px 12px;
            border-radius: 8px;
            font-size: 12px;
            font-weight: 600;
        }

        .badge-gold {
            background-color: rgba(212, 175, 55, 0.1);
            color: var(--color-gold);
            padding: 6px 12px;
            border-radius: 8px;
            font-size: 12px;
            font-weight: 600;
        }

        .section-title {
            font-size: 28px;
            font-weight: 700;
            color: var(--color-gray-dark);
            margin-bottom: 8px;
        }

        .section-subtitle {
            font-size: 14px;
            color: #666;
            margin-bottom: 24px;
        }

        .divider {
            height: 1px;
            background-color: var(--color-gray-medium);
            margin: 24px 0;
        }

        /* Smooth transitions */
        a {
            transition: all 0.3s ease;
        }

        /* Scrollbar styling */
        ::-webkit-scrollbar {
            width: 8px;
        }

        ::-webkit-scrollbar-track {
            background: var(--color-gray-light);
        }

        ::-webkit-scrollbar-thumb {
            background: var(--color-teal);
            border-radius: 4px;
        }

        ::-webkit-scrollbar-thumb:hover {
            background: var(--color-teal-dark);
        }

        .logo-container {
            display: flex;
            align-items: center;
            gap: 12px;
            cursor: pointer;
            transition: all 0.3s ease;
        }

        .logo-container:hover {
            opacity: 0.8;
        }

        .logo-image {
            height: 48px;
            width: auto;
            object-fit: contain;
        }

        .logo-text {
            font-size: 20px;
            font-weight: 700;
            color: var(--color-gray-dark);
            letter-spacing: -0.5px;
        }
    </style>
    @yield('extra-css')
</head>
<body class="bg-opacity-50">
    <!-- Navigation -->
    <nav class="bg-white shadow-sm sticky top-0 z-50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex justify-between items-center h-16">
                <!-- Logo -->
                <div class="logo-container">
                    <img src="{{ asset('images/logo-waste2wear.png') }}" alt="Waste2Wear Logo" class="logo-image">
                    <span class="logo-text hidden sm:inline">Waste2Wear</span>
                </div>

                <!-- Search Bar (Hidden on Mobile) -->
                <div class="hidden md:flex flex-1 mx-8">
                    <div class="w-full relative">
                        <input type="text" placeholder="Cari produk daur ulang..." class="input-field w-full" />
                        <svg class="absolute right-4 top-3.5 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                        </svg>
                    </div>
                </div>

                <!-- Navigation Links -->
                <div class="hidden md:flex items-center space-x-6">
                    <a href="#" class="text-gray-600 hover:text-teal-600 font-medium">Jelajahi</a>
                    <a href="#" class="text-gray-600 hover:text-teal-600 font-medium">Jual</a>
                    <a href="#" class="text-gray-600 hover:text-teal-600 font-medium">Tentang</a>
                </div>

                <!-- Auth Buttons -->
                <div class="flex items-center space-x-3">
                    <a href="#" class="btn-secondary text-sm">Masuk</a>
                    <a href="#" class="btn-primary text-sm">Daftar</a>
                </div>
            </div>
        </div>
    </nav>

    <!-- Main Content -->
    <main class="min-h-screen">
        @yield('content')
    </main>

    <!-- Footer -->
    <footer class="bg-gray-900 text-white mt-20">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div class="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                <!-- Brand -->
                <div>
                    <div class="logo-container mb-4">
                        <img src="{{ asset('images/logo-waste2wear.png') }}" alt="Waste2Wear Logo" class="logo-image">
                        <span class="logo-text text-white">Waste2Wear</span>
                    </div>
                    <p class="text-gray-400 text-sm">Platform daur ulang produk untuk masa depan yang berkelanjutan.</p>
                </div>

                <!-- Links -->
                <div>
                    <h4 class="font-bold mb-4">Jelajahi</h4>
                    <ul class="space-y-2 text-sm text-gray-400">
                        <li><a href="#" class="hover:text-teal-400">Semua Produk</a></li>
                        <li><a href="#" class="hover:text-teal-400">Kategori</a></li>
                        <li><a href="#" class="hover:text-teal-400">Penjual Terbaik</a></li>
                    </ul>
                </div>

                <!-- Seller -->
                <div>
                    <h4 class="font-bold mb-4">Untuk Penjual</h4>
                    <ul class="space-y-2 text-sm text-gray-400">
                        <li><a href="#" class="hover:text-teal-400">Mulai Berjualan</a></li>
                        <li><a href="#" class="hover:text-teal-400">Panduan Penjual</a></li>
                        <li><a href="#" class="hover:text-teal-400">Dukungan</a></li>
                    </ul>
                </div>

                <!-- Company -->
                <div>
                    <h4 class="font-bold mb-4">Perusahaan</h4>
                    <ul class="space-y-2 text-sm text-gray-400">
                        <li><a href="#" class="hover:text-teal-400">Tentang Kami</a></li>
                        <li><a href="#" class="hover:text-teal-400">Kebijakan Privasi</a></li>
                        <li><a href="#" class="hover:text-teal-400">Syarat & Ketentuan</a></li>
                    </ul>
                </div>
            </div>

            <div class="border-t border-gray-800 pt-8">
                <p class="text-center text-gray-400 text-sm">© 2025 Waste2Wear. Semua hak dilindungi. Bersama kita ciptakan masa depan yang lebih hijau.</p>
            </div>
        </div>
    </footer>

    @yield('extra-js')
</body>
</html>
