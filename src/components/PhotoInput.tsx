"use client";

import { useState } from "react";
import { readPhoto } from "@/data/store";
import { Photo } from "./ui";

// Ouvre l'appareil photo sur mobile (capture), réduit l'image avant de la stocker.
export function PhotoInput({ value, onChange }: { value?: string; onChange: (photo?: string) => void }) {
  const [error, setError] = useState(false);
  return (
    <div>
      <label className="btn-secondary-light w-full cursor-pointer">
        📷 {value ? "Changer la photo" : "Prendre une photo"}
        <input
          type="file"
          accept="image/*"
          capture="environment"
          className="sr-only"
          onChange={async (e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            try {
              onChange(await readPhoto(file));
              setError(false);
            } catch {
              setError(true);
            }
          }}
        />
      </label>
      {error && <p className="mt-2 text-[15px] text-red-700">Photo illisible, réessayez.</p>}
      <Photo src={value} alt="Photo jointe" />
    </div>
  );
}
