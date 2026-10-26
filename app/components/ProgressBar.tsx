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
    <section className="flex flex-col items-center justify-center gap-4 p-4">
        <h1 className="text-2xl font-bold">Progress Bar</h1>

        <div role="progressbar"
        aria-valuenow={porcentaje}
        aria-valuemin={0}
        aria-valuemax={100}
        className="w-full max-w-md h-6 bg-gray-300 rounded-full overflow-hidden">
        <div 
            className="flex h-8 min-w-10 items-center justify-center rounded-full bg-red-400 text-white transition-all duration-500"
            style={{ width: `${porcentaje}%` }}
            >
            {porcentaje}%
        </div>
        </div>

        <div className="flex flex-col items-center gap-2">
        <label htmlFor="inputPorcentaje" className="text-lg font-medium">Input Percentage: </label>
        <input
            id="inputPorcentaje"
            type="text"
            value={valor}
            min={0}
            max={100}
            onChange={handleChange}
            aria-invalid={error !== ""}
            aria-describedby={"error-porcentaje"}
            className="w-32 px-2 py-1 border rounded-md text-center"
        />
        {error && <span id="error-porcentaje" className="text-red-500">{error}</span>}
        </div>
    </section>
    );
}