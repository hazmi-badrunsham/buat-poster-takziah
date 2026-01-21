// app/page.jsx
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-16 text-center">
      <h1 className="text-3xl font-bold mb-6">Welcome to Buat Poster Takziah</h1>
      <p className="text-gray-700 mb-8">
        Create beautiful takziah posters with ease — all processing happens on your device.
      </p>
      <Link
        href="/privacy-policy"
        className="inline-block bg-black text-white px-6 py-3 rounded-md font-medium hover:bg-gray-800 transition"
      >
        Privacy Policy
      </Link>
    </div>
  );
}