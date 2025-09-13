import Header from '../components/common/Header'
import Footer from '../components/common/Footer'

function SellItemPage() {
    return (
        <div className="flex min-h-screen flex-col bg-[#F9FAFB] font-sans text-slate-800 dark:bg-[#111827] dark:text-gray-100">
            <Header />
            <section className="bg-gradient-to-b from-slate-100 to-white px-6 pt-10">
                <div className="mx-auto max-w-7xl space-y-10">
                    <div className="text-center">
                        <h2 className="text-4xl font-extrabold text-amber-600 dark:text-white">
                            List An Item
                        </h2>
                        <p className="mx-auto mt-4 max-w-3xl text-base text-gray-600 dark:text-gray-300">
                            In this page, you can upload details of the item you
                            wish to sell
                        </p>
                    </div>
                </div>
            </section>

            <main className="flex-1 bg-gradient-to-b from-white to-white px-6">
                <section className="bg-gradient-to-b from-white to-white px-6">
                    <div className="mx-auto my-10 flex max-w-5xl flex-col flex-wrap gap-4 bg-amber-50 p-4">
                        <h1 className="text-center text-lg font-bold text-gray-700">
                            Item Details
                        </h1>

                        <div className="flex-start flex flex-col gap-2">
                            <span className="text-sm font-semibold text-gray-700">
                                Title:
                            </span>
                            <input type="text" />
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    )
}

export default SellItemPage
