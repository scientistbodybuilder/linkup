import Link from "next/link"

const Footer = () => {
    return(<footer className="w-full h-auto bg-gray-100 flex flex-col justify-center items-center px-10 bottom-0">
        <h3 className="text-lg md:text-xl xl:text-2xl font-bold mt-6">LinkUp</h3>
        <div className="flex gap-3 items-center justify-center mb-4 mt-2">
            <p className="text-sm md:text-base xl:text-lg text-gray-600 font-semibold"><Link href="/dashboard">Dashboard</Link></p>
            <p className="text-sm md:text-base xl:text-lg text-gray-600 font-semibold"><Link href="/orders">Orders</Link></p>
            <p className="text-sm md:text-base xl:text-lg text-gray-600 font-semibold"><Link href="/about">About</Link></p>
        </div>

        <div className="w-full flex items-center justify-between mb-4">
            <div>
                <p className="text-sm xl:text-base text-gray-600">© 2025 LinkUp</p>
            </div>
            <div className="flex gap-4 items-center">
                <p className="text-sm xl:text-base text-gray-600">Privacy Policy</p>
                <p className="text-sm xl:text-base text-gray-600">Terms</p>
            </div>
        </div>

    </footer>)
}

export default Footer