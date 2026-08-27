'use client';

import Image from 'next/image';
import Link from 'next/link';
import { 
  Thermometer, 
  Heart, 
  Activity, 
  Sparkles, 
  ShieldAlert, 
  CheckCircle2, 
  AlertCircle, 
  Info, 
  UserCheck, 
  Moon, 
  Coffee, 
  Droplets, 
  Dumbbell, 
  ArrowRight,
  Stethoscope,
  Maximize2,
  X
} from 'lucide-react';
import { useState } from 'react';

export default function SuhuDetakJantungPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-8 sm:space-y-12">
      
      {/* HERO HEADER */}
      <section className="text-center space-y-3 sm:space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-100 border border-sky-200 text-sky-800 text-xs font-bold shadow-xs">
          <Activity className="w-4 h-4 text-sky-600 shrink-0" />
          <span>Edukasi Kesehatan</span>
        </div>
        
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 leading-tight tracking-tight">
          Suhu Tubuh dan <span className="text-gradient">Detak Jantung</span>
        </h1>
        
        <p className="text-slate-600 text-xs sm:text-base leading-relaxed">
          Informasi mengenai parameter suhu tubuh dan detak jantung normal, faktor yang memengaruhi, serta pentingnya pemantauan bagi remaja.
        </p>
      </section>

      {/* GAMBAR ILUSTRASI DAN SUMBER */}
      <section className="glass-card p-4 sm:p-8 rounded-3xl bg-white border-sky-100 shadow-xl shadow-sky-500/5 space-y-6 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          
          {/* GAMBAR ILUSTRASI */}
          <div 
            className="lg:col-span-7 relative group cursor-pointer" 
            onClick={() => setSelectedImage('/suhu_detak_jantung.webp')}
          >
            <div className="relative aspect-[3/2] w-full rounded-2xl sm:rounded-3xl overflow-hidden bg-slate-900 border border-slate-200 shadow-lg group-hover:shadow-2xl transition-all">
              <Image
                src="/suhu_detak_jantung.webp"
                alt="Ilustrasi Suhu dan Detak Jantung"
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover group-hover:scale-103 transition-transform duration-500"
                priority
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/5 transition-colors"></div>
              <div className="absolute bottom-3 right-3 bg-slate-900/80 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-xl flex items-center gap-1.5 border border-white/20">
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Lihat Gambar Penuh</span>
              </div>
            </div>
          </div>

          {/* SUMBER */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-5 rounded-2xl bg-sky-50/70 border border-sky-200/80 space-y-3">
              <div className="flex items-center gap-2 text-sky-900 font-extrabold text-xs uppercase tracking-wider">
                <Stethoscope className="w-4 h-4 text-sky-600 shrink-0" />
                <span>Sumber Informasi</span>
              </div>

              <div className="space-y-2.5 pt-1 text-xs">
                <div className="flex items-start gap-2.5 p-3 rounded-xl bg-white border border-sky-100 shadow-2xs">
                  <span className="w-6 h-6 rounded-lg bg-sky-500 text-white font-black text-xs flex items-center justify-center shrink-0">
                    1
                  </span>
                  <div className="text-slate-800">
                    <span className="font-extrabold block">Ilustrasi oleh Chat GPT</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 p-3 rounded-xl bg-white border border-sky-100 shadow-2xs">
                  <span className="w-6 h-6 rounded-lg bg-sky-500 text-white font-black text-xs flex items-center justify-center shrink-0">
                    2
                  </span>
                  <div className="text-slate-800">
                    <span className="font-extrabold block">Data berdasarkan Wawancara dengan dr. Wahyu Budi Susilandari</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-start gap-3">
              <UserCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <p className="text-xs text-emerald-900 leading-relaxed font-medium">
                Data ini menjadi rujukan edukasi dan pemantauan kesehatan siswa pada aplikasi EduWellness IoT Health Education.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* MATERI EDUKASI KESEHATAN */}
      <section className="space-y-6">
        
        {/* PARAGRAF 1: SUHU TUBUH */}
        <div className="glass-card p-6 sm:p-8 rounded-3xl bg-white border-sky-100 shadow-md space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold shrink-0">
              <Thermometer className="w-5 h-5 text-amber-600" />
            </div>
            <h2 className="text-lg sm:text-xl font-black text-slate-900">
              Suhu Tubuh Normal, Demam, dan Hipotermia
            </h2>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              Hasil wawancara menunjukkan bahwa suhu tubuh normal umumnya berkisar <strong>36,5–37,5°C</strong>, sedangkan suhu <strong>&ge;38°C</strong> termasuk demam dan suhu <strong>&lt;35°C</strong> termasuk hipotermia. Suhu tubuh dapat meningkat tidak hanya karena infeksi, tetapi juga karena aktivitas fisik, lingkungan panas, dehidrasi, stres, kafein, dan kondisi kesehatan tertentu.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            <div className="p-3.5 rounded-2xl bg-sky-50 border border-sky-200 text-center">
              <span className="text-[11px] font-bold text-sky-800 block">Hipotermia</span>
              <span className="text-xl sm:text-2xl font-black text-sky-600">&lt; 35°C</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-center">
              <span className="text-[11px] font-bold text-emerald-800 block">Suhu Normal</span>
              <span className="text-xl sm:text-2xl font-black text-emerald-600">36,5–37,5°C</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-center">
              <span className="text-[11px] font-bold text-rose-800 block">Demam</span>
              <span className="text-xl sm:text-2xl font-black text-rose-600">&ge; 38°C</span>
            </div>
          </div>
        </div>

        {/* PARAGRAF 2: DETAK JANTUNG */}
        <div className="glass-card p-6 sm:p-8 rounded-3xl bg-white border-sky-100 shadow-md space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-rose-100 text-rose-700 flex items-center justify-center font-bold shrink-0">
              <Heart className="w-5 h-5 text-rose-600" />
            </div>
            <h2 className="text-lg sm:text-xl font-black text-slate-900">
              Detak Jantung Normal dan Gejala yang Perlu Diwaspadai
            </h2>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              Detak jantung normal saat istirahat pada remaja dan orang dewasa umumnya <strong>60–100 bpm</strong>, dengan perbedaan berdasarkan usia dan jenis kelamin. Saat aktivitas fisik, detak jantung meningkat secara normal, tetapi perlu diwaspadai jika terlalu cepat, terlalu lambat, tidak teratur, atau disertai nyeri dada, sesak napas, pusing, atau pingsan.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
            <div className="p-4 rounded-2xl bg-emerald-50/80 border border-emerald-200 space-y-1">
              <div className="flex items-center gap-2 text-emerald-800 font-bold text-xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Saat Istirahat (Kondisi Tenang)</span>
              </div>
              <p className="text-xs text-slate-600">
                Detak jantung normal: <strong>60–100 bpm</strong>
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-rose-50/80 border border-rose-200 space-y-1">
              <div className="flex items-center gap-2 text-rose-800 font-bold text-xs">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                <span>Tanda Perlu Diwaspadai</span>
              </div>
              <p className="text-xs text-slate-600">
                Terlalu cepat, terlalu lambat, tidak teratur, atau disertai nyeri dada, sesak napas, pusing, atau pingsan.
              </p>
            </div>
          </div>
        </div>

        {/* PARAGRAF 3: GAYA HIDUP & TIPS KESEHATAN */}
        <div className="glass-card p-6 sm:p-8 rounded-3xl bg-white border-sky-100 shadow-md space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold shrink-0">
              <Sparkles className="w-5 h-5 text-indigo-600" />
            </div>
            <h2 className="text-lg sm:text-xl font-black text-slate-900">
              Faktor Gaya Hidup dan Cara Menjaga Kesehatan
            </h2>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              Kurang tidur, stres, kecemasan, dan konsumsi minuman berkafein atau energi dapat meningkatkan detak jantung dan memengaruhi kondisi tubuh. Olahraga teratur, makanan bergizi, cukup air, mengurangi makanan manis dan kafein, serta tidur sekitar 8 jam dapat membantu menjaga kesehatan.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800 flex items-center gap-2">
              <Dumbbell className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Olahraga Teratur</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800 flex items-center gap-2">
              <Droplets className="w-4 h-4 text-sky-600 shrink-0" />
              <span>Cukup Minum Air</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800 flex items-center gap-2">
              <Coffee className="w-4 h-4 text-amber-600 shrink-0" />
              <span>Kurangi Manis & Kafein</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800 flex items-center gap-2">
              <Moon className="w-4 h-4 text-indigo-600 shrink-0" />
              <span>Tidur Sekitar 8 Jam</span>
            </div>
          </div>
        </div>

        {/* PARAGRAF 4: KESIMPULAN */}
        <div className="glass-card p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-sky-50 to-emerald-50 border-sky-200 shadow-md space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-sky-500 text-white flex items-center justify-center font-bold shrink-0 shadow-sm">
              <Info className="w-5 h-5" />
            </div>
            <h2 className="text-lg sm:text-xl font-black text-slate-900">
              Kesimpulan
            </h2>
          </div>

          <div className="p-4 rounded-2xl bg-white/90 border border-sky-100">
            <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-semibold">
              Secara keseluruhan, pemantauan suhu tubuh dan detak jantung penting bagi remaja untuk mengenali perubahan kondisi tubuh lebih awal dan meningkatkan kesadaran dalam menjaga kesehatan.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <Link
              href="/dashboard"
              className="px-5 py-2.5 rounded-full bg-sky-500 hover:bg-sky-600 text-white font-extrabold text-xs flex items-center gap-2 shadow-md shadow-sky-500/25 transition-all"
            >
              <Activity className="w-4 h-4" />
              <span>Pantau Status Sensor Live</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/edukasi"
              className="px-5 py-2.5 rounded-full bg-white hover:bg-sky-50 text-slate-700 border border-sky-200 font-extrabold text-xs flex items-center gap-2 transition-all shadow-xs"
            >
              <span>Edukasi Kesehatan Lainnya</span>
            </Link>
          </div>
        </div>

      </section>

      {/* FULLSCREEN MODAL UNTUK GAMBAR */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-5xl w-full max-h-[90vh] flex flex-col items-center">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 text-white hover:text-sky-300 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-all"
              aria-label="Tutup"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="relative w-full aspect-[3/2] rounded-2xl overflow-hidden shadow-2xl border border-white/20">
              <Image
                src={selectedImage}
                alt="Ilustrasi Suhu Tubuh dan Detak Jantung"
                fill
                className="object-contain"
                priority
              />
            </div>
            <div className="text-center text-white text-xs sm:text-sm font-medium mt-3 bg-slate-900/80 px-4 py-2 rounded-full border border-white/10">
              Ilustrasi oleh Chat GPT &bull; Data berdasarkan Wawancara dengan dr. Wahyu Budi Susilandari
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
