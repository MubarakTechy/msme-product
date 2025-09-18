import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 bg-[#ffde22]">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full">
        <div className="flex justify-center mb-8">
          <div className="relative">
            <div className="w-24 h-24 bg-[#ff414e] rounded-full absolute -top-2 -left-2 opacity-80"></div>
            <div className="w-24 h-24 bg-[#ff8928] rounded-full absolute -bottom-2 -right-2 opacity-80"></div>
            <div className="w-24 h-24 bg-white rounded-full relative z-10 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-[#ff414e]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </div>
          </div>
        </div>
        
        <h1 className="text-3xl font-bold text-center mb-2 text-gray-800">Product Catalog</h1>
        <p className="text-gray-600 text-center mb-8">Discover amazing products with our curated collection</p>
        
        <Link href="/products" className="block w-full bg-[#ff414e] hover:bg-[#e03a46] text-white text-center font-bold py-3 px-4 rounded-lg transition duration-200">
          Browse Products
        </Link>
        
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-500">
            Shop smarter, find quality, and enjoy fast delivery.
          </p>
        </div>
      </div>
      
      <div className="mt-8 flex space-x-4">
        <div className="w-4 h-4 bg-[#ff414e] rounded-full"></div>
        <div className="w-4 h-4 bg-[#ff8928] rounded-full"></div>
        <div className="w-4 h-4 bg-white rounded-full"></div>
      </div>
    </div>
  );
}
