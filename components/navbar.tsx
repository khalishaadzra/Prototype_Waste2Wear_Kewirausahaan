"use client";

import Link from "next/link";
import { useState } from "react";
import Image from "next/image";
import { useAuth } from "@/app/auth-context";
import { usePathname, useRouter } from "next/navigation";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  const isPublicPage =
    pathname === "/" || pathname === "/login" || pathname === "/register";
  if (isPublicPage) {
    return null;
  }

  const handleLogout = async () => {
    await logout(); // tunggu logout selesai
    router.push("/"); // baru arahkan ke landing page
  };

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link
            href="/home"
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <div className="w-10 h-10 relative rounded-full overflow-hidden bg-teal-50 border-2 border-teal-600 flex items-center justify-center flex-shrink-0">
              <Image
                src="/images/logo-waste2wear.png"
                alt="Waste2Wear Logo"
                width={32}
                height={32}
                className="object-contain"
              />
            </div>
            <span className="text-xl font-bold text-teal-600 hidden sm:inline">
              Waste2Wear
            </span>
          </Link>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <input
              type="text"
              placeholder="Cari bahan tekstil..."
              className="w-full px-4 py-2 border-2 border-gray-200 rounded-full focus:outline-none focus:border-teal-600"
            />
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/products/search"
              className="text-gray-700 hover:text-teal-600 font-medium transition-colors"
            >
              Jelajahi
            </Link>
            <Link
              href="/products/create"
              className="text-gray-700 hover:text-teal-600 font-medium transition-colors"
            >
              Jual
            </Link>

            {user ? (
              <div className="relative">
                <button
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="flex items-center gap-2 hover:opacity-80 transition-opacity"
                >
                  <div className="w-10 h-10 relative rounded-full overflow-hidden border-2 border-teal-600">
                    <Image
                      src={user.avatar || "/placeholder.svg "}
                      alt={user.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <span className="text-sm font-semibold text-gray-900 hidden sm:inline">
                    {user.name}
                  </span>
                </button>

                {/* Profile Dropdown */}
                {isProfileOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50">
                    <Link
                      href="/profile"
                      className="block px-4 py-2 text-gray-700 hover:bg-teal-50 hover:text-teal-600 transition-colors"
                      onClick={() => setIsProfileOpen(false)}
                    >
                      Profil Saya
                    </Link>
                    <Link
                      href="/products/create"
                      className="block px-4 py-2 text-gray-700 hover:bg-teal-50 hover:text-teal-600 transition-colors"
                      onClick={() => setIsProfileOpen(false)}
                    >
                      Jual Produk
                    </Link>
                    <hr className="my-2" />
                    <button
                      onClick={() => {
                        handleLogout();
                        setIsProfileOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 transition-colors font-medium"
                    >
                      Keluar
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                href="/"
                className="px-6 py-2 bg-teal-600 text-white rounded-full hover:bg-teal-700 font-medium transition-colors"
              >
                Masuk
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-gray-100">
            <input
              type="text"
              placeholder="Cari bahan tekstil..."
              className="w-full px-4 py-2 border-2 border-gray-200 rounded-full mb-4 focus:outline-none focus:border-teal-600"
            />
            <div className="flex flex-col gap-3">
              <Link
                href="/products/search"
                className="text-gray-700 hover:text-teal-600 font-medium"
              >
                Jelajahi
              </Link>
              <Link
                href="/products/create"
                className="text-gray-700 hover:text-teal-600 font-medium"
              >
                Jual
              </Link>
              {user ? (
                <>
                  <Link
                    href="/profile"
                    className="text-gray-700 hover:text-teal-600 font-medium"
                  >
                    Profil Saya
                  </Link>
                  <button
                    onClick={() => {
                      handleLogout();
                      setIsProfileOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 transition-colors font-medium"
                  >
                    Keluar
                  </button>
                </>
              ) : (
                <Link
                  href="/"
                  className="px-6 py-2 bg-teal-600 text-white rounded-full hover:bg-teal-700 font-medium text-center"
                >
                  Masuk
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
