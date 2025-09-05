import { useEffect, useState } from "react";
import { getUsers } from "../../services/UserService";
import { useNavigate } from "react-router-dom";
import {
    Box,
    Button,
    Card,
    CardContent,
    TextField,
    Typography,
} from "@mui/material";
import AppTitle from "../../component/AppTitle"; // dùng component chung

export default function Login() {
    const [user, setUser] = useState({
        username: "",
        password: "",
    });
    const navigate = useNavigate();
    const [listUsers, setListUsers] = useState([]);

    useEffect(() => {
        getUsers().then((response) => {
            setListUsers(response);
        });
    }, []);

    function handleChange(e) {
        setUser({ ...user, [e.target.name]: e.target.value });
    }

    function handleLogin() {
        const userCheck = listUsers.find(
            (item) =>
                item.username === user.username && item.password === user.password
        );

        if (userCheck) {
            localStorage.setItem("user", JSON.stringify(userCheck));
            alert("Login successfully!");
            navigate("/home");
        } else {
            alert("Invalid username or password!");
        }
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
                    {/* Tiêu đề chung */}
                    <AppTitle />

                    <Typography variant="h6" gutterBottom>
                        Login
                    </Typography>

                    {/* Form input */}
                    <TextField
                        fullWidth
                        margin="normal"
                        label="Username"
                        name="username"
                        value={user.username}
                        onChange={handleChange}
                    />

                    <TextField
                        fullWidth
                        type="password"
                        margin="normal"
                        label="Password"
                        name="password"
                        value={user.password}
                        onChange={handleChange}
                    />

                    {/* Nút Login */}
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
                        onClick={handleLogin}
                    >
                        Login
                    </Button>

                    {/* Nút chuyển sang Register */}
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
                        onClick={() => navigate("/register")}
                    >
                        Create New Account
                    </Button>
                </CardContent>
            </Card>
        </Box>
    );
}
