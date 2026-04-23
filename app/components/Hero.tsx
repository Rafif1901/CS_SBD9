import Image from 'next/image';

export default function Hero(){
    return(
        <section className="flex flex-col items-center text-center">
            <Image src="/logo-taro-net.png"
                alt="Logo Taro"
                width={300}
                height={150}
                priority
                />
            <h1 className="mt-6 text-2xl font-bold text-green-800">
                Sudah ada di Indonesia sejak 1984
            </h1>
        </section>
    );
}