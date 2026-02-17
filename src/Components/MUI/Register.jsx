import React from 'react'
import Typography from '@mui/material/Typography';
import { Paper, TextField } from '@mui/material';

export default function Register() {
  return (
    <div>
        <Paper elevation={20} style={{width: '550px',padding: '20px',margin: '20px auto'}}>
        <Typography variant='subtitle1'>REGISTER PAGE </Typography>
          <TextField label="name" variant="outlined" type='text' fullWidth/>
          <TextField label="email" variant="outlined" type='email' fullWidth />
          <TextField label="Password" variant="outlined" type='password' fullWidth />
          <TextField label="Confirm Password" variant="outlined" fullWidth />    
          <TextField label="Phone Number" variant="outlined" fullWidth />
          <TextField label="address" variant="outlined" multiline fullWidth />
        <Button variant="contained" fullwidth>Register</Button>
        </Paper>
    </div>
 )
}
