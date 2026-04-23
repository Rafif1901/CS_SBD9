export default function Footer(){
    return(
        <footer className="bg-black text-white p-10">
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                
                <div>
                    <h4 className="font-bold mb-4 text-green-500">Berlangganan</h4>
                    <div className="flex">
                        <input
                            type="email"
                            placeholder="Email Anda..."
                            className="px-4 py-2 text-black w-full focus:outline-none" 
                        />
                        <button className="bg-green-600 px-4 py-2 font-bold hover:bg-green-500 transition-colors">
                            Kirim
                        </button>
                    </div>
                </div>

                <div>
                    <h4 className="font-bold mb-4 text-gray-400">COMPANY</h4>
                    <ul className="flex flex-col gap-2">
                        <li className="hover:text-green-500 cursor-pointer transition-colors">Tentang Kami</li>
                        <li className="hover:text-green-500 cursor-pointer transition-colors">Sejarah Taro</li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold mb-4 text-gray-400">KOMUNITAS</h4>
                    <ul className="flex flex-col gap-2">
                        <li className="hover:text-green-500 cursor-pointer transition-colors">Taro Rangers Camp</li>
                        <li className="hover:text-green-500 cursor-pointer transition-colors">Galeri</li>
                    </ul>
                </div>

            </div> 

            <div className="mt-10 pt-4 border-t border-gray-700 text-center text-sm text-gray-500">
                Created by Muhammad Rafif 
            </div>
            
        </footer>
    );
}