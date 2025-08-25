import { Routes, Route } from "react-router-dom";
import { SignedIn, SignedOut, RedirectToSignIn } from "@clerk/clerk-react";

import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Signup from "./pages/Signup";   // <-- new
import Home from "./pages/Home";
import Chat from "./pages/Chat";
import Templates from "./pages/Templates";
import Emergency from "./pages/Emergency";

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-50">
      <Navbar />

      <Routes>
        {/* Login */}
        <Route
          path="/login"
          element={
            <SignedOut>
              <Login />
            </SignedOut>
          }
        />

        {/* Signup */}
        <Route
          path="/signup"
          element={
            <SignedOut>
              <Signup />
            </SignedOut>
          }
        />

        {/* Protected Routes */}
        <Route
          path="/"
          element={
            <SignedIn>
              <Home />
            </SignedIn>
          }
        />
        <Route
          path="/chat"
          element={
            <SignedIn>
              <Chat />
            </SignedIn>
          }
        />
        <Route
          path="/templates"
          element={
            <SignedIn>
              <Templates />
            </SignedIn>
          }
        />
        <Route
          path="/emergency"
          element={
            <SignedIn>
              <Emergency />
            </SignedIn>
          }
        />

        {/* Default fallback */}
        <Route
          path="*"
          element={
            <SignedOut>
              <RedirectToSignIn />
            </SignedOut>
          }
        />
      </Routes>
    </div>
  );
}
