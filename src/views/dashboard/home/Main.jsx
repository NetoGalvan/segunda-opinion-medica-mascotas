import React from 'react'
import CssBaseline from '@mui/material/CssBaseline';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Box from '@mui/material/Box';

const Main = ({children}) => {
    const mdTheme = createTheme();
    return (
        <ThemeProvider theme={mdTheme}>
            <Box sx={{ display: 'flex' }}>
            <CssBaseline />
                {children}
            </Box>
        </ThemeProvider>
    )
}

export default Main
