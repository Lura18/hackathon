"use client";

import { useState, type FormEvent } from "react";

type Datos = { username: string; fullname: string; age: string };
type Errores = Partial<Record<keyof Datos, string>>;

function validarDatos(datos: Datos): Errores {
    const errores: Errores = {};

    const username = datos.username.trim();
    if (!username){
        errores.username = "El nombre de usuario es obligatorio.";
    } else if (username.length < 3) {
        errores.username = "El nombre de usuario debe tener al menos 3 caracteres."; 
    } else if (!/^[a-zA-Z0-9_]+$/.test(username)) {
        errores.username = "El nombre de usuario solo puede contener letras, números y guiones bajos.";
    }

    const fullname = datos.fullname.trim();
    if (!fullname) {
        errores.fullname = "El nombre completo es obligatorio.";
    } else if (!/^[a-zA-Z\s]+$/.test(fullname)) {
        errores.fullname = "El nombre completo solo puede contener letras y espacios.";
    }

    const edad = Number(datos.age);
    if (!datos.age.trim()) {
        errores.age = "La edad es obligatoria.";
    } else if (!Number.isInteger(edad)) {
        errores.age = "La edad debe ser un número entero.";
    } else if (edad < 0 || edad > 120) {    
        errores.age = "La edad debe estar entre 0 y 120.";

    }

    return errores;
}

export default function Forms() {

    const [datos, setDatos] = useState<Datos>({ username: "", fullname: "", age: "" });
    const [errores, setErrores] = useState<Errores>({});
    const [enviado, setEnviado] = useState<Datos | null>(null);

    function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
        const { name, value } = e.target;
        setDatos({ ...datos, [name]: value });
    }

    function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const nuevosErrores = validarDatos(datos);
        setErrores(nuevosErrores);
        if (Object.keys(nuevosErrores).length === 0) {
            setEnviado(datos);
        }
    }
    return (
        <div className="grid w-full max-w-md gap-4 p-4 rounded-md border border-gray-300 font-serif md:grid-cols-2">
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="flex flex-col gap-1">
                    <label htmlFor="username" className="text-lg font-medium">Username:</label>
                    <input
                    id="username"
                    name="username"
                    value={datos.username}
                    onChange={handleChange}
                    aria-invalid={!!errores.username}
                    aria-describedby={"username-error"}
                    className="border rounded-md px-2 py-1"
                    />
                    <p id="username-error" className="text-red-500">{errores.username}</p>
                </div>

                <div className="flex flex-col gap-1">
                    <label htmlFor="fullname" className="text-lg font-medium">Full Name:</label>
                    <input
                    id="fullname"
                    name="fullname"
                    value={datos.fullname}
                    onChange={handleChange}
                    aria-invalid={!!errores.fullname}
                    aria-describedby={"fullname-error"}
                    className="border rounded-md px-2 py-1"
                    />
                    <p id="fullname-error" className="text-red-500">{errores.fullname}</p>
                </div>

                <div className="flex flex-col gap-1">
                    <label htmlFor="age" className="text-lg font-medium">Age:</label>
                    <input
                    id="age"
                    name="age"
                    value={datos.age}
                    onChange={handleChange}
                    aria-invalid={!!errores.age}
                    aria-describedby={"age-error"}
                    className="border rounded-md px-2 py-1"
                    />
                    <p id="age-error" className="text-red-500">{errores.age}</p>
                </div>

                <button type="submit" className="w-fit rounded border border-gray-500 bg-gray-100 px-2 text-lg hover:bg-gray-200">
                    Submit
                </button>
            </form>

            {enviado && (
                <ul className="list-disc p-4" aria-live="polite">
                    <li><strong>Username:</strong> {enviado.username}</li>
                    <li><strong>Full Name:</strong> {enviado.fullname}</li>
                    <li><strong>Age:</strong> {enviado.age}</li>
                </ul>
            )}
            </div>
    );
}
