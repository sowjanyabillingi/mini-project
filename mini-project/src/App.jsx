import { BrowserRouter } from "react-router-dom";
import { AppProvider, useApp } from "./context/AppContext";
import AppRoutes from "./routes/AppRoutes";
import "./index.css";

function AppContent() {
  const { theme } = useApp();

  return (
    <div className={`${theme} min-h-screen bg-slate-950 text-slate-100 transition-colors duration-300`}>
      <AppRoutes />
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
