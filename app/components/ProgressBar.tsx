//barra progreso
"use client";

import { useState } from "react";

export default function ProgressBar() {
  const [porcentaje, setPorcentaje] = useState(10);
  const [valor, setValor] = useState("");
  const [error, setError] = useState("");

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const texto = e.target.value;
    setValor(texto);

    if (texto === "") {
        setError("");
        return;
    }

    const numero = Number(texto);
    if (!Number.isInteger(numero)){
        setError("Por favor, ingrese un número entero.");
    } else if (numero < 0 || numero > 100) {
        setError("Por favor, ingrese un número entre 0 y 100.");
    } else {
        setError("");
        setPorcentaje(numero);
    }
}

return (
    <section className="flex w-full max-w-md flex-col items-center gap-4">
        <h1 className="text-5xl">Progress Bar</h1>

        <div role="progressbar"
        aria-valuenow={porcentaje}
        aria-valuemin={0}
        aria-valuemax={100}
        className="h-8 w-full rounded-full bg-gray-300">
        <div 
            className="flex h-8 min-w-10 items-center justify-center rounded-full bg-red-400 text-white transition-all duration-500"
            style={{ width: `${porcentaje}%` }}
            >
            {porcentaje}%
        </div>
        </div>

        <div className="flex items-center gap-3">
        <label htmlFor="inputPorcentaje" className="text-lg font-medium">Input Percentage:</label>
        <input
            id="inputPorcentaje"
            type="text"
            value={valor}
            min={0}
            max={100}
            onChange={handleChange}
            aria-invalid={error !== ""}
            aria-describedby={"error-porcentaje"}
            className="h-10 w-24 rounded-full border-2 border-black px-3 text-center"
        />
        {error && <span id="error-porcentaje" className="text-red-500">{error}</span>}
        </div>
    </section>
    );
}