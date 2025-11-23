import * as yup from 'yup';

const StepperFormValidate = () => {
    const schema = yup
    .object()
    .shape({
        nombre: yup.string().required('Campo obligatorio').min(3, 'Debe tener al menos 3 caracteres'),
        nombre_mascota: yup.string().required('Campo obligatorio').min(3, 'Debe tener al menos 3 caracteres')
    })
    .required();

    return schema;
}

export default StepperFormValidate
