import Header from '../components/common/Header'
import Footer from '../components/common/Footer'
const ITEMS = [
    'Vintage Watch',
    'Bluetooth Speaker',
    'Designer Handbag',
    'Electric Guitar',
    'Mountain Bike',
    'Diamond Ring',
]

const CURRENT_BIDS = [2100, 1500, 3400, 2750, 5200, 8800] // in ₹
const TIME_LEFT = ['1h 45m', '3h 20m', '50m', '2h 10m', '4h 5m', '25m']

function AuctionsPage() {
    return (
        <div className="flex min-h-screen flex-col bg-[#F9FAFB] font-sans text-slate-800 dark:bg-[#111827] dark:text-gray-100">
            <Header />
            <section className="bg-gradient-to-b from-slate-100 to-white px-6 pt-10">
                <div className="mx-auto max-w-7xl space-y-10">
                    <div className="text-center">
                        <h2 className="text-4xl font-extrabold text-amber-600 dark:text-white">
                            Listed Items
                        </h2>
                        <p className="mx-auto mt-4 max-w-3xl text-base text-gray-600 dark:text-gray-300">
                            In this page, you can view all the listed items. If
                            you wish to buy one proceed by bidding a price
                            greater than the current bid
                        </p>
                    </div>
                </div>
            </section>
            <section className="bg-white px-8 py-16 md:px-16 lg:px-24">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-4">
                    {ITEMS.map((item, ind) => (
                        <div
                            key={ind}
                            className="flex flex-col rounded-md border border-gray-200 shadow transition hover:shadow-lg"
                        >
                            <img
                                src={`https://placehold.co/400x200?text=${item}`}
                                alt={`Auction Item ${item}`}
                                className="h-48 w-full object-cover"
                            />

                            <div className="flex flex-1 flex-col gap-2 p-4">
                                <h2 className="text-lg font-semibold text-gray-700">
                                    Item: {ITEMS[ind]}
                                </h2>
                                <p className="text-sm">
                                    Ends in {TIME_LEFT[ind]}
                                </p>
                                <div className="mt-auto">
                                    <p className="text-sm">
                                        Current Bid: ${CURRENT_BIDS[ind]}
                                    </p>
                                    <button className="mt-2 w-full rounded-md bg-amber-600 px-3 py-1 text-sm text-gray-200">
                                        Bid Now
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
            <Footer />
        </div>
    )
}

export default AuctionsPage
