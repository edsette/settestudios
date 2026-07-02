"use client";

export default function Footer() {
  return (
    <footer className="relative border-t border-[#353112]/50 py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          <div>
            <span className="text-lg font-display tracking-[0.15em] text-[#F4F4F2]">Sette<span className="text-[#EBED7C]">Studios</span></span>
            <p className="mt-2 text-sm text-[#817C61]">Premium Landing Pages. Built to convert.</p>
          </div>
          <div className="flex items-center gap-8">
            <a href="mailto:hello@settestudios.com" className="text-sm text-[#817C61] hover:text-[#EBED7C] transition-colors duration-300">hello@settestudios.com</a>
            <a href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer" className="text-sm text-[#817C61] hover:text-[#EBED7C] transition-colors duration-300">WhatsApp</a>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-[#353112]/30 flex flex-col lg:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#817C61]/60">&copy; {new Date().getFullYear()} SetteStudios. All rights reserved.</p>
          <p className="text-xs text-[#817C61]/40">Crafted with precision.</p>
        </div>
      </div>
    </footer>
  );
}