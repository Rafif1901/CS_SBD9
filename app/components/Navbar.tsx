'use client';
import {useState} from 'react';

export default function Navbar(){
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    
    return(
        <>
        <nav className="flex justify-between items-center sticky top-0 z-50 bg-white p-4 shadow-sm w-full"> 
            
            <div className="bg-gray-200 px-6 py-2 rounded-full font-bold text-black cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" 
                fill="none" 
                viewBox="0 0 24 24"
                className="w-6 h-6 text-green-800"
                strokeWidth="1.5" 
                stroke="currentColor"> 
                <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
                </svg>
            </div>

            <button className="flex flex-col gap-[5px] cursor-pointer p-2 rounded hover:bg-gray-50 transition-colors" 
            onClick={()  => setIsMenuOpen(!isMenuOpen)}>
                <span className="block h-0.5 w-8 bg-gray-600"> </span>
                <span className="block h-0.5 w-8 bg-gray-600"> </span>
                <span className="block h-0.5 w-8 bg-gray-600"> </span>
            </button>
        </nav>

        {isMenuOpen &&(
            <div className="absolute top-20 right-4 bg-white shadow-xl rounded-xl p-4 flex flex-col min-w-[200px] z-50 border border-gray-100">
            <h3 className="font-bold border-b pb-2 mb-2 text-green-800">Product</h3>
            <a href="#taro-net" onClick={() => setIsMenuOpen(false)} className="py-2 px-2 hover:bg-green-50 rounded transition-colors text-sm font-semibold">Taro Net</a>
            <a href="#taro-3d" onClick={() => setIsMenuOpen(false)} className="py-2 px-2 hover:bg-green-50 rounded transition-colors text-sm font-semibold">Taro 3D Potato</a>
            <a href="#taro-waffel" onClick={() => setIsMenuOpen(false)} className="py-2 px-2 hover:bg-green-50 rounded transition-colors text-sm font-semibold">Taro Potato Waffel</a>
            <a href="#taro-cornpuff" onClick={() => setIsMenuOpen(false)} className="py-2 px-2 hover:bg-green-50 rounded transition-colors text-sm font-semibold">Taro Cornpuff</a>
        </div>
        )}
        </>
    );
}