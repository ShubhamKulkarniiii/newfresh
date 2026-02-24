import React from "react";
import { Container, Typography } from "@mui/material";
import Hello from "../component/hello";


const Home: React.FC = () => {
  return (
    <Container style={{ marginTop: 400 }}>
      <Typography variant="h4">Home Page</Typography>
      <Hello />
    </Container>
  );
};


export default Home;