import Link from "next/link"

const Header = () => {
    return(
        <header className="w-full h-16 bg-white shadow-md flex justify-between items-center px-4 top-0">
            <h1 className=" text-lg xl:text-xl font-bold"><Link href="/">LinkUp</Link></h1>
            <div className="flex gap-3 xl:gap-6 items-center h-full">
                <button className="font-semibold text-base xl:text-lg"><Link href="/dashboard">Dashboard</Link></button>
                <button className="font-semibold text-base xl:text-lg"><Link href="/orders">Orders</Link></button>
                <button className="font-semibold text-base xl:text-lg"><Link href="/about">About</Link></button>
                <div className="w-8 h-8 rounded-full bg-gray-300 flex justify-center items-center">

                </div>
            </div>
        </header>
    )
}

export default Header