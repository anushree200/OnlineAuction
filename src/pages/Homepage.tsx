import { Gavel, Globe2 } from 'lucide-react'
import Header from '../components/common/Header'
import Footer from '../components/common/Footer'
import { useNavigate } from 'react-router-dom'

function Homepage() {
    const navigate = useNavigate()
    return (
        <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 font-sans text-slate-800">
            {/* HEADER */}
            {/* <Header /> */}

            {/* HERO */}
            <section className="relative">
                <div className="clip-path-diagonal absolute inset-0 bg-gradient-to-br from-amber-400 to-orange-500" />
                <div className="relative z-10 flex flex-col items-center justify-between gap-12 px-8 py-20 text-white md:flex-row md:px-16 lg:px-24">
                    {/* Left */}
                    <div className="max-w-xl space-y-6">
                        <h2 className="text-4xl font-extrabold leading-tight md:text-5xl">
                            Discover, Bid, and Win at{' '}
                            <span className="text-amber-100">BidSphere</span>
                        </h2>
                        <p className="leading-relaxed">
                            Join thousands of buyers and sellers in real-time
                            auctions for rare collectibles, antiques, art, and
                            more. Secure, transparent, and global.
                        </p>
                        <div className="flex flex-wrap gap-4 pt-4">
                            <button
                                onClick={() => navigate('/auctions')}
                                className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-amber-700 shadow transition hover:bg-amber-50"
                            >
                                Start Bidding
                            </button>
                            <button
                                onClick={() => navigate('/sell-item')}
                                className="rounded-full border border-white/80 px-6 py-3 text-sm font-semibold text-white shadow transition hover:bg-white hover:text-amber-700"
                            >
                                List an Item
                            </button>
                        </div>
                    </div>

                    {/* Right (icon visual) */}
                    <div className="flex h-56 w-56 flex-shrink-0 items-center justify-center rounded-full bg-white/20 shadow-lg md:h-64 md:w-64">
                        <Gavel className="h-28 w-28 text-white" />
                    </div>
                </div>
            </section>

            {/* FEATURES */}
            <section className="bg-white px-8 py-16 md:px-16 lg:px-24">
                <div className="grid gap-10 md:grid-cols-2">
                    {/* Card 1 */}
                    <div className="transform rounded-2xl bg-amber-50 p-6 shadow-md transition hover:-translate-y-1 hover:shadow-lg">
                        <div className="mb-4 flex items-center gap-3">
                            <Gavel className="text-amber-500" />
                            <h3 className="text-lg font-semibold text-amber-800">
                                Secure Bidding
                            </h3>
                        </div>
                        <p className="text-sm leading-relaxed text-slate-600">
                            Place bids with confidence using our encrypted
                            payment system and real-time bidding protection.
                        </p>
                    </div>

                    {/* Card 2 */}
                    <div className="transform rounded-2xl bg-amber-50 p-6 shadow-md transition hover:-translate-y-1 hover:shadow-lg">
                        <div className="mb-4 flex items-center gap-3">
                            <Globe2 className="text-amber-500" />
                            <h3 className="text-lg font-semibold text-amber-800">
                                Global Marketplace
                            </h3>
                        </div>
                        <p className="text-sm leading-relaxed text-slate-600">
                            Connect with buyers and sellers from around the
                            world, expanding your reach beyond borders.
                        </p>
                    </div>
                </div>
            </section>

            {/* FOOTER */}
            {/* <Footer /> */}

            {/* Diagonal Hero Shape */}
            <style>{`
        .clip-path-diagonal {
          clip-path: polygon(0 0, 100% 0, 100% 85%, 0% 100%);
        }
      `}</style>
        </div>
    )
}

export default Homepage;