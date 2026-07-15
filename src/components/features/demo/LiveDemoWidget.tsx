import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardHeader, CardBody } from '../../common/Card';
import { Badge } from '../../common/Badge';
import { Button } from '../../common/Button';
import { 
  Scissors, 
  ChevronRight, 
  TrendingUp, 
  Search, 
  Plus, 
  Check, 
  MessageSquare, 
  FileText, 
  DollarSign, 
  User, 
  Activity,
  Send,
  Printer,
  Smartphone,
  Sparkles
} from 'lucide-react';
import { OrderStatus, Customer, Order } from '../../../types';

// Mock initial data
const initialCustomers: Customer[] = [
  {
    id: 'c-1',
    name: 'Alexander Wright',
    phone: '+1 (555) 234-5678',
    email: 'alex.w@gmail.com',
    measurements: {
      length: 31.5,
      shoulder: 18.5,
      chest: 42.0,
      waist: 36.5,
      sleeveLength: 25.0,
      neck: 16.5,
    },
    notes: 'Prefers standard fit, high-armhole cut. Needs hidden pocket in vest.',
    createdAt: '2026-06-15'
  },
  {
    id: 'c-2',
    name: 'Priya Sharma',
    phone: '+91 98765 43210',
    email: 'priya.s@outlook.com',
    measurements: {
      length: 44.0,
      shoulder: 14.5,
      chest: 34.0,
      waist: 28.5,
      hip: 38.0,
      sleeveLength: 18.0,
    },
    notes: 'Lehenga stitching, needs premium silk lining. Soft padded cups.',
    createdAt: '2026-07-02'
  },
  {
    id: 'c-3',
    name: 'David Sterling',
    phone: '+44 7911 123456',
    email: 'david.sterl@company.com',
    measurements: {
      length: 32.0,
      shoulder: 19.5,
      chest: 44.5,
      waist: 39.0,
      sleeveLength: 26.0,
      neck: 17.0,
    },
    notes: 'Premium 3-Piece Italian Tuxedo. Notch lapel. Double back vents.',
    createdAt: '2026-07-10'
  }
];

const initialOrders: Order[] = [
  {
    id: 'ord-101',
    customerId: 'c-1',
    customerName: 'Alexander Wright',
    dressType: 'Slim-Fit Velvet Blazer',
    status: OrderStatus.CUTTING,
    price: 350,
    advancePayment: 150,
    balance: 200,
    dueDate: '2026-07-20',
    shopId: 'shop-1',
    createdAt: '2026-07-08'
  },
  {
    id: 'ord-102',
    customerId: 'c-2',
    customerName: 'Priya Sharma',
    dressType: 'Traditional Embroidered Lehenga',
    status: OrderStatus.STITCHING,
    price: 650,
    advancePayment: 300,
    balance: 350,
    dueDate: '2026-07-28',
    shopId: 'shop-1',
    createdAt: '2026-07-11'
  },
  {
    id: 'ord-103',
    customerId: 'c-3',
    customerName: 'David Sterling',
    dressType: 'Formal Charcoal Suit',
    status: OrderStatus.PENDING,
    price: 500,
    advancePayment: 250,
    balance: 250,
    dueDate: '2026-07-25',
    shopId: 'shop-2',
    createdAt: '2026-07-12'
  }
];

export const LiveDemoWidget: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'measurements' | 'orders' | 'billing'>('measurements');
  const [customers, setCustomers] = useState<Customer[]>(initialCustomers);
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [selectedCustomerId, setSelectedCustomerId] = useState<string>('c-1');
  const [selectedOrderId, setSelectedOrderId] = useState<string>('ord-101');
  
  // Search state
  const [searchQuery, setSearchQuery] = useState('');

  // Measurement form edits
  const currentCustomer = customers.find(c => c.id === selectedCustomerId) || customers[0];
  
  // Handling measurement updates
  const handleMeasurementChange = (key: string, value: number) => {
    setCustomers(prev => prev.map(c => {
      if (c.id === selectedCustomerId) {
        return {
          ...c,
          measurements: {
            ...c.measurements,
            [key]: value
          }
        };
      }
      return c;
    }));
  };

  // Tracking simulator logic
  const currentOrder = orders.find(o => o.id === selectedOrderId) || orders[0];
  const orderHistoryStatus = [
    OrderStatus.PENDING,
    OrderStatus.CUTTING,
    OrderStatus.STITCHING,
    OrderStatus.TRIAL,
    OrderStatus.READY,
    OrderStatus.DELIVERED
  ];

  const advanceOrderStatus = () => {
    const currentIndex = orderHistoryStatus.indexOf(currentOrder.status);
    if (currentIndex < orderHistoryStatus.length - 1) {
      const nextStatus = orderHistoryStatus[currentIndex + 1];
      setOrders(prev => prev.map(o => {
        if (o.id === selectedOrderId) {
          return {
            ...o,
            status: nextStatus
          };
        }
        return o;
      }));
    }
  };

  const resetOrderStatus = () => {
    setOrders(prev => prev.map(o => {
      if (o.id === selectedOrderId) {
        return {
          ...o,
          status: OrderStatus.PENDING
        };
      }
      return o;
    }));
  };

  // SMS Text Composer based on order state
  const getSmsNotificationText = (order: Order) => {
    const shopName = "Bespoke Royal Tailors";
    switch (order.status) {
      case OrderStatus.PENDING:
        return `Hello ${order.customerName}, your order for "${order.dressType}" has been received! Our master designer is reviewing the patterns. Total: $${order.price}, Advance Recv: $${order.advancePayment}. - ${shopName}`;
      case OrderStatus.CUTTING:
        return `Hi ${order.customerName}, good news! Your fabric for "${order.dressType}" is now on the cutting table. Master Cutter is carving the exact blueprint. - ${shopName}`;
      case OrderStatus.STITCHING:
        return `Hi ${order.customerName}, your "${order.dressType}" is in stitching! Karigar Karamat is sewing it right now. Quality inspect scheduled next. - ${shopName}`;
      case OrderStatus.TRIAL:
        return `Hi ${order.customerName}, your "${order.dressType}" is ready for Trial! Please drop by our shop before the due date (${order.dueDate}) for physical fitting adjustments. - ${shopName}`;
      case OrderStatus.READY:
        return `Greetings ${order.customerName}! Your "${order.dressType}" is STITCHED & READY. Please collect it at your earliest. Due Balance: $${order.balance}. Thank you! - ${shopName}`;
      case OrderStatus.DELIVERED:
        return `Thank you ${order.customerName}! Your "${order.dressType}" has been successfully delivered. We hope you love the fit! Share your experience on WhatsApp. - ${shopName}`;
      default:
        return "";
    }
  };

  // Billing simulator values
  const [invoiceItems, setInvoiceItems] = useState([
    { name: 'Stitching Services', price: 280, checked: true },
    { name: 'Premium Satin Inner Lining', price: 50, checked: true },
    { name: 'Designer Brass Buttons (Set)', price: 20, checked: true },
    { name: 'Express 48h Delivery', price: 40, checked: false }
  ]);
  const [advanceInput, setAdvanceInput] = useState(150);
  const [invoiceIssued, setInvoiceIssued] = useState(false);

  const calculateTotal = () => {
    return invoiceItems.reduce((acc, item) => item.checked ? acc + item.price : acc, 0);
  };

  const subtotal = calculateTotal();
  const balanceDue = Math.max(0, subtotal - advanceInput);

  const toggleInvoiceItem = (index: number) => {
    setInvoiceItems(prev => prev.map((item, idx) => idx === index ? { ...item, checked: !item.checked } : item));
  };

  const filteredCustomers = customers.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.phone.includes(searchQuery)
  );

  return (
    <section id="demo-section" className="py-24 bg-slate-100/50 relative">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:20px_20px] opacity-60" />
      
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <Badge variant="slate" className="px-3 py-1 uppercase text-xs font-bold bg-slate-200/60 border border-slate-300/40 text-slate-800">
            Interactive Workbench
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Experience the Darzi Pro Advantage
          </h2>
          <p className="text-slate-600 text-base md:text-lg">
            No mock screenshots. Try the core features of the Darzi Pro mobile workspace right here. Toggle through our modular tools below to see how easy tailor digitalization can be.
          </p>
        </div>

        {/* Modular Workspace Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          <button
            id="tab-measurements"
            onClick={() => { setActiveTab('measurements'); setInvoiceIssued(false); }}
            className={`flex items-center gap-2.5 px-6 py-3 rounded-2xl text-sm md:text-base font-bold transition-all duration-300 cursor-pointer ${
              activeTab === 'measurements' 
                ? 'bg-slate-900 text-white shadow-lg shadow-slate-950/15 scale-102' 
                : 'bg-white text-slate-600 hover:bg-slate-100/80 border border-slate-200/50'
            }`}
          >
            <Scissors className="w-4 h-4 text-primary-500" />
            <span>1. Measurement Book</span>
          </button>
          <button
            id="tab-orders"
            onClick={() => { setActiveTab('orders'); setInvoiceIssued(false); }}
            className={`flex items-center gap-2.5 px-6 py-3 rounded-2xl text-sm md:text-base font-bold transition-all duration-300 cursor-pointer ${
              activeTab === 'orders' 
                ? 'bg-slate-900 text-white shadow-lg shadow-slate-950/15 scale-102' 
                : 'bg-white text-slate-600 hover:bg-slate-100/80 border border-slate-200/50'
            }`}
          >
            <Activity className="w-4 h-4 text-primary-500" />
            <span>2. Workroom Order Tracker</span>
          </button>
          <button
            id="tab-billing"
            onClick={() => { setActiveTab('billing'); setInvoiceIssued(false); }}
            className={`flex items-center gap-2.5 px-6 py-3 rounded-2xl text-sm md:text-base font-bold transition-all duration-300 cursor-pointer ${
              activeTab === 'billing' 
                ? 'bg-slate-900 text-white shadow-lg shadow-slate-950/15 scale-102' 
                : 'bg-white text-slate-600 hover:bg-slate-100/80 border border-slate-200/50'
            }`}
          >
            <DollarSign className="w-4 h-4 text-primary-500" />
            <span>3. Smart Invoice & Billing</span>
          </button>
        </div>

        {/* Demo Stage Container */}
        <Card variant="elevated" className="max-w-5xl mx-auto shadow-2xl bg-white border border-slate-100 overflow-hidden">
          
          <AnimatePresence mode="wait">
            
            {/* TAB 1: MEASUREMENT BOOK */}
            {activeTab === 'measurements' && (
              <motion.div
                key="measurements-stage"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-12 min-h-[500px]"
              >
                {/* Left Sidebar: Customer List */}
                <div className="md:col-span-4 bg-slate-50 border-r border-slate-100 p-6 flex flex-col space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-extrabold text-slate-800 tracking-tight uppercase">Clients</span>
                    <span className="text-xs font-mono font-bold bg-slate-200/70 text-slate-600 px-2 py-0.5 rounded-full">{customers.length} total</span>
                  </div>

                  {/* Search Bar */}
                  <div className="relative">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      id="customer-search-input"
                      type="text"
                      placeholder="Search name or phone..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-9 pr-4 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-600 transition-all font-medium"
                    />
                  </div>

                  {/* Customer Rows */}
                  <div className="space-y-2 flex-1 overflow-y-auto max-h-[320px]">
                    {filteredCustomers.map(customer => (
                      <div
                        id={`customer-row-${customer.id}`}
                        key={customer.id}
                        onClick={() => setSelectedCustomerId(customer.id)}
                        className={`p-3.5 rounded-xl cursor-pointer transition-all duration-200 text-left border ${
                          selectedCustomerId === customer.id
                            ? 'bg-primary-500/10 border-primary-500/30 shadow-sm'
                            : 'bg-white hover:bg-slate-100/60 border-slate-100'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className={`text-sm font-bold block ${selectedCustomerId === customer.id ? 'text-primary-900' : 'text-slate-800'}`}>
                            {customer.name}
                          </span>
                          <span className="text-[10px] bg-slate-100 text-slate-500 font-mono px-1.5 py-0.5 rounded">
                            Bespoke
                          </span>
                        </div>
                        <span className="text-[11px] text-slate-400 font-mono block mt-1">{customer.phone}</span>
                      </div>
                    ))}
                    {filteredCustomers.length === 0 && (
                      <p className="text-slate-400 text-xs py-8 text-center font-medium">No customers found</p>
                    )}
                  </div>
                </div>

                {/* Right Area: Measurement Card & Editor */}
                <div className="md:col-span-8 p-8 flex flex-col justify-between text-left">
                  <div className="space-y-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 pb-5 gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-xl font-extrabold text-slate-800">{currentCustomer.name}</h3>
                          <Badge variant="amber" className="bg-primary-100 text-primary-800 border-primary-200/50">Book Opened</Badge>
                        </div>
                        <span className="text-xs text-slate-500 font-mono mt-0.5 block">Record synced at: {currentCustomer.createdAt}</span>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <Button
                          id="btn-add-customer-mock"
                          variant="outline"
                          size="sm"
                          leftIcon={<Plus className="w-3.5 h-3.5" />}
                          onClick={() => {
                            const newId = `c-${customers.length + 1}`;
                            const newCust: Customer = {
                              id: newId,
                              name: 'Honorable Guest',
                              phone: '+1 (555) 999-8888',
                              measurements: {
                                length: 30,
                                shoulder: 17,
                                chest: 40,
                                waist: 34,
                              },
                              notes: 'New walk-in client.',
                              createdAt: new Date().toISOString().split('T')[0]
                            };
                            setCustomers([...customers, newCust]);
                            setSelectedCustomerId(newId);
                          }}
                        >
                          New Client
                        </Button>
                      </div>
                    </div>

                    {/* Interactive Sliders for Custom Measurements */}
                    <div>
                      <span className="text-xs font-bold tracking-wider text-slate-400 uppercase block mb-4">Body Measurements (Inches)</span>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
                        {Object.entries(currentCustomer.measurements).map(([key, value]) => {
                          const numVal = typeof value === 'number' ? value : 0;
                          const labels: Record<string, string> = {
                            length: 'Dress Length (लंबाई)',
                            shoulder: 'Shoulder Width (तीरा)',
                            chest: 'Chest Girth (छाती)',
                            waist: 'Waist (कमर)',
                            hip: 'Hips (हिप)',
                            sleeveLength: 'Sleeve Length (आस्तीन)',
                            neck: 'Neck Collar (कॉलर)',
                            inseam: 'Inseam Pant'
                          };
                          
                          return (
                            <div key={key} className="space-y-1.5 bg-slate-50/50 p-3 rounded-xl border border-slate-100">
                              <div className="flex justify-between text-xs font-bold">
                                <span className="text-slate-700">{labels[key] || key}</span>
                                <span className="text-primary-700 font-mono text-sm">{numVal.toFixed(1)} "</span>
                              </div>
                              <input
                                id={`slider-${key}`}
                                type="range"
                                min={key === 'length' ? 20 : 10}
                                max={key === 'length' ? 60 : 50}
                                step="0.5"
                                value={numVal}
                                onChange={(e) => handleMeasurementChange(key, parseFloat(e.target.value))}
                                className="w-full accent-primary-600 h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer"
                              />
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Designer Notes */}
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">Tailor & Styling Notes</span>
                      <p className="text-sm font-medium text-slate-600 italic">
                        "{currentCustomer.notes || 'No custom notes.'}"
                      </p>
                    </div>
                  </div>

                  {/* Footer confirmation */}
                  <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-medium">
                    <span className="flex items-center gap-1 text-emerald-600">
                      <Check className="w-4 h-4" /> Autopersisted locally and in Cloud Sync
                    </span>
                    <span className="font-mono">SQLite + Flutter Hive Sync active</span>
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 2: WORKROOM ORDER TRACKER */}
            {activeTab === 'orders' && (
              <motion.div
                key="orders-stage"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-12 min-h-[500px]"
              >
                {/* Left: Orders Select */}
                <div className="md:col-span-4 bg-slate-50 border-r border-slate-100 p-6 flex flex-col space-y-4">
                  <span className="text-sm font-extrabold text-slate-800 tracking-tight uppercase">Live Active Orders</span>
                  
                  <div className="space-y-2.5">
                    {orders.map(ord => (
                      <div
                        id={`order-select-${ord.id}`}
                        key={ord.id}
                        onClick={() => setSelectedOrderId(ord.id)}
                        className={`p-3.5 rounded-xl cursor-pointer transition-all border text-left ${
                          selectedOrderId === ord.id
                            ? 'bg-primary-500/10 border-primary-500/30 shadow-sm'
                            : 'bg-white hover:bg-slate-100 border-slate-100'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-xs font-bold text-slate-500 font-mono">#{ord.id}</span>
                          <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                            ord.status === OrderStatus.READY 
                              ? 'bg-emerald-100 text-emerald-800' 
                              : 'bg-primary-100 text-primary-800'
                          }`}>
                            {ord.status}
                          </span>
                        </div>
                        <span className="text-sm font-extrabold text-slate-800 block leading-tight">{ord.dressType}</span>
                        <span className="text-xs text-slate-400 block mt-1">{ord.customerName}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right: State Transition Tracker & Message Preview */}
                <div className="md:col-span-8 p-8 flex flex-col justify-between text-left">
                  <div className="space-y-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 pb-5 gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-xl font-extrabold text-slate-800">Order #{currentOrder.id}</h3>
                          <Badge variant="blue" className="bg-sky-50 text-sky-800 border-sky-100">Live Status</Badge>
                        </div>
                        <span className="text-xs text-slate-500 font-semibold block mt-1">
                          Product: {currentOrder.dressType} — Client: {currentOrder.customerName}
                        </span>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        {currentOrder.status === OrderStatus.DELIVERED ? (
                          <Button
                            id="btn-reset-order"
                            variant="outline"
                            size="sm"
                            onClick={resetOrderStatus}
                          >
                            Reset Cycle
                          </Button>
                        ) : (
                          <Button
                            id="btn-advance-order"
                            variant="primary"
                            size="sm"
                            rightIcon={<ChevronRight className="w-4 h-4" />}
                            onClick={advanceOrderStatus}
                          >
                            Progress Status
                          </Button>
                        )}
                      </div>
                    </div>

                    {/* Graphic Status Flow Line */}
                    <div>
                      <span className="text-xs font-bold tracking-wider text-slate-400 uppercase block mb-5">Workflow Milestone Progress</span>
                      
                      <div className="relative flex items-center justify-between w-full mt-4 pb-2">
                        {/* Connecting Line */}
                        <div className="absolute left-0 right-0 h-1 bg-slate-100 -z-10 rounded" />
                        <div 
                          className="absolute left-0 h-1 bg-primary-500 -z-10 rounded transition-all duration-500"
                          style={{
                            width: `${(orderHistoryStatus.indexOf(currentOrder.status) / (orderHistoryStatus.length - 1)) * 100}%`
                          }}
                        />

                        {/* Milestones nodes */}
                        {orderHistoryStatus.map((status, idx) => {
                          const isCompleted = orderHistoryStatus.indexOf(currentOrder.status) >= idx;
                          const isCurrent = currentOrder.status === status;
                          return (
                            <div key={status} className="flex flex-col items-center">
                              <div className={`h-8 w-8 rounded-full flex items-center justify-center transition-all duration-300 border-2 font-mono text-xs font-bold ${
                                isCurrent 
                                  ? 'bg-amber-600 text-white border-amber-600 scale-110 shadow-md shadow-amber-600/20' 
                                  : isCompleted 
                                    ? 'bg-amber-500 text-white border-amber-500' 
                                    : 'bg-white text-slate-400 border-slate-200'
                              }`}>
                                {isCompleted && !isCurrent ? <Check className="w-4 h-4" /> : idx + 1}
                              </div>
                              <span className={`text-[10px] font-bold mt-2 text-center absolute -bottom-5 w-16 transition-all ${
                                isCurrent ? 'text-amber-800' : isCompleted ? 'text-slate-600' : 'text-slate-400'
                              }`}>
                                {status.split(' ')[0]}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* SMS / WhatsApp Automated Customer Notify Center */}
                    <div className="pt-8 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold tracking-wider text-slate-400 uppercase flex items-center gap-1.5">
                          <Smartphone className="w-4 h-4 text-slate-500" /> Automated Customer Notification
                        </span>
                        <Badge variant="green" className="bg-emerald-100 text-emerald-800 border-emerald-200 text-[10px] flex items-center gap-1">
                          <span className="h-1.5 w-1.5 bg-emerald-500 rounded-full animate-pulse" /> SMS Trigger Ready
                        </Badge>
                      </div>

                      {/* Mock Phone Display for SMS */}
                      <div className="bg-slate-900 text-slate-100 p-5 rounded-2xl shadow-inner border border-slate-800 flex gap-3 relative">
                        <div className="h-9 w-9 rounded-full bg-slate-800 border border-slate-700 flex-shrink-0 flex items-center justify-center">
                          <User className="w-5 h-5 text-amber-500" />
                        </div>
                        <div className="flex-1 space-y-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-bold text-slate-300">Darzi Pro SMS Relay</span>
                            <span className="text-[10px] text-slate-500 font-mono">Just Now</span>
                          </div>
                          
                          <motion.div
                            key={currentOrder.status}
                            initial={{ scale: 0.96, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="bg-amber-600 text-white p-3.5 rounded-2xl rounded-tl-sm text-xs sm:text-sm font-medium leading-relaxed shadow-md shadow-amber-900/10"
                          >
                            {getSmsNotificationText(currentOrder)}
                          </motion.div>

                          <div className="flex items-center gap-4 text-[10px] text-slate-500 font-bold pt-1">
                            <span className="flex items-center gap-1 text-slate-400"><Send className="w-3 h-3 text-emerald-400" /> Delivered via WhatsApp API</span>
                          </div>
                        </div>
                        
                        <div className="absolute right-4 bottom-4">
                          <MessageSquare className="w-4 h-4 text-slate-700" />
                        </div>
                      </div>
                    </div>

                  </div>

                  {/* Confirmation info */}
                  <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-medium">
                    <span className="flex items-center gap-1 text-amber-600">
                      <Sparkles className="w-4 h-4 animate-spin-slow" /> Real-time status sync notifies staff & customer
                    </span>
                    <span className="font-mono">Twilio & WhatsApp API sandbox</span>
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 3: SMART INVOICE & BILLING */}
            {activeTab === 'billing' && (
              <motion.div
                key="billing-stage"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-12 min-h-[500px]"
              >
                {/* Left: Line Item Builder */}
                <div className="md:col-span-5 bg-slate-50 border-r border-slate-100 p-6 flex flex-col justify-between">
                  <div className="space-y-4">
                    <span className="text-sm font-extrabold text-slate-800 tracking-tight uppercase block">Stitching Invoice Builder</span>
                    <p className="text-xs text-slate-500 leading-relaxed font-medium">
                      Select catalog items and optional adjustments. The system automatically computes GST/tax and tracks advance and balance calculations instantly.
                    </p>

                    <div className="space-y-2.5 pt-2">
                      {invoiceItems.map((item, idx) => (
                        <div
                          id={`item-toggle-${idx}`}
                          key={item.name}
                          onClick={() => toggleInvoiceItem(idx)}
                          className={`p-3 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                            item.checked 
                              ? 'bg-primary-500/5 border-primary-500/20 shadow-sm' 
                              : 'bg-white border-slate-100 opacity-60 hover:opacity-100'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`h-5 w-5 rounded-md flex items-center justify-center border transition-all ${
                              item.checked ? 'bg-primary-600 border-primary-600 text-white' : 'border-slate-300'
                            }`}>
                              {item.checked && <Check className="w-3.5 h-3.5" />}
                            </div>
                            <span className="text-xs font-bold text-slate-700">{item.name}</span>
                          </div>
                          <span className="text-xs font-mono font-bold text-slate-800">${item.price}</span>
                        </div>
                      ))}
                    </div>

                    {/* Numeric Inputs */}
                    <div className="space-y-3 pt-4 border-t border-slate-200/50">
                      <div>
                        <label className="text-xs font-extrabold text-slate-500 uppercase tracking-wider block mb-1">Advance Payment Received ($)</label>
                        <div className="relative">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-bold text-slate-400">$</span>
                          <input
                            id="input-advance-payment"
                            type="number"
                            value={advanceInput}
                            onChange={(e) => setAdvanceInput(Math.max(0, parseInt(e.target.value) || 0))}
                            className="w-full bg-white border border-slate-200 pl-7 pr-4 py-2 text-sm rounded-xl font-mono font-bold focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-600"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-6">
                    <Button
                      id="btn-generate-invoice"
                      variant={invoiceIssued ? "outline" : "primary"}
                      className="w-full text-center py-3"
                      leftIcon={<FileText className="w-4 h-4" />}
                      onClick={() => {
                        setInvoiceIssued(true);
                      }}
                    >
                      {invoiceIssued ? "Recalculate & Reissue" : "Issue Digital Invoice"}
                    </Button>
                  </div>
                </div>

                {/* Right: Premium Modern Invoice Design */}
                <div className="md:col-span-7 p-8 bg-slate-900 text-slate-300 flex flex-col justify-between relative overflow-hidden text-left">
                  {/* Glassy Overlay decoration */}
                  <div className="absolute top-0 right-0 h-48 w-48 rounded-full bg-primary-500/10 blur-3xl -z-10" />
                  
                  <div className="space-y-6">
                    {/* Header */}
                    <div className="flex items-start justify-between border-b border-slate-800 pb-5">
                      <div>
                        <span className="text-[10px] text-primary-500 font-bold uppercase tracking-widest block">Digital Receipt</span>
                        <h4 className="text-lg font-bold text-slate-100 flex items-center gap-1.5">
                          <span>Darzi Pro Billing</span>
                        </h4>
                        <span className="text-[10px] text-slate-400 font-mono block mt-0.5">Invoice ID: #INV-2026-9481</span>
                      </div>
                      <div className="text-right">
                        <span className="text-xs font-extrabold text-slate-100 block">Royal Bespoke Studio</span>
                        <span className="text-[10px] text-slate-400 block font-mono">Date: July 13, 2026</span>
                      </div>
                    </div>

                    {/* Client Header info */}
                    <div className="grid grid-cols-2 gap-4 bg-slate-950/40 p-3 rounded-xl border border-slate-800 text-xs font-semibold">
                      <div>
                        <span className="text-[9px] text-slate-500 uppercase tracking-wider block">Billed To</span>
                        <span className="text-slate-200 block font-bold">Alexander Wright</span>
                        <span className="text-[10px] text-slate-400 font-mono mt-0.5 block">+1 (555) 234-5678</span>
                      </div>
                      <div className="text-right">
                        <span className="text-[9px] text-slate-500 uppercase tracking-wider block">Est. Delivery Date</span>
                        <span className="text-slate-200 block font-bold">July 20, 2026</span>
                        <span className="text-[10px] text-primary-400 font-mono mt-0.5 block">Status: Confirmed</span>
                      </div>
                    </div>

                    {/* Invoice line items table */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-[10px] uppercase text-slate-500 font-extrabold tracking-wider border-b border-slate-800 pb-2">
                        <span>Line Item</span>
                        <span>Amount</span>
                      </div>
                      
                      <div className="space-y-2 max-h-[140px] overflow-y-auto">
                        {invoiceItems.filter(it => it.checked).map(item => (
                          <div key={item.name} className="flex justify-between text-xs font-medium">
                            <span className="text-slate-300">{item.name}</span>
                            <span className="font-mono text-slate-100">${item.price}.00</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Total, Advance, Balance math */}
                    <div className="pt-4 border-t border-slate-800 space-y-2">
                      <div className="flex justify-between text-xs font-semibold">
                        <span className="text-slate-400">Subtotal</span>
                        <span className="font-mono text-slate-100">${subtotal}.00</span>
                      </div>
                      <div className="flex justify-between text-xs font-semibold">
                        <span className="text-slate-400">Tax / VAT (0% promo)</span>
                        <span className="font-mono text-slate-100">$0.00</span>
                      </div>
                      <div className="flex justify-between text-xs font-semibold">
                        <span className="text-slate-400">Advance Paid</span>
                        <span className="font-mono text-emerald-400">-${advanceInput}.00</span>
                      </div>
                      
                      <div className="flex justify-between items-center bg-slate-950 p-3 rounded-xl border border-slate-800/60 mt-2">
                        <div>
                          <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Net Balance Due</span>
                          <span className="text-[10px] text-primary-500 block font-semibold mt-0.5">Collect on Delivery</span>
                        </div>
                        <span className="text-2xl font-extrabold text-primary-400 font-mono">${balanceDue}.00</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions Confirmation */}
                  <div className="mt-6 pt-4 border-t border-slate-800 flex flex-col sm:flex-row gap-3 sm:items-center justify-between text-xs text-slate-500">
                    <span className="flex items-center gap-1.5 text-slate-400 font-medium">
                      <Check className="w-4 h-4 text-emerald-500" /> Digital invoice issued successfully
                    </span>

                    <div className="flex gap-2">
                      <button 
                        id="btn-invoice-print"
                        onClick={() => alert("Simulating Printing PDF invoice...")}
                        className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors flex items-center gap-1 cursor-pointer"
                        title="Print Receipt"
                      >
                        <Printer className="w-3.5 h-3.5" />
                        <span className="text-[10px] font-bold">Print</span>
                      </button>
                      <button 
                        id="btn-invoice-share"
                        onClick={() => alert("Simulating WhatsApp share link...")}
                        className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors flex items-center gap-1 cursor-pointer"
                        title="Share on WhatsApp"
                      >
                        <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-[10px] font-bold">WhatsApp</span>
                      </button>
                    </div>
                  </div>

                  {/* Invoice Success overlay animation */}
                  <AnimatePresence>
                    {invoiceIssued && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-slate-950/95 flex flex-col items-center justify-center p-6 text-center z-10"
                      >
                        <motion.div
                          initial={{ scale: 0.85, y: 15 }}
                          animate={{ scale: 1, y: 0 }}
                          className="bg-slate-900 border border-primary-500/20 p-8 rounded-3xl max-w-xs space-y-4 shadow-2xl flex flex-col items-center"
                        >
                          <div className="h-12 w-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/20">
                            <Check className="w-6 h-6" />
                          </div>
                          <div>
                            <h5 className="text-lg font-extrabold text-slate-100">Invoice Issued!</h5>
                            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                              Invoice saved. Digital receipt generated and dispatched to Alexander Wright's mobile +1 (555) 234-5678.
                            </p>
                          </div>
                          <div className="flex gap-2 w-full pt-2">
                            <Button
                              id="btn-invoice-done"
                              variant="secondary"
                              size="sm"
                              className="w-full text-center text-xs"
                              onClick={() => setInvoiceIssued(false)}
                            >
                              Edit Invoice
                            </Button>
                          </div>
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </Card>

      </div>
    </section>
  );
};
