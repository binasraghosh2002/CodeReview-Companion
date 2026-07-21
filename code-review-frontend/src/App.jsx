import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import NotFound from "./pages/NotFound";

import ProtectedRoute from "./components/ProtectedRoute";

import CreateReview from "./pages/CreateReview";
import EditReview from "./pages/EditReview";
import ViewReview from "./pages/ViewReview";

function App() {

    return (

        <Routes>

            <Route
                path="/"
                element={<Navigate to="/login" replace />}
            />

            <Route
                path="/login"
                element={<Login />}
            />

            <Route
                path="/register"
                element={<Register />}
            />

            <Route
                path="/dashboard"
                element={
                    <ProtectedRoute>
                        <Dashboard />
                    </ProtectedRoute>
                }
            />

            <Route
                path="*"
                element={<NotFound />}
            />
            <Route
    path="/reviews/create"
    element={
        <ProtectedRoute>
            <CreateReview />
        </ProtectedRoute>
    }
/>

<Route
    path="/reviews/edit/:id"
    element={
        <ProtectedRoute>
            <EditReview />
        </ProtectedRoute>
    }
/>

<Route
    path="/reviews/:id"
    element={
        <ProtectedRoute>
            <ViewReview />
        </ProtectedRoute>
    }
/>

        </Routes>

    );

}

export default App;