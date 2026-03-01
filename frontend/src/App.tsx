import { BrowserRouter, Routes, Route } from 'react-router';
import { Dashboard } from './features/dashboard/dashboard';
import { Navbar } from './shared/components/navbar';
import { Customers } from './features/customers/customers';

function App() {
    return (
      <BrowserRouter>
        <Navbar />
        <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/agents" element={<div className="p-8 text-secondary-500">Agent page coming soon...</div>} />
        </Routes>
      </BrowserRouter>  
    );
}

export default App;