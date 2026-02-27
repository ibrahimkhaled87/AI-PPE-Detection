import React, {useState, useEffect} from "react";
import { useNavigate } from 'react-router-dom';
import axios from "axios";
import Input from "../components/Input"


function App() {
    const navigate = useNavigate();

    //If there's token, navigate
    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) {
        // Token exists, redirect to dashboard
        navigate("/dashboard");
        }
    }, [navigate]);
    

    //Authorize credentials
    const [form, setForm] = useState({Username: "", Password: ""});

    const handleForm = async (e) => {
        const {name, value} = e.target;
        setForm((prev) => ({
        ...prev,
        [name]: value,
        }));
    }

    const handleLogin = async (e) => {
        e.preventDefault();
        console.log("[FRONT] Inside handleLogin")
        console.log(form)
        try {
            const res = await axios.post("http://localhost:5000/login", form);
            localStorage.setItem("token", res.data.token);
            alert("Login successful!");
            navigate("/dashboard");
        } catch (err) {
            alert(err.response?.data?.error || "Login failed");
        }
    };



    return <div className="App">
        <h1>AI-Powered PPE Safety Detection</h1>
        <form onSubmit={handleLogin}>
            <Input label="Username" name="Username" value={form.Username} onChange={handleForm} />
            <Input label="Password" name="Username" value={form.Password} onChange={handleForm} />
            <button type="submit">Login</button>
        </form>
    </div>
}

export default App;