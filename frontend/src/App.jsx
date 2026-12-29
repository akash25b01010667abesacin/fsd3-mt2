import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import BrowseItems from "./pages/BrowseItems.jsx";
import ItemDetails from "./pages/ItemDetails.jsx";
import ReportItem from "./pages/ReportItem.jsx";

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="page-shell">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/report" element={<ReportItem />} />
          <Route path="/items" element={<BrowseItems />} />
          <Route path="/items/:id" element={<ItemDetails />} />
          <Route path="*" element={<Dashboard />} />
        </Routes>
      </main>
      <footer className="site-footer">
        <span>Campus Lost &amp; Found</span>
        <span>AKASH CHOURASIA · Roll No. 2500320100121</span>
      </footer>
    </div>
  );
}
