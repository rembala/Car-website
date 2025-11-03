import { AuthProvider } from "./UsersService/context/AuthContext";
import AppRouter from "./router";

export default function App() {
    return (
        <AuthProvider>
            <AppRouter />
        </AuthProvider>
    );
}
