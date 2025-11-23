import * as yup from 'yup';

 const LoginValidate = () => {

    const schema = yup
    .object()
    .shape({
        correo: yup.string().email('Ingresa un correo válido').required('Campo obligatorio'),
        ps: yup.string().required('Campo obligatorio').min(3, 'Debe tener al menos 3 caracteres')
    })
    .required();

    return schema;
 }

 export default LoginValidate
