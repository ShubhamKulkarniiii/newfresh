import React from "react";
import { Button, Typography } from "@mui/material";


const Hello: React.FC = () => {
  return (
    <div style={{ marginTop: 20 }}>
      <Typography>Hello Component</Typography>
      <Button variant="contained">Click Me</Button>
    </div>
  );
};


export default Hello;