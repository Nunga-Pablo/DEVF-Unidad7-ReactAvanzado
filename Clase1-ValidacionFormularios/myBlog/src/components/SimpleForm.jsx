import React, { useState } from "react";
import { useForm } from "react-hook-form"
import './SimpleForm.css'

export default function SimpleForm()
{
    const { register, handleSubmit, formState: {errors} } = useForm();
    const {email, setEmail} = useState();

    const onSubmit = data => 
    {
        console.log(data);
        console.log(`${data.nombre} es el vaquero más alto, valiente y guapo, y estudió en ${data.escuela}`);
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <input type="text" placeholder="Nombre" {...register("nombre", { required:true, minLength: 5 })}/>
            <input type="text" placeholder="Correo" {...register("correo")}/>
            <input type="text" placeholder="Edad" {...register("edad")}/>
            <input className={errors.direccion ? 'input-error' : ''} type="text" placeholder="Dirección" {...register("direccion", { required: true , minLength: 10})}/>
            {errors.direccion && (<span className="error-message"> { errors.direccion.type === 'required' ? 'Campo obligatorio' : 'Debe tener al menos 10 caracteres'} </span>)}
            <input type="text" placeholder="Telefono" {...register("phone")}/>
            <input type="text" placeholder="Color" {...register("color")}/>
            <input type="text" placeholder="Escuela" {...register("escuela")}/>

            <input value={email} onChange={(e) => setEmail(e.target.value)}/>

            <button type="submit">Enviar</button>
            {errors.nombre?.type === 'required' && <p>El nombre es requerido, no sea tonoto</p>}
            {errors.nombre?.type === 'minLength' && <p>Tu nombre debe tener al menos 5 letras, ni modo Juan</p>}
        </form>
    );
}