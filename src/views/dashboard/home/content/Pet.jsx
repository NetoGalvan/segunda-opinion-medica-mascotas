import React from 'react'
import StepperForm from '../../../../components/dashboard/home/StepperForm';
import Vaccines from '@mui/icons-material/Vaccines';
import Person from '@mui/icons-material/Person';
import Pets from '@mui/icons-material/Pets';
import History from '@mui/icons-material/History';
import Feed from '@mui/icons-material/Feed';
import UploadFile from '@mui/icons-material/UploadFile';

const steps = [
  'Datos del dueño',
  'Datos de la mascota',
  'Vacunas de la mascota',
  'Historial de la mascota',
  'Diagnóstico previo',
  'Cargar documentos',
];
const icons = {
  1: <Person />,
  2: <Pets />,
  3: <Vaccines />,
  4: <History />,
  5: <Feed />,
  6: <UploadFile />,
};

const Pet = () => {

  return (
    <StepperForm steps={steps} icons={icons} />
  )

}

export default Pet
