import {
    ChevronRight,
    Heart,
    Phone,
    Search,
    ShoppingCart,
    User,
} from "lucide-react";

const mainMenus = [
    { title: "BEST-SELLING PLANS" },
    { title: "STYLES" },
    { title: "COLLECTIONS" },
    { title: "HOME INSPIRATION" },
    { title: "BUILDERS" },
    { title: "ABOUT US" },
];

const subMenus = [
    { title: "New House Plans" },
    { title: "Affordable Plans" },
    { title: "Farmhouse Plans" },
    { title: "Ranch House Plans" },
    { title: "Modern Home Designs" },
    { title: "HOME INSPIRATION" },
    { title: "BUILDERS" },
    { title: "ABOUT US" },
];

const Nav = () => {
    return (
        <div className="bg-gray-50">
            {/* --- Desktop Navbar --- */}
            <div className="hidden md:flex bg-gray-200 flex justify-between items-center text-sm">
                <div className="flex items-center bg-white py-2 px-8 space-x-4">
                    <span className="flex items-center font-bold space-x-1">
                        <span className="font-medium"><Phone className="w-4" strokeWidth={3} /></span>
                        <span>877-895-5299</span>
                    </span>
                    <button className="bg-[#06182e] font-bold text-white px-6 py-2 rounded">
                        LIVE CHAT
                    </button>
                </div>
                <p className="font-semibold text-lg">
                    FALL SALE! SAVE 15% SITEWIDE WITH CODE &nbsp;
                    <span className="font-bold">test1234</span>
                </p>
                <div className="bg-white py-2 px-8">
                    <button className="bg-[#06182e] font-bold text-white px-6 py-2 rounded">
                        CONTACT US
                    </button>
                </div>
            </div>
            <div className="hidden md:flex flex-col">
                <div className="bg-[#06182e] text-white flex items-center justify-between px-6 py-3">
                    <div className="flex-1 max-w-md">
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Search by Plan #, Name or Style"
                                className="w-full pl-4 pr-10 py-2 rounded focus:outline-none text-black"
                            />
                            <Search
                                className="absolute right-3 top-2.5 text-gray-500"
                                size={18}
                            />
                        </div>
                    </div>

                    {/* Icons */}
                    <div className="flex items-center space-x-4">
                        <User />
                        <Heart />
                        <ShoppingCart />
                    </div>
                </div>

                <div className="bg-[#06182e] text-white flex justify-center gap-14 text-sm font-semibold py-2">
                    {mainMenus.map((link, idx) => (
                        <button key={idx}>{link.title}</button>
                    ))}
                </div>
                <div>
                    <hr />
                </div>
                <div className="bg-[#06182e] text-white flex justify-center gap-2 lg:gap-10 px-6 py-2 text-sm">
                    {subMenus.map((sub, idx) => (
                        <button key={idx}>{sub.title}</button>
                    ))}
                </div>
                <div className="flex bg-gray-100 justify-center items-center gap-2 text-center py-3 font-semibold text-lg">
                    FIND YOUR DREAM HOME <ChevronRight className="w-4" />
                </div>
            </div>

            {/* --- Mobile Nav --- */}
            <div className="block md:hidden bg-[#06182e] h-screen">
                <div className="bg-gray-100 grid grid-cols-4 text-center py-4 border-b">
                    <div>
                        <User className="mx-auto" />
                        <p className="text-xs font-semibold">ACCOUNT</p>
                    </div>
                    <div>
                        <Heart className="mx-auto" />
                        <p className="text-xs font-semibold">FAVORITES</p>
                    </div>
                    <div>
                        <ShoppingCart className="mx-auto" />
                        <p className="text-xs font-semibold">CART</p>
                    </div>
                    <div>
                        <Phone className="mx-auto" />
                        <p className="text-xs font-semibold">CONTACT</p>
                    </div>
                </div>

                <div className="bg-gray-100 p-4 border-b">
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Search by Plan #, Name or Style"
                            className="w-full pl-4 pr-10 py-2 border rounded focus:outline-none"
                        />
                        <Search
                            className="absolute right-3 top-2.5 text-gray-500"
                            size={18}
                        />
                    </div>
                </div>

                <div className="text-white">
                    <div className="divide-y divide-gray-700">
                        {mainMenus.map((link, idx) => (
                            <div key={idx}>
                                <button className="w-full flex justify-between px-4 py-3 font-semibold">
                                    {link.title}
                                    {(link.title === "BEST-SELLING PLANS" ||
                                        link.title === "ABOUT US") && <ChevronRight />}
                                </button>

                                <div className="border border-gray-700"></div>
                                {link.title === "HOME INSPIRATION" && (
                                    <button className="w-full flex justify-between px-4 py-3 font-semibold">
                                        FARMHOUSE PLAN <ChevronRight />
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>

                    <div className="border-t border-gray-700"></div>
                    <div className="mt-6">
                        {subMenus.map((sub, idx) => (
                                <div key={idx}>
                                    <button className="w-full flex justify-between px-4 py-2 font-semibold">
                                        {sub.title}
                                    </button>
                                </div>
                            ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Nav;
