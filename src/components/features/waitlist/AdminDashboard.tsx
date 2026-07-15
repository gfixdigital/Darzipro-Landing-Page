import React, { useState } from 'react';
import { WaitlistSignup, ShopType } from '../../../types';
import { Card, CardHeader, CardBody } from '../../common/Card';
import { Badge } from '../../common/Badge';
import { Button } from '../../common/Button';
import { 
  Users, 
  Trash2, 
  Download, 
  Sparkles, 
  UserPlus, 
  Search, 
  TrendingUp, 
  Briefcase, 
  Layers,
  X
} from 'lucide-react';

interface AdminDashboardProps {
  id: string;
  isOpen: boolean;
  onClose: () => void;
  signups: WaitlistSignup[];
  onAddMockData: () => void;
  onDeleteSignup: (id: string) => void;
  onClearAll: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  id,
  isOpen,
  onClose,
  signups,
  onAddMockData,
  onDeleteSignup,
  onClearAll
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  if (!isOpen) return null;

  // Search filter
  const filteredSignups = signups.filter(signup => 
    signup.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    signup.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    signup.shopName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Stats calculation
  const totalRegistrations = signups.length;
  
  const multiShopCount = signups.filter(s => s.shopType === ShopType.MULTI_SHOP).length;
  const multiShopPercent = totalRegistrations > 0 
    ? Math.round((multiShopCount / totalRegistrations) * 100) 
    : 0;

  const bridalCount = signups.filter(s => s.shopType === ShopType.BRIDAL).length;

  const totalEstimatedStaff = signups.reduce((acc, s) => {
    if (s.employeesCount === '1-3 Staff') return acc + 2;
    if (s.employeesCount === '4-10 Staff') return acc + 7;
    return acc + 15;
  }, 0);

  // Real CSV Export functionality!
  const handleExportCSV = () => {
    if (signups.length === 0) {
      alert("No signups to export!");
      return;
    }

    const headers = ['ID', 'Name', 'Email', 'Phone', 'Shop Name', 'Shop Type', 'Staff Size', 'Registered At'];
    const rows = signups.map(s => [
      s.id,
      s.name,
      s.email,
      s.phone,
      s.shopName,
      s.shopType,
      s.employeesCount,
      s.createdAt
    ]);

    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(','), ...rows.map(e => e.map(val => `"${String(val).replace(/"/g, '""')}"`).join(','))].join('\n');
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `darzi_pro_waitlist_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div id={id} className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm transition-opacity duration-300"
      />

      {/* Main Console Box */}
      <div className="relative w-full max-w-5xl bg-white rounded-3xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden max-h-[92vh] z-10 animate-in fade-in-50 zoom-in-95 duration-200">
        
        {/* Header bar */}
        <div className="bg-slate-900 text-white px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-primary-500/20 text-primary-400 p-2 rounded-xl border border-primary-500/15">
              <Layers className="w-5 h-5" />
            </div>
            <div className="text-left">
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-extrabold tracking-tight">Darzi Pro Platform Registry</h3>
                <Badge variant="slate" className="bg-primary-500 text-white text-[10px] font-mono border-0">Console v1.0</Badge>
              </div>
              <p className="text-xs text-slate-400">Manage real waitlist registrations stored in your local sandbox browser state.</p>
            </div>
          </div>

          <button
            id={`${id}-close-button`}
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-slate-800 text-slate-400 hover:text-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 md:p-8 overflow-y-auto space-y-8 text-left bg-slate-50 flex-1">
          
          {/* Quick Metrics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            
            <div className="bg-white p-4 rounded-2xl border border-slate-200/60 shadow-sm flex items-center gap-4">
              <div className="p-3 bg-primary-50 rounded-xl text-primary-700">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">Registrations</span>
                <span className="text-xl font-extrabold text-slate-900 font-mono">{totalRegistrations}</span>
              </div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200/60 shadow-sm flex items-center gap-4">
              <div className="p-3 bg-sky-50 rounded-xl text-sky-700">
                <Briefcase className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">Est. Staff Base</span>
                <span className="text-xl font-extrabold text-slate-900 font-mono">~{totalEstimatedStaff}</span>
              </div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200/60 shadow-sm flex items-center gap-4">
              <div className="p-3 bg-purple-50 rounded-xl text-purple-700">
                <Layers className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">Multi-Shop Model</span>
                <span className="text-xl font-extrabold text-slate-900 font-mono">{multiShopPercent}%</span>
              </div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200/60 shadow-sm flex items-center gap-4">
              <div className="p-3 bg-rose-50 rounded-xl text-rose-700">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">Bridal Boutique</span>
                <span className="text-xl font-extrabold text-slate-900 font-mono">{bridalCount}</span>
              </div>
            </div>

          </div>

          {/* Table Area */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-md overflow-hidden flex flex-col">
            
            {/* Table Control Header */}
            <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row gap-4 items-center justify-between bg-slate-50/50">
              
              {/* Search */}
              <div className="relative w-full sm:max-w-xs">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="admin-search-input"
                  type="text"
                  placeholder="Filter by name, email, shop..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-white border border-slate-200 pl-9 pr-4 py-2 text-sm rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-600 font-semibold"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-2.5 w-full sm:w-auto justify-end">
                <Button
                  id="btn-admin-mock-add"
                  variant="outline"
                  size="sm"
                  leftIcon={<UserPlus className="w-4 h-4" />}
                  onClick={onAddMockData}
                >
                  Add Mock Testers
                </Button>
                <Button
                  id="btn-admin-export"
                  variant="secondary"
                  size="sm"
                  leftIcon={<Download className="w-4 h-4" />}
                  onClick={handleExportCSV}
                >
                  Export CSV
                </Button>
                <Button
                  id="btn-admin-clear"
                  variant="ghost"
                  size="sm"
                  className="text-rose-600 hover:bg-rose-50 hover:text-rose-700 font-extrabold"
                  leftIcon={<Trash2 className="w-4 h-4" />}
                  onClick={() => {
                    if (confirm("Are you sure you want to clear all registrations? This reset local sandbox state.")) {
                      onClearAll();
                    }
                  }}
                >
                  Clear All
                </Button>
              </div>

            </div>

            {/* Table Content */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100/60 border-b border-slate-100 text-[10px] font-extrabold text-slate-500 uppercase tracking-widest">
                    <th className="px-6 py-4">Owner Name</th>
                    <th className="px-6 py-4">Shop Details</th>
                    <th className="px-6 py-4">Contact</th>
                    <th className="px-6 py-4">Model & Staff</th>
                    <th className="px-6 py-4 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs font-semibold">
                  {filteredSignups.map((signup) => (
                    <tr id={`admin-row-${signup.id}`} key={signup.id} className="hover:bg-slate-50/50 transition-colors">
                      {/* Name */}
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="text-sm font-bold text-slate-900">{signup.name}</span>
                          <span className="text-[10px] text-slate-400 font-mono mt-0.5">ID: {signup.id.slice(0, 14)}</span>
                        </div>
                      </td>
                      
                      {/* Shop */}
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="font-bold text-slate-800">{signup.shopName}</span>
                          <span className="text-[10px] text-primary-700 font-bold mt-1 font-mono uppercase bg-primary-50 border border-primary-100 rounded px-1.5 py-0.5 w-max">
                            {signup.shopType}
                          </span>
                        </div>
                      </td>

                      {/* Contact */}
                      <td className="px-6 py-4 font-mono text-slate-600">
                        <div className="flex flex-col gap-0.5">
                          <span>{signup.email}</span>
                          <span className="text-slate-400">{signup.phone}</span>
                        </div>
                      </td>

                      {/* Scale */}
                      <td className="px-6 py-4">
                        <div className="flex flex-col gap-1">
                          <Badge variant="slate" className="w-max font-bold text-[10px]">
                            {signup.employeesCount}
                          </Badge>
                          <span className="text-[9px] text-slate-400 font-mono block mt-0.5">Reg: {new Date(signup.createdAt).toLocaleDateString()}</span>
                        </div>
                      </td>

                      {/* Delete Action */}
                      <td className="px-6 py-4 text-center">
                        <button
                          id={`btn-admin-delete-${signup.id}`}
                          onClick={() => onDeleteSignup(signup.id)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-all cursor-pointer"
                          title="Remove signup"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}

                  {filteredSignups.length === 0 && (
                    <tr>
                      <td colSpan={5} className="text-center py-12 text-slate-400 font-medium text-sm">
                        No registrations found. Register in the form above or click "Add Mock Testers"!
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
