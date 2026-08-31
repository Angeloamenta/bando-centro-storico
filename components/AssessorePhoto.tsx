"use client";

import { useState, CSSProperties } from "react";
import Image from "next/image";

type Props = {
  /** Lato del riquadro in px */
  size?: number;
  /** "circle" (default) o "square" (radius 2px, stile card del sito) */
  shape?: "circle" | "square";
};

/**
 * Foto dell'assessore: usa /assessore.jpg da public/.
 * Se il file manca, mostra un placeholder identico
 * allo slot della pagina originale.
 */
export default function AssessorePhoto({
  size = 132,
  shape = "circle",
}: Props) {
  const [error, setError] = useState(false);
  const radius: CSSProperties["borderRadius"] =
    shape === "circle" ? "50%" : 2;

  if (error) {
    return (
      <div
        style={{
          width: size,
          height: size,
          borderRadius: radius,
          background: "rgba(255,255,255,0.08)",
          border: "1px dashed rgba(255,255,255,0.35)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 12,
          color: "#c2d1e4",
          textAlign: "center",
          padding: 10,
        }}
      >
        Foto assessore
      </div>
    );
  }

  return (
    <Image
      src="/assessore.jpg"
      alt="Giovanni Gurrieri, Assessore al Centro Storico"
      width={size}
      height={size}
      style={{
        width: size,
        height: size,
        borderRadius: radius,
        objectFit: "cover",
        objectPosition: "center top",
      }}
      onError={() => setError(true)}
    />
  );
}
