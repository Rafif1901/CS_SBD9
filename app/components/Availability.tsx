import Image from 'next/image';

export default function Availability(){
    return(
        <section className="flex flex-col items-center justify-center text-center">
            <h2 className="text-2xl text-black font-bold mb-6"> Dapat dibeli di</h2>
            <div className="flex items-center gap-8">
                <Image src="/alfamart-logo.png"
                alt="Alfamart"
                width={80}
                height={80}
                />
                <Image src="/indomaret-logo.png"
                alt="Indomaret"
                width={80}
                height={80}
                />
            </div>
        </section>
    );
}