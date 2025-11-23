import React from 'react'

import TextField from '@mui/material/TextField';

const FormPetStepOwner = ( {register, errors} ) => {

    return (
        <>
            <TextField
                margin="normal"
                fullWidth
                id="nombre_mascota"
                label="Ingresa tu nombre_mascota"
                name="nombre_mascota"
                autoComplete="nombre_mascota"
                autoFocus
                {...register("nombre_mascota")}
                error={!!errors?.nombre_mascota}
                helperText={errors?.nombre_mascota ? errors.nombre_mascota.message : ''}
            />
        </>
    )
}

export default FormPetStepOwner
