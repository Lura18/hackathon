"use client";

import { useState } from "react";

const CARACTERES = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:,.<>?";
const LONGITUD = 12;

function generarContrasena(): string {
    const aleatorios = new Uint32Array(LONGITUD);
    crypto.getRandomValues(aleatorios);
    let password = "";
    for (const num of aleatorios) {
        password += CARACTERES[num % CARACTERES.length];
    }
    return password;
}

export default function PasswordGenerator() {
    const [password, setPassword] = useState<string>("");
    const [copied, setCopied] = useState<boolean>(false);

    function generar() {
        setPassword(generarContrasena());
        setCopied(false);
    }

    async function copiar() {
        if (!password) return;
        await navigator.clipboard.writeText(password);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    }

    return (
        <section className="flex w-full max-w-md flex-col items-center gap-4 text-center">
            <h1 className="text-3xl font-bold">PASSWORD GENERATOR</h1>
            <p className="text-gray-600">Create strong and secure passwords to keep your account safe online.</p>

            <div className="flex w-full gap-2">
                <div className="flex flex-1 items-center rounded-full border border-gray-400 px-4 py-2">
                    <span className="flex-1 text-left font-mono" aria-live="polite">{password || "Presiona ↻ para generar"}</span>
                <button 
                type="button" 
                onClick={generar} 
                aria-label="Generar contraseña" 
                className="text-2xl hover:text-teal-600"
                > ↻
                </button>
                </div>
                <button
                    type="button"
                    onClick={copiar}
                    disabled={!password}
                    className={`rounded-xl bg-teal-400 px-5 font-semibold text-gray-900 hover:bg-teal-500 disabled:opacity-50`}
                > {copied ? "Copied!" : "Copy"}
                </button>
            </div>
        </section>
    );
}
                