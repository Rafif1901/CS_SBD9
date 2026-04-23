'use client';

import { useState } from 'react';
import Image from 'next/image';

interface VariantType {
    name: string;
    image: string;
    price: string;
}

export default function ProductSlider({ variants }: { variants: VariantType[] }) {
    const [currentIndex, setCurrentIndex] = useState(0);

    const handlePrev = () => {
        setCurrentIndex((prevIndex) => 
        prevIndex === 0 ? variants.length - 1 : prevIndex - 1
        );
    };

    const handleNext = () => {
        setCurrentIndex((prevIndex) => 
        prevIndex === variants.length - 1 ? 0 : prevIndex + 1
        );
    };

    return (
        <div className="flex flex-col items-center w-full max-w-[400px]">
        <div className="flex items-center justify-between w-full">
        
            <button 
                onClick={handlePrev}
                className="w-10 h-10 flex items-center justify-center bg-white shadow hover:bg-gray-100 rounded-full text-green-800 font-bold text-xl transition-all"
            >
            &#10094;
            </button>

        <div className="w-64 h-64 relative flex items-center justify-center p-4">
            <Image 
                src={variants[currentIndex].image} 
                alt={variants[currentIndex].name}
                width={200}
                height={250}
                className="object-contain drop-shadow-xl transition-transform duration-300 hover:scale-105"
                priority
            />
        </div>

        <button 
            onClick={handleNext}
            className="w-10 h-10 flex items-center justify-center bg-white shadow hover:bg-gray-100 rounded-full text-green-800 font-bold text-xl transition-all"
        >
            &#10095;
        </button>

        </div>

        <div className="text-center mt-6 h-20">
            <h3 className="text-2xl font-bold text-gray-900">{variants[currentIndex].name}</h3>
            <p className="text-green-600 font-extrabold text-lg mt-1">{variants[currentIndex].price}</p>
        </div>

        <div className="flex gap-3 mt-2">
            {variants.map((_, index) => (
            <button
                key={index}
                onClick={() => setCurrentIndex(index)} 
                className={`rounded-full transition-all duration-300 ${
                index === currentIndex 
                    ? "w-8 h-2 bg-green-600" 
                    : "w-2 h-2 bg-gray-300 hover:bg-gray-400" 
                }`}
            />
        ))}
        </div>

    </div>
    );
}