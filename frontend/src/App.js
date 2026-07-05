import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Home from "./pages/Home";
import DonorAuth from "./pages/DonorAuth";
import OrphanageAuth from "./pages/OrphanageAuth";
import NGOAuth from "./pages/NGOAuth";
import DonorProfile from "./pages/DonorProfile";
import WelcomeDonor from "./pages/WelcomeDonor";
import WelcomeOrphanage from "./pages/WelcomeOrphanage";
import WelcomeNGO from "./pages/WelcomeNGO";
import RegisterChild from "./pages/RegisterChild";
import Hero from "./components/Hero";

import "./App.css";

function App() {

  return (
    <div>
      
    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/donor-auth"
          element={<DonorAuth />}
        />

        <Route
          path="/orphanage-auth"
          element={<OrphanageAuth />}
        />

        <Route
          path="/ngo-auth"
          element={<NGOAuth />}
        />

        <Route
          path="/welcome-donor"
          element={<WelcomeDonor />}
        />

        <Route
          path="/welcome-orphanage"
          element={<WelcomeOrphanage />}
        />

        <Route
          path="/welcome-ngo"
          element={<WelcomeNGO />}
        />
        <Route
    path="/donor-profile"
    element={<DonorProfile />}
/>
<Route
    path="/register-child"
    element={<RegisterChild />}
/>
       

      </Routes>

    </BrowserRouter>
    </div>
  );
}

export default App;