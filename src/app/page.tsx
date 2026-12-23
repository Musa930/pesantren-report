import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-green-50 p-8">
      <h1 className="text-4xl font-bold text-gray-800 mb-4 text-center">
        Sistem Pelaporan Pesantren
      </h1>
      <p className="text-gray-600 text-center mb-8 max-w-md">
        Integrator informasi sekolah — akses realtime untuk guru, asrama,
        tahfizh, pimpinan, dan wali santri.
      </p>
      <Link
        href="/login"
        className="bg-blue-600 text-green-500 px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
      >
        Masuk ke Sistem
      </Link>
    </div>
  );
}