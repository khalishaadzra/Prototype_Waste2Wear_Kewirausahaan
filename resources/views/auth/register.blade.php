@extends('layouts.app')

@section('title', 'Daftar - Waste2Wear')

@section('content')
<div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-50 to-green-50 py-12 px-4">
    <div class="w-full max-w-md">
        <!-- Card Container -->
        <div class="card">
            <!-- Header -->
            <div class="text-center mb-8">
                <div class="flex justify-center mb-4">
                    <img src="{{ asset('images/logo-waste2wear.png') }}" alt="Waste2Wear Logo" class="h-20 w-auto object-contain">
                </div>
                <h1 class="text-2xl font-bold text-gray-800 mb-2">Bergabunglah dengan Kami</h1>
                <p class="text-gray-600 text-sm">Mulai perjalanan daur ulang Anda hari ini</p>
            </div>

            <!-- Registration Form -->
            <form class="space-y-4">
                <!-- Full Name Field -->
                <div>
                    <label class="block text-sm font-semibold text-gray-700 mb-2">Nama Lengkap</label>
                    <input type="text" placeholder="Nama Anda" class="input-field" required>
                </div>

                <!-- Email Field -->
                <div>
                    <label class="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                    <input type="email" placeholder="nama@email.com" class="input-field" required>
                </div>

                <!-- Phone Field -->
                <div>
                    <label class="block text-sm font-semibold text-gray-700 mb-2">Nomor Telepon</label>
                    <input type="tel" placeholder="+62 812 3456 7890" class="input-field" required>
                </div>

                <!-- Password Field -->
                <div>
                    <label class="block text-sm font-semibold text-gray-700 mb-2">Kata Sandi</label>
                    <input type="password" placeholder="••••••••" class="input-field" required>
                </div>

                <!-- Confirm Password Field -->
                <div>
                    <label class="block text-sm font-semibold text-gray-700 mb-2">Konfirmasi Kata Sandi</label>
                    <input type="password" placeholder="••••••••" class="input-field" required>
                </div>

                <!-- Account Type Selection -->
                <div>
                    <label class="block text-sm font-semibold text-gray-700 mb-3">Tipe Akun</label>
                    <div class="space-y-2">
                        <label class="flex items-center space-x-3 p-3 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-teal-300 transition">
                            <input type="radio" name="account_type" value="buyer" class="w-4 h-4 text-teal-600" checked>
                            <div>
                                <p class="font-medium text-gray-800">Pembeli</p>
                                <p class="text-xs text-gray-500">Beli produk daur ulang</p>
                            </div>
                        </label>
                        <label class="flex items-center space-x-3 p-3 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-teal-300 transition">
                            <input type="radio" name="account_type" value="seller" class="w-4 h-4 text-teal-600">
                            <div>
                                <p class="font-medium text-gray-800">Penjual</p>
                                <p class="text-xs text-gray-500">Jual produk daur ulang Anda</p>
                            </div>
                        </label>
                    </div>
                </div>

                <!-- Terms & Conditions -->
                <label class="flex items-start space-x-2 cursor-pointer">
                    <input type="checkbox" class="w-4 h-4 rounded border-gray-300 text-teal-600 mt-1" required>
                    <span class="text-gray-600 text-sm">
                        Saya setuju dengan
                        <a href="#" class="text-teal-600 hover:text-teal-700 font-medium">Syarat & Ketentuan</a>
                        dan
                        <a href="#" class="text-teal-600 hover:text-teal-700 font-medium">Kebijakan Privasi</a>
                    </span>
                </label>

                <!-- Register Button -->
                <button type="submit" class="btn-primary w-full mt-6">Daftar Sekarang</button>
            </form>

            <!-- Divider -->
            <div class="divider"></div>

            <!-- Social Registration -->
            <div class="space-y-3">
                <button type="button" class="w-full flex items-center justify-center space-x-2 border-2 border-gray-200 rounded-lg py-3 hover:border-teal-300 transition">
                    <svg class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                    </svg>
                    <span class="text-gray-700 font-medium">Daftar dengan Google</span>
                </button>
            </div>

            <!-- Login Link -->
            <div class="text-center mt-6 pt-6 border-t border-gray-200">
                <p class="text-gray-600 text-sm">
                    Sudah punya akun?
                    <a href="#" class="text-teal-600 hover:text-teal-700 font-bold">Masuk di sini</a>
                </p>
            </div>
        </div>

        <!-- Info -->
        <div class="mt-8 text-center">
            <p class="text-gray-500 text-xs">Kami berkomitmen melindungi privasi Anda</p>
        </div>
    </div>
</div>
@endsection
