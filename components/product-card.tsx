import Link from "next/link"
import { Heart, Leaf } from "lucide-react"

interface ProductCardProps {
  id: string
  title: string
  price: number
  image: string
  material: string
  seller: string
  rating: number
  isFavorite?: boolean
}

export default function ProductCard({
  id,
  title,
  price,
  image,
  material,
  seller,
  rating,
  isFavorite = false,
}: ProductCardProps) {
  return (
    <Link href={`/product/${id}`}>
      <div className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group cursor-pointer">
        {/* Image Container */}
        <div className="relative overflow-hidden bg-teal-50 h-64">
          <img
            src={image || "/placeholder.svg"}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {/* Favorite Button */}
          <button className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-md hover:bg-teal-50 transition-colors">
            <Heart size={20} className={isFavorite ? "fill-red-500 text-red-500" : "text-gray-400"} />
          </button>
          {/* Material Badge */}
          <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-white/95 backdrop-blur px-3 py-2 rounded-full">
            <Leaf size={16} className="text-green-600" />
            <span className="text-sm font-medium text-gray-700">{material}</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 text-balance">{title}</h3>

          {/* Seller Info */}
          <p className="text-sm text-gray-600 mb-3">Dari {seller}</p>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-4">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <span key={i} className={`text-lg ${i < Math.floor(rating) ? "text-gold" : "text-gray-300"}`}>
                  ★
                </span>
              ))}
            </div>
            <span className="text-sm text-gray-600">({rating})</span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-teal">Rp {price.toLocaleString("id-ID")}</span>
          </div>
        </div>
      </div>
    </Link>
  )
}
