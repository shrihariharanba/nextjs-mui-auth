
import { Container, Typography, Button } from "@mui/material";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

export default async function HomePage() {

  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  } else {
    redirect("/home");
  }

  return (
    <Container sx={{ mt: 5 }}>
      <Typography variant="h5">Welcome to Common Home</Typography>
    </Container>
  );
}
