import { Container, Box } from "@mui/material";
import Header from "../components/Header";

const DashboardLayout = ({ children }) => {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        backgroundColor: "#F4F4F4",
      }}
    >
      <Header />

      <Container maxWidth="xl" disableGutters>
        <Box
          component="main"
          sx={{
            flex: 1,
           
          }}
        >
          {children}
        </Box>
      </Container>
    </Box>
  );
};

export default DashboardLayout;
