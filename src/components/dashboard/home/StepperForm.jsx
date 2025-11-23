import React, { useState, useContext } from 'react'
/* STEPPER */
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';
import StepConnector, { stepConnectorClasses } from '@mui/material/StepConnector';
import PropTypes from 'prop-types';
/* COMPONENTS */
import FormPetStepOwner from '../pets/FormPetStepOwner';
import FormPetStepPet from '../pets/FormPetStepPet';
/* FORM */
import { useForm } from 'react-hook-form';
import TextField from '@mui/material/TextField';
/* VALIDATE YUP */
import { yupResolver } from '@hookform/resolvers/yup';
import StepperFormValidate from './StepperFormValidate';

import ApiSomm from '../../../services/ApiSomm';
import AuthHelpers from '../../../helpers/AuthHelpers';
import SweetAlertBasic from '../sweetAlert/SweetAlertBasic';
import AuthContext from '../../../context/AuthContext';

const StepperForm = ( {children, steps, icons} ) => {

    const {setUserAuth} = useContext(AuthContext);

    /* VALIDATION */
    const schema = StepperFormValidate();

    /* FORM */
    const { register, handleSubmit, trigger, formState: {errors}  } = useForm({
        resolver: yupResolver(schema),
    });

    const handleSubmitPet = async ( data, event ) => {
        event.preventDefault();

        const valid = await trigger(['nombre'])
        console.log(valid);
        console.log('njnkjnkbjjkbkjb');

        if ( activeStep === steps.length ) {
            console.log('SUBMITTTTT', data);
        }
        try {

            const response = await ApiSomm.ApiLogin(data);

            if ( Array.isArray(response.resultado) ) {
            // Usamos el Helper para guardar en SesionStorage al Usuario
            AuthHelpers.UserAuthSave(response.resultado);
            // Si el login es correcto de da acceso al Dashboard y Asignamos la Autenticación
            setUserAuth(true);

            const dataAlert = {
                'titulo' : 'SOMM',
                'icon' : 'success',
                'text' : 'Bienvenido a Segunda Opinión Médica de tu Mascota',
            }
            SweetAlertBasic(dataAlert);

            } else {

            setUserAuth(false);
            const dataAlert = {
                'titulo' : 'SOMM',
                'icon' : 'error',
                'text' : 'Correo o Contraseña incorrecto',
            }
            SweetAlertBasic(dataAlert);

            }

        } catch (error) {

            console.log(error);

        }
    }

    function getStepContent(step) {
        switch (step) {
          case 0:
            return <BasicForm /> ;
          case 1:
            return <FormPetStepOwner register={register} errors={errors} />;
          case 2:
            return <FormPetStepPet />;
          case 3:
            return '<PaymentForm />';
          default:
            return "unknown step";
        }
    }

    const BasicForm = () => {

        return (
          <>
             <TextField
              margin="normal"
              fullWidth
              id="nombre"
              label="Ingresa tu nombre"
              name="nombre"
              autoComplete="nombre"
              autoFocus
              {...register("nombre")}
              error={!!errors?.nombre}
              helperText={errors?.nombre ? errors.nombre.message : ''}
            />
             <TextField
              margin="normal"
              fullWidth
              id="apellido_paterno"
              label="Ingresa tu apellido_paterno"
              name="apellido_paterno"
              autoComplete="apellido_paterno"
              autoFocus
              {...register("apellido_paterno")}
              error={!!errors?.apellido_paterno}
              helperText={errors?.apellido_paterno ? errors.apellido_paterno.message : ''}
            />
          </>
        );
    };



    /* STEPPER */
    const [activeStep, setActiveStep] = useState(0);
    const [skipped, setSkipped] = React.useState(new Set());

    // Verifica si es un paso opcional
    const isStepOptional = (step) => {
        // Colocamos el paso que será opcional
        return step === null;
    };

    // Verifica si es un paso que se puede brincar
    const isStepSkipped = (step) => {
        return skipped.has(step);
    };

    // Maneja el botón siguiente
    const handleNext = async () => {
        let newSkipped = skipped;

        if (isStepSkipped(activeStep)) {
          newSkipped = new Set(newSkipped.values());
          newSkipped.delete(activeStep);
        }
        const valid = await trigger(['nombre'])
        console.log(valid);
        console.log('njnkjnkbjjkbkjb');
if (valid){

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
}
        setSkipped(newSkipped);
    };

    // Maneja el botón de volver
    const handleBack = () => {
        setActiveStep((prevActiveStep) => prevActiveStep - 1);
    };

    // Manejador de saltos
    const handleSkip = () => {

        if (!isStepOptional(activeStep)) {
          throw new Error("No puedes saltar un paso que no es opcional.");
        }

        setActiveStep((prevActiveStep) => prevActiveStep + 1);
        setSkipped((prevSkipped) => {
          const newSkipped = new Set(prevSkipped.values());
          newSkipped.add(activeStep);
          return newSkipped;
        });
    };

    // Manejador para resetar el Stepper
    const handleReset = () => {
        setActiveStep(0);
    };

    // Estilos de la linea que conecta los Labels
    const ColorlibConnector = styled(StepConnector)(({ theme }) => ({
        [`&.${stepConnectorClasses.alternativeLabel}`]: {
            top: 22,
        },
        [`&.${stepConnectorClasses.active}`]: {
            [`& .${stepConnectorClasses.line}`]: {
                backgroundImage:
                'linear-gradient( 95deg,rgb(242,113,33) 0%,rgb(233,64,87) 50%,rgb(138,35,135) 100%)',
            },
        },
        [`&.${stepConnectorClasses.completed}`]: {
            [`& .${stepConnectorClasses.line}`]: {
                backgroundImage:
                'linear-gradient( 95deg,rgb(242,113,33) 0%,rgb(233,64,87) 50%,rgb(138,35,135) 100%)',
            },
        },
        [`& .${stepConnectorClasses.line}`]: {
            height: 3,
            border: 0,
            backgroundColor:
                theme.palette.mode === 'dark' ? theme.palette.grey[800] : '#eaeaf0',
            borderRadius: 1,
        },
    }));

    // Estilos a los Iconos del Stepper con la props que pasa el metodo ColorlibStepIcon
    const ColorlibStepIconRoot = styled('div')(({ theme, ownerState }) => ({
        backgroundColor: theme.palette.mode === 'dark' ? theme.palette.grey[700] : '#ccc',
        zIndex: 1,
        color: '#fff',
        width: 50,
        height: 50,
        display: 'flex',
        borderRadius: '50%',
        justifyContent: 'center',
        alignItems: 'center',
        ...(ownerState.active && {
        backgroundImage:
            'linear-gradient( 136deg, rgb(242,113,33) 0%, rgb(233,64,87) 50%, rgb(138,35,135) 100%)',
        boxShadow: '0 4px 10px 0 rgba(0,0,0,.25)',
        }),
        ...(ownerState.completed && {
        backgroundImage:
            'linear-gradient( 136deg, rgb(242,113,33) 0%, rgb(233,64,87) 50%, rgb(138,35,135) 100%)',
        }),
    }));

    // Se definen las propiedades del los Label y sus Iconos
    ColorlibStepIcon.propTypes = {
        /**
         * Whether this step is active.
         * @default false
         */
        active: PropTypes.bool,
        className: PropTypes.string,
        /**
         * Mark the step as completed. Is passed to child components.
         * @default false
         */
        completed: PropTypes.bool,
        /**
         * The label displayed in the step icon.
         */
        icon: PropTypes.node,
    };

    // Pasa las propiedades al elemento para renderizarlo
    function ColorlibStepIcon(props) {
        const { active, completed, className} = props;
        return (
          <ColorlibStepIconRoot ownerState={{ completed, active }} className={className}>
            {icons[String(props.icon)]}
          </ColorlibStepIconRoot>
        );
    }


    return (
        <Box sx={{ width: '100%' }}>

            <Stepper activeStep={activeStep} connector={<ColorlibConnector />} alternativeLabel >

                {steps.map((label, index) => {

                    const stepProps = {};
                    if ( isStepSkipped(index) ) {
                        stepProps.completed = false;
                    }

                    return (
                        <Step key={label}>
                            <StepLabel StepIconComponent={ColorlibStepIcon}>{label}</StepLabel>
                        </Step>
                    );

                })}

            </Stepper>

            { activeStep === steps.length ? (
                <>
                    <Typography className='text-center' sx={{ mt: 2, mb: 1 }}>
                        Termino Exitosamente!!
                    </Typography>

                    <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
                        <Box sx={{ flex: '1 1 auto' }} />
                        <Button onClick={handleReset}>Reset</Button>
                    </Box>
                </>
            ) : (
                <>
                    <form onSubmit={handleSubmit(handleSubmitPet)}>

                        {/* Método encargado de cargar vistas */}
                        { getStepContent(activeStep) }

                        <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>

                            <Button
                                color="inherit"
                                disabled={activeStep === 0}
                                onClick={handleBack}
                                sx={{ mr: 1 }}
                            >
                                Volver
                            </Button>

                        <Box sx={{ flex: '1 1 auto' }} /> {/* Abre y Cierra */}

                            {isStepOptional(activeStep) && (
                                <Button color="inherit" onClick={handleSkip} sx={{ mr: 1 }}>
                                    Saltar
                                </Button>
                            )}

                            <Button type='submit' onClick={handleNext}>
                                {activeStep === steps.length - 1 ? 'Finalizar' : 'Siguiente'}
                            </Button>

                        </Box>
                    </form>

                </>
            )}
        </Box>
    )
}

export default StepperForm
