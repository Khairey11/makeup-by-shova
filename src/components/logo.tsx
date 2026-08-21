'use client';

import Image from 'next/image';

export function Logo({ className = 'h-10 w-10' }: { className?: string }) {
  return (
    <Image
      src="/images/logo-emblem.png"
      alt="Make Up by Shova"
      width={40}
      height={40}
      className={className}
      priority
    />
  );
}

export function LogoFull({ className = '', dark = false }: { className?: string; dark?: boolean }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <Image
        src="/images/logo-emblem.png"
        alt="Make Up by Shova"
        width={36}
        height={36}
        className="h-9 w-9 rounded-full"
        priority
      />
      <div className="flex flex-col leading-none">
        <span
          className={`font-[family-name:var(--font-inter)] text-[10px] tracking-[0.25em] uppercase ${
            dark ? 'text-ivory/60' : 'text-brown-muted'
          }`}
        >
          Makeup by
        </span>
        <span
          className={`font-[family-name:var(--font-cormorant)] text-xl font-semibold italic ${
            dark ? 'text-ivory' : 'text-brown-deep'
          }`}
        >
          Shova
        </span>
      </div>
    </div>
  );
}
