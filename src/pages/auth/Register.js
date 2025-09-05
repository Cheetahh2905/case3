import { useState } from "react";
import { addUser } from "../../services/UserService";
import { useNavigate } from "react-router-dom";
import {
    Box,
    Button,
    Card,
    CardContent,
    TextField,
    Typography,
} from "@mui/material";
import AppTitle from "../../component/AppTitle";

export default function Register() {
    const [newUser, setNewUser] = useState({
        name: "",
        username: "",
        password: "",
        role: "user",
    });
    const navigate = useNavigate();

    function handleRegister() {
        if(!newUser.username || !newUser.password) {
            alert("Please enter a valid username and password");
            return;
        }
        addUser(newUser).then(() => {
            alert("Register user successfully!");
            navigate("/");
        });
    }

    return (
        <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            minHeight="100vh"
            sx={{
                background: "linear-gradient(135deg, #e3f2fd, #bbdefb)",
            }}
        >
            <Card
                sx={{
                    width: 420,
                    p: 3,
                    boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
                    borderRadius: 4,
                    backgroundColor: "white",
                }}
            >
                <CardContent sx={{ textAlign: "center" }}>
                    {/* Dùng chung AppTitle */}
                    <AppTitle />

                    <Typography variant="h6" gutterBottom>
                        Register
                    </Typography>

                    <TextField
                        fullWidth
                        margin="normal"
                        label="Name"
                        name="name"
                        value={newUser.name}
                        onChange={(e) =>
                            setNewUser({ ...newUser, [e.target.name]: e.target.value })
                        }
                    />

                    <TextField
                        fullWidth
                        margin="normal"
                        label="Username"
                        name="username"
                        value={newUser.username}
                        onChange={(e) =>
                            setNewUser({ ...newUser, [e.target.name]: e.target.value })
                        }
                    />

                    <TextField
                        fullWidth
                        type="password"
                        margin="normal"
                        label="Password"
                        name="password"
                        value={newUser.password}
                        onChange={(e) =>
                            setNewUser({ ...newUser, [e.target.name]: e.target.value })
                        }
                    />

                    <Button
                        fullWidth
                        variant="contained"
                        sx={{
                            mt: 3,
                            py: 1.2,
                            fontSize: "1rem",
                            borderRadius: 3,
                            background: "linear-gradient(135deg, #1976d2, #42a5f5)",
                            "&:hover": {
                                background: "linear-gradient(135deg, #1565c0, #1e88e5)",
                            },
                        }}
                        onClick={handleRegister}
                    >
                        Register
                    </Button>

                    <Button
                        fullWidth
                        variant="outlined"
                        sx={{
                            mt: 2,
                            py: 1.2,
                            borderRadius: 3,
                            borderColor: "#1976d2",
                            color: "#1976d2",
                            "&:hover": {
                                backgroundColor: "#e3f2fd",
                                borderColor: "#1565c0",
                                color: "#1565c0",
                            },
                        }}
                        onClick={() => navigate("/")}
                    >
                        Back to Login
                    </Button>
                </CardContent>
            </Card>
        </Box>
    );
}
