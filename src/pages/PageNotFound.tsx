import Header from '../components/common/Header'
import Footer from '../components/common/Footer'
import { useNavigate } from 'react-router-dom'

function PageNotFound() {
    const navigate = useNavigate()
    return (
        <div className="flex min-h-screen flex-col bg-[#F9FAFB] font-sans text-slate-800">
            <Header />
            <section className="flex flex-1 items-center justify-center bg-white px-8 py-16 md:px-16 lg:px-24">
                <div className="flex flex-col items-center justify-center gap-4">
                    <div className="text-5xl font-bold text-amber-700">404</div>
                    <h1 className="text-3xl font-semibold text-amber-800">
                        Page Not Found
                    </h1>
                    <p className="max-w-md text-center text-slate-600 dark:text-gray-300">
                        The page you are looking for doesn’t exist or has been
                        moved. Try going back or head to the home page.
                    </p>
                    <button
                        onClick={() => navigate(-1)}
                        className="rounded-md bg-amber-700 px-6 py-3 text-sm font-semibold text-white shadow transition hover:bg-amber-800"
                    >
                        Go Back
                    </button>
                </div>
            </section>

            <Footer />
        </div>
    )
}

export default PageNotFound
