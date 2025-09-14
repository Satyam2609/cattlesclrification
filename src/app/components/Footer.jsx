"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-gray-50 text-gray-700 border-t border-gray-200 mt-10">
      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-start md:items-center">
        
        {/* Logo / Brand */}
        <div className="mb-6 md:mb-0">
          <h1 className="text-2xl font-bold text-indigo-600">CattleVision</h1>
          <p className="text-gray-500 mt-1 text-sm">Breed classification & insights at a glance.</p>
        </div>

        {/* Links */}
        <div className="flex flex-col md:flex-row gap-6 md:gap-12">
          <div className="flex flex-col gap-2">
            <h3 className="font-semibold">Product</h3>
            <Link href="#">Features</Link>
            <Link href="#">Pricing</Link>
            <Link href="#">Download</Link>
          </div>
          <div className="flex flex-col gap-2">
            <h3 className="font-semibold">Company</h3>
            <Link href="#">About</Link>
            <Link href="#">Blog</Link>
            <Link href="#">Contact</Link>
          </div>
          <div className="flex flex-col gap-2">
            <h3 className="font-semibold">Support</h3>
            <Link href="#">FAQ</Link>
            <Link href="#">Help Center</Link>
            <Link href="#">Terms</Link>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-200 mt-6">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row justify-between text-sm text-gray-500">
          <p>© 2025 CattleVision. All rights reserved.</p>
          <div className="flex gap-4 mt-2 md:mt-0">
            <Link href="#" className="hover:text-indigo-600 transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-indigo-600 transition-colors">Terms</Link>
            <Link href="#" className="hover:text-indigo-600 transition-colors">Support</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
