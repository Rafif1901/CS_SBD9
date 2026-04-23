import ProductSlider from './ProductSlider';

const productCategories = [
    {
        id: "taro-net", 
        title: "Taro Net",
        headline: "",
        description: "1. Product snack anak no 1 di Indonesia.\n2. Memiliki variasi rasa yg disukai digemari anak.\n3. Tidak bikin haus dan tidak lengket di tangan.\n4. Terjamin kualitasnya, lebih dari 30 tahun berpetualang bersama anak Indonesia.",
        items: [
            { name: "Cowboy Steak", image: "/steak.jpg", price: "Rp 5.500" },
            { name: "Potato BBQ", image: "/bbq.jpg", price: "Rp 5.500" },
            { name: "Italian Pizza", image: "/pizza.jpg", price: "Rp 5.500" },
            { name: "Seaweed", image: "/seaweed.jpeg", price: "Rp 5.500" }
        ]
    },
    {
        id: "taro-3d",
        title: "Taro Net 3D Potato",
        headline: "",
        description: "1. Bentuknya 3 Dimensi yang unik, bikin ngemil jadi lebih seru.\n2. Kombinasi lezat kentang asli & bumbu rasa baru.\n3. Design packaging penuh petualangan dgn warna yg menarik.",
        items: [
            { name: "Tornado Cheese", image: "/cheese-3d.png", price: "Rp 6.000" },
            { name: "Jungle Chicken", image: "/chicken-3d.jpg", price: "Rp 6.000" }
        ]
    },
    {
        id: "taro-waffel",
        title: "Taro Potato Waffel",
        headline: "Terbuat dari Kentang Asli",
        description: "1. Snack Kentang berbentuk Waffel yg Seru.\n2. Terbuat dari KENTANG ASLI (bukan hanya perisa kentang).\n3. Potongan snack yang pas di mulut remaja.\n4. Lebih tebal, sehingga menambah kerenyahan.\n5. Gabungan 2 rasa yang sedang trend di kalangan remaja.",
        items: [
            { name: "BBQ Seaweed", image: "/waffel-bbq.jpg", price: "Rp 6.000" },
            { name: "Smoked Beef & Cheese", image: "/waffel-beef.jpg", price: "Rp 6.000" }
        ]
    },
    { 
        id: "taro-cornpuff",
        title: "Taro Corn Puff",
        headline: "Bentuk UNIK Bergelombang! PERTAMA di INDONESIA",
    
        description: "1. Snack Jagung berbentuk unik yg Seru.\n2. Terbuat dari JAGUNG ASLI berkualitas.\n3. Potongan snack yang pas di mulut remaja.\n4. Super renyah, menambah keseruan ngemil.\n5. Gabungan 2 rasa yang sedang trend di kalangan remaja.",
        items: [
            { name: "Salted Caramel", image: "/puff-caramel.png", price: "Rp 5.000" },
            { name: "Roasted Corn", image: "/puff-corn.png", price: "Rp 5.000" }
        ]
    }
];

export default function ProductSection() {
    return (
        <div className="flex flex-col w-full bg-gray-50">
            {productCategories.map((category) => (
        
        <section 
                key={category.id} 
            id={category.id} 
            className="py-16 px-4 md:px-10 border-b border-gray-200 flex flex-col md:flex-row gap-10 items-center justify-center"
            >
            <div className="w-full md:w-1/2 flex flex-col justify-center">
                <h2 className="text-4xl font-extrabold text-green-800 mb-4 tracking-tight">
            {category.title}
                </h2>
            
            {category.headline && (
                <h3 className="text-xl font-bold text-yellow-500 mb-4">
                    {category.headline}
                </h3>
            )}
            
                <p className="text-gray-700 leading-relaxed whitespace-pre-line bg-white p-6 rounded-xl shadow-sm border-l-4 border-green-500">
                    {category.description}
                </p>
            </div>

            <div className="w-full md:w-1/2 flex justify-center">
                <ProductSlider variants={category.items} />
            </div>
        </section>
        ))}
    </div>
  );
}