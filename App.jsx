import React, { useState, useEffect } from 'react';
import { 
  BrowserRouter, 
  Routes, 
  Route, 
  Link, 
  Outlet, 
  useLocation 
} from 'react-router-dom';
import { 
  Calculator, 
  Home, 
  ArrowRight, 
  RefreshCcw, 
  CheckCircle2, 
  Receipt, 
  Info,
  Box,
  DollarSign,
  Hash
} from 'lucide-react';

// --- Stickman background helper ---
const StickmanBackground = () => {
  const count = 6;
  return (
    <div className="stickman-bg">
      {[...Array(count)].map((_, i) => (
        <div
          key={i}
          className="stickman"
          style={{
            '--y': `${20 + (i % 3) * 15}%`,
            animationDelay: `${i * 3}s`
          }}
        />
      ))}
    </div>
  );
};

// --- Layout Component ---
// Requirement: Main layout using Link and Outlet
const Layout = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Stickman animation layer */}
      <StickmanBackground />
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="bg-indigo-600 p-2 rounded-lg">
                <Calculator className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl tracking-tight text-slate-900">Price<span className="text-indigo-600">Check</span></span>
            </div>
            <div className="flex space-x-8">
              <NavLink to="/">Home</NavLink>
              <NavLink to="/price-checker">Price Checker</NavLink>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Outlet />
      </main>

      <footer className="text-center text-slate-400 py-8 text-sm">
        © 2024 React Assessment App
      </footer>
    </div>
  );
};

// Helper for active link styling
const NavLink = ({ to, children }) => (
  <Link 
    to={to} 
    className={({ isActive }) => 
      `text-sm font-medium transition-colors duration-200 hover:text-indigo-600 ${
        isActive ? 'text-indigo-600' : 'text-slate-500'
      }`
    }
  >
    {children}
  </Link>
);

// --- HomePage Component ---
const HomePage = () => {
  // Requirement: Update document title
  useEffect(() => {
    document.title = "Home";
  }, []);

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
          Welcome to the <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">Price Checker</span>
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          A demonstration of core React concepts including Routing, State Management, and Component Composition.
        </p>
        <Link 
          to="/price-checker" 
          className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-full font-semibold hover:bg-indigo-700 transition-all shadow-lg hover:shadow-indigo-500/30"
        >
          Go to App <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Requirement: Brief explanation of concepts */}
      <div className="grid md:grid-cols-3 gap-6 mt-12">
        <ConceptCard 
          icon={<Info className="w-6 h-6 text-blue-500" />}
          title="Conditional Rendering"
          desc="Rendering UI elements based on the state of the application. In this app, the Billing Details only appear after calculation."
        />
        <ConceptCard 
          icon={<RefreshCcw className="w-6 h-6 text-emerald-500" />}
          title="useEffect Hook"
          desc="Handling side effects like updating the document title when the component mounts or the route changes."
        />
        <ConceptCard 
          icon={<Box className="w-6 h-6 text-purple-500" />}
          title="React Router"
          desc="Enabling navigation without page reloads using BrowserRouter, Routes, Route, and Link components."
        />
      </div>
    </div>
  );
};

const ConceptCard = ({ icon, title, desc }) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
    <div className="bg-slate-50 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
      {icon}
    </div>
    <h3 className="text-lg font-bold text-slate-900 mb-2">{title}</h3>
    <p className="text-slate-500 leading-relaxed text-sm">{desc}</p>
  </div>
);

// --- PriceChecker Component (Parent) ---
const PriceChecker = () => {
  // Requirement: Update document title
  useEffect(() => {
    document.title = "Price Checker";
  }, []);

  // State to hold data shared between ProductDetails and BillingDetails
  const [billingData, setBillingData] = useState(null);

  // Handler passed to ProductDetails
  const handleCalculation = (data) => {
    setBillingData(data);
  };

  // Handler to reset/clear data
  const handleReset = () => {
    setBillingData(null);
  };

  return (
    <div className="max-w-4xl mx-auto animate-in fade-in zoom-in-95 duration-500">
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-bold text-slate-900">Price Calculator</h2>
        <p className="text-slate-500">Enter product details to generate a bill.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 items-start">
        {/* Child Component 1 */}
        <ProductDetails 
          onCalculate={handleCalculation} n
          onReset={handleReset} 
        />
        
        {/* Child Component 2 */}
        <BillingDetails data={billingData} />
      </div>
    </div>
  );
};

// --- ProductDetails Component (Child) ---
const ProductDetails = ({ onCalculate, onReset }) => {
  const [formData, setFormData] = useState({
    productName: '',
    quantity: '',
    unitPrice: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCalculateClick = () => {
    // Basic validation
    if (!formData.productName || !formData.quantity || !formData.unitPrice) {
      alert("Please fill in all fields");
      return;
    }

    const qty = parseFloat(formData.quantity);
    const price = parseFloat(formData.unitPrice);

    if (isNaN(qty) || isNaN(price)) {
      alert("Please enter valid numbers for quantity and price");
      return;
    }

    const total = qty * price;

    // Pass data up to parent
    onCalculate({
      productName: formData.productName,
      quantity: qty,
      unitPrice: price,
      total: total
    });
  };

  const handleResetClick = () => {
    setFormData({
      productName: '',
      quantity: '',
      unitPrice: ''
    });
    onReset(); // Notify parent to hide billing details
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden">
      <div className="bg-slate-50/50 p-4 border-b border-slate-100 flex items-center gap-2">
        <Box className="w-5 h-5 text-indigo-600" />
        <h3 className="font-semibold text-slate-800">Product Details</h3>
      </div>
      
      <div className="p-6 space-y-5">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
            <Box className="w-4 h-4 text-slate-400" /> Product Name
          </label>
          <input
            type="text"
            name="productName"
            value={formData.productName}
            onChange={handleChange}
            placeholder="e.g. Wireless Mouse"
            className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
              <Hash className="w-4 h-4 text-slate-400" /> Quantity
            </label>
            <input
              type="number"
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
              placeholder="0"
              className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-slate-400" /> Unit Price
            </label>
            <input
              type="number"
              name="unitPrice"
              value={formData.unitPrice}
              onChange={handleChange}
              placeholder="0.00"
              className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
            />
          </div>
        </div>

        <div className="flex gap-3 pt-4">
          <button
            onClick={handleCalculateClick}
            className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 rounded-lg transition-colors shadow-md shadow-indigo-200 flex items-center justify-center gap-2"
          >
            <Calculator className="w-4 h-4" /> Calculate
          </button>
          <button
            onClick={handleResetClick}
            className="px-4 py-2.5 border border-slate-200 text-slate-600 font-medium rounded-lg hover:bg-slate-50 transition-colors flex items-center gap-2"
          >
            <RefreshCcw className="w-4 h-4" /> Reset
          </button>
        </div>
      </div>
    </div>
  );
};

// --- BillingDetails Component (Child) ---
const BillingDetails = ({ data }) => {
  // Requirement: Conditional Rendering
  if (!data) {
    return (
      <div className="h-full min-h-[300px] flex flex-col items-center justify-center text-slate-400 border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50/50 p-8 text-center">
        <Receipt className="w-12 h-12 mb-3 opacity-20" />
        <p className="text-sm">Enter details and click Calculate to see the bill.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-indigo-100 overflow-hidden animate-in zoom-in-95 slide-in-from-right-4 duration-500">
      <div className="bg-indigo-600 p-4 flex items-center justify-between">
        <div className="flex items-center gap-2 text-white">
          <CheckCircle2 className="w-5 h-5" />
          <h3 className="font-semibold">Billing Summary</h3>
        </div>
        <span className="text-indigo-200 text-xs font-mono">CONFIRMED</span>
      </div>

      <div className="p-6 space-y-6">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Product</p>
          <p className="text-xl font-bold text-slate-800">{data.productName}</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-slate-50 p-3 rounded-lg">
            <p className="text-xs text-slate-500 mb-1">Quantity</p>
            <p className="text-lg font-semibold text-slate-700">{data.quantity}</p>
          </div>
          <div className="bg-slate-50 p-3 rounded-lg">
            <p className="text-xs text-slate-500 mb-1">Unit Price</p>
            <p className="text-lg font-semibold text-slate-700">${data.unitPrice.toFixed(2)}</p>
          </div>
        </div>

        <div className="border-t border-slate-100 pt-4 mt-4">
          <div className="flex justify-between items-end">
            <span className="text-slate-500 font-medium">Total Amount</span>
            <span className="text-3xl font-bold text-indigo-600">
              ${data.total.toFixed(2)}
            </span>
          </div>
        </div>
      </div>
      
      <div className="bg-indigo-50 p-4 text-center">
        <p className="text-xs text-indigo-600 font-medium">Thank you for your business!</p>
      </div>
    </div>
  );
};

// --- Main App Component ---
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="price-checker" element={<PriceChecker />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
