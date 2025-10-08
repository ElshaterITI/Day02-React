import { useEffect, useState } from "react";

type TUser = {
    username: string;
    password: string;
};

type LoginProps = {
    setIsLoggedIn: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function Login({ setIsLoggedIn }: LoginProps) {
    const [username, setUserName] = useState("");
    const [password, setPassword] = useState("");
    const [users, setUsers] = useState<TUser[]>([]);

    useEffect(() => {
        async function fetchData() {
            const res = await fetch("./users.json");
            const data = await res.json();
            setUsers(data);
        }
        fetchData();
    }, []);

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        const foundUser = users.find(
            (user) => user.username === username && user.password === password
        );

        if (foundUser) {
            alert(`Welcome back, ${foundUser.username}!`);
            setIsLoggedIn(true); // ✅ show dashboard
        } else {
            alert("Invalid username or password. Please try again.");
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <div className="user-name-input-container">
                <label htmlFor="username">Username</label>
                <input
                    type="text"
                    id="username"
                    onChange={(e) => setUserName(e.target.value)}
                    value={username}
                />
            </div>
            <div className="password-input-container">
                <label htmlFor="password">Password</label>
                <input
                    type="password"
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
            </div>
            <button type="submit">Login</button>
        </form>
    );
}
