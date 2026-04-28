"use client";

import { useState } from "react";

export default function StatsSection() {
  // data asset (bisa dianggap dari berbagai sumber/kategori)
  const [assets, setAssets] = useState([
    { total: 0, borrowed: 0 },
    { total: 0, borrowed: 0 },
  ]);

  // hitung total gabungan
  const totalAsset = assets.reduce((acc, item) => acc + item.total, 0);
  const totalBorrowed = assets.reduce((acc, item) => acc + item.borrowed, 0);

  const available = totalAsset - totalBorrowed;
  const percentage =
    totalAsset === 0 ? 0 : Math.round((available / totalAsset) * 100);

  return (
    <div className="grid grid-cols-2 gap-4 mt-6">
      {/* Circle */}
      <div className="bg-slate-800 p-4 rounded-xl shadow-md flex flex-col items-center">
        <div className="relative w-20 h-20">
          <div
            className="w-full h-full rounded-full"
            style={{
              background: `conic-gradient(#facc15 ${percentage}%, #1e293b 0%)`,
            }}
          />
          <div className="absolute inset-2 bg-[#0f172a] rounded-full flex items-center justify-center text-sm">
            {percentage}%
          </div>
        </div>
        <p className="mt-2 text-sm text-gray-300">Available</p>
      </div>

      {/* Total Asset */}
      <div className="bg-slate-800 p-4 rounded-xl shadow-md">
        <p className="text-sm text-gray-400">Total asset</p>
        <h2 className="text-2xl font-bold mt-1">{totalAsset}</h2>
      </div>

      {/* Asset Dipinjam */}
      <div className="bg-slate-800 p-4 rounded-xl shadow-md col-span-2">
        <p className="text-sm text-gray-400">Asset dipinjam</p>
        <h2 className="text-2xl font-bold mt-1">{totalBorrowed}</h2>
      </div>

      {/* TEST BUTTON */}
      <div className="col-span-2 flex gap-2 mt-2">
        <button
          onClick={() =>
            setAssets([{ ...assets[0], total: assets[0].total + 1 }, assets[1]])
          }
          className="bg-yellow-400 text-black px-3 py-1 rounded text-sm"
        >
          + Asset
        </button>

        <button
          onClick={() =>
            setAssets([
              { ...assets[0], borrowed: assets[0].borrowed + 1 },
              assets[1],
            ])
          }
          className="bg-blue-400 text-black px-3 py-1 rounded text-sm"
        >
          + Pinjam
        </button>
      </div>
    </div>
  );
}
