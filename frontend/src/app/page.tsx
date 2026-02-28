import Link from "next/link";
import { Search } from "lucide-react"; // Make sure to install lucide-react or use standard icons

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <header className="relative bg-black min-h-[600px] flex items-center mb-16">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="/assets/hero-bg.jpg"
            alt="Sunrise over majestic South Indian temple"
            className="w-full h-full object-cover opacity-60"
            loading="lazy"
          />
        </div>

        <div className="container relative z-10 px-6 mx-auto text-center text-white">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight text-white drop-shadow-lg">
            Plan Your Divine Journey
          </h1>
          <p className="text-xl md:text-2xl mb-10 max-w-2xl mx-auto font-light drop-shadow-md text-gray-100">
            Discover the best stays, cheap local eats & clear travel costs for your ultimate temple trip.
          </p>

          <div className="max-w-2xl mx-auto bg-white rounded-full p-2 flex items-center shadow-2xl">
            <Search className="text-gray-400 ml-4 w-6 h-6 shrink-0" />
            <input
              type="text"
              placeholder="Enter temple name, location, or budget..."
              className="w-full px-4 py-3 bg-transparent text-gray-800 outline-none text-lg"
            />
            <button className="bg-[var(--primary)] hover:bg-[#c9302c] text-white px-8 py-3 rounded-full font-medium transition-colors whitespace-nowrap">
              Search
            </button>
          </div>
        </div>
      </header>

      {/* Popular Routes Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Popular Routes & Estimates</h2>
            <p className="text-gray-600 text-lg">Discover common starting points and estimated tour package costs.</p>
          </div>

          <div className="overflow-x-auto shadow-sm rounded-xl border border-gray-100">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b-2 border-gray-200">
                  <th className="p-4 text-gray-700 font-semibold">From City</th>
                  <th className="p-4 text-gray-700 font-semibold">Temple / Route</th>
                  <th className="p-4 text-gray-700 font-semibold">Price Estimate</th>
                  <th className="p-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <tr className="bg-white hover:bg-gray-50 transition-colors">
                  <td className="p-4"><span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium">Delhi</span></td>
                  <td className="p-4 font-medium text-gray-800">Varanasi (Temple Tour)</td>
                  <td className="p-4 text-[var(--primary)] font-bold">₹31,500+</td>
                  <td className="p-4 text-right">
                    <Link href="/planner" className="text-sm border border-[var(--primary)] text-[var(--primary)] hover:bg-[var(--primary)] hover:text-white px-4 py-2 rounded-lg transition-colors inline-block">
                      View Plan &rarr;
                    </Link>
                  </td>
                </tr>
                <tr className="bg-gray-50 border-white hover:bg-gray-100 transition-colors">
                  <td className="p-4"><span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium">Delhi</span></td>
                  <td className="p-4 font-medium text-gray-800">South India Temple Tour</td>
                  <td className="p-4 text-[var(--primary)] font-bold">₹35,000+</td>
                  <td className="p-4 text-right">
                    <Link href="/planner" className="text-sm border border-[var(--primary)] text-[var(--primary)] hover:bg-[var(--primary)] hover:text-white px-4 py-2 rounded-lg transition-colors inline-block">
                      View Plan &rarr;
                    </Link>
                  </td>
                </tr>
                <tr className="bg-white hover:bg-gray-50 transition-colors">
                  <td className="p-4"><span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium">Mumbai</span></td>
                  <td className="p-4 font-medium text-gray-800">South India Pilgrimage</td>
                  <td className="p-4 text-[var(--primary)] font-bold">₹20,500+</td>
                  <td className="p-4 text-right">
                    <Link href="/planner" className="text-sm border border-[var(--primary)] text-[var(--primary)] hover:bg-[var(--primary)] hover:text-white px-4 py-2 rounded-lg transition-colors inline-block">
                      View Plan &rarr;
                    </Link>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Popular Pilgrimages</h2>
            <p className="text-gray-600 text-lg">Explore sacred destinations loved by millions of devotees.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Card 1 */}
            <Link href="/destinations/tirupati" className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 block">
              <div className="h-60 overflow-hidden relative">
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur pb-1 px-3 rounded-full text-sm font-bold text-[var(--accent)] z-10 shadow-sm">
                  ★ Top Rated
                </div>
                <img
                  src="/assets/tirupati.jpg"
                  alt="Tirupati"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-gray-900 group-hover:text-[var(--primary)] transition-colors">Tirumala Tirupati</h3>
                <p className="text-gray-600 mb-4 line-clamp-2">The spiritual capital of Andhra Pradesh, abode of Lord Venkateswara nestled in the lush Seshachalam Hills.</p>
                <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                  <span className="font-semibold text-gray-700">Starts at ₹3,500</span>
                  <span className="text-[var(--primary)] font-medium group-hover:translate-x-1 transition-transform inline-block">View Details &rarr;</span>
                </div>
              </div>
            </Link>

            {/* Card 2 */}
            <Link href="/destinations/srisailam" className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 block">
              <div className="h-60 overflow-hidden relative">
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur pb-1 px-3 rounded-full text-sm font-bold text-red-500 z-10 shadow-sm">
                  🔥 Trending
                </div>
                <img
                  src="/assets/srisailam.jpg"
                  alt="Srisailam"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-gray-900 group-hover:text-[var(--primary)] transition-colors">Srisailam</h3>
                <p className="text-gray-600 mb-4 line-clamp-2">Home to one of the 12 Jyotirlingas, peacefully located in the dense Nallamala forest beside the Krishna river.</p>
                <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                  <span className="font-semibold text-gray-700">Starts at ₹2,800</span>
                  <span className="text-[var(--primary)] font-medium group-hover:translate-x-1 transition-transform inline-block">View Details &rarr;</span>
                </div>
              </div>
            </Link>
          </div>

          <div className="text-center mt-12">
            <Link href="/destinations" className="bg-gray-900 text-white px-8 py-4 rounded-full font-medium hover:bg-gray-800 transition-colors inline-block shadow-lg">
              View All Destinations &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action Planner */}
      <section className="py-24 bg-gradient-to-br from-orange-50 to-red-50">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Know Your Costs Before You Go</h2>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            Use our interactive planner to calculate your exact expenses including travel, room stays, local transport, and food.
          </p>
          <Link href="/planner" className="bg-[var(--primary)] hover:bg-[#c9302c] text-white text-lg px-10 py-4 rounded-full font-bold shadow-xl transition-transform hover:scale-105 inline-block">
            Try Trip Calculator
          </Link>
        </div>
      </section>

    </main>
  );
}
