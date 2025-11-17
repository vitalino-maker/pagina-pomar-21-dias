import Image from 'next/image';

export function Logo() {
  return (
    <div className="flex items-center gap-2">
      <Image 
        src="https://i.imgur.com/3jchiwP.png" 
        alt="Pomar 21 Dias Logo"
        width={150}
        height={38}
        className="object-contain"
      />
    </div>
  );
}
