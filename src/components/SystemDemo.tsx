import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'motion/react';
import { 
  LayoutDashboard, 
  Database, 
  FileDown, 
  Plus, 
  Search, 
  Filter, 
  Monitor, 
  Printer, 
  Network, 
  Cpu,
  LogOut,
  User,
  ShieldCheck,
  Download,
  Trash2,
  Edit
} from 'lucide-react';
import { Equipment } from '../types';
import jsPDF from 'jspdf';
import Papa from 'papaparse';

const INITIAL_DATA: Equipment[] = [
  { id: '1', name: 'Рабочая станция HP Z2', inventoryNumber: 'INV-001', category: 'Computer', status: 'In Use', location: 'Каб. 204', responsible: 'Иванов А.А.' },
  { id: '2', name: 'Принтер Canon LBP6030', inventoryNumber: 'INV-002', category: 'Printer', status: 'In Use', location: 'Бухгалтерия', responsible: 'Петрова С.В.' },
  { id: '3', name: 'Коммутатор Cisco 2960', inventoryNumber: 'INV-003', category: 'Network', status: 'In Use', location: 'Серверная', responsible: 'Сидоров К.М.' },
  { id: '4', name: 'Ноутбук Lenovo ThinkPad', inventoryNumber: 'INV-004', category: 'Computer', status: 'Repair', location: 'ИТ-отдел', responsible: 'Конопатов Д.А.' },
  { id: '5', name: 'Монитор Dell 24"', inventoryNumber: 'INV-005', category: 'Peripheral', status: 'Storage', location: 'Склад', responsible: 'Завхоз' },
];

export default function SystemDemo() {
  const [equipment, setEquipment] = useState<Equipment[]>(() => {
    try {
      const saved = localStorage.getItem('ais_equipment');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (error) {
      console.error('Error loading equipment from localStorage:', error);
    }
    return INITIAL_DATA;
  });
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<string>('All');
  const [userRole, setUserRole] = useState<'Admin' | 'User'>('Admin');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    localStorage.setItem('ais_equipment', JSON.stringify(equipment));
  }, [equipment]);

  const stats = useMemo(() => ({
    total: equipment.length,
    inUse: equipment.filter(e => e.status === 'In Use').length,
    repair: equipment.filter(e => e.status === 'Repair').length,
    storage: equipment.filter(e => e.status === 'Storage').length,
  }), [equipment]);

  const filteredEquipment = useMemo(() => {
    return equipment.filter(e => {
      const matchesSearch = e.name.toLowerCase().includes(search.toLowerCase()) || 
                           e.inventoryNumber.toLowerCase().includes(search.toLowerCase()) ||
                           e.responsible.toLowerCase().includes(search.toLowerCase());
      const matchesFilter = filter === 'All' || e.category === filter;
      return matchesSearch && matchesFilter;
    });
  }, [equipment, search, filter]);

  const exportPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text('Реестр оборудования АППК', 14, 22);
    doc.setFontSize(11);
    doc.text(`Дата выгрузки: ${new Date().toLocaleDateString()}`, 14, 30);
    
    let y = 40;
    filteredEquipment.forEach((e, i) => {
      doc.text(`${i + 1}. ${e.name} (${e.inventoryNumber}) - ${e.location}`, 14, y);
      y += 7;
    });
    doc.save('inventory_report.pdf');
  };

  const exportCSV = () => {
    const csv = Papa.unparse(filteredEquipment);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.setAttribute('download', 'inventory_export.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-slate-900 p-8 rounded-2xl border border-slate-800 w-full max-w-md shadow-2xl"
        >
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-blue-500/10 rounded-full text-blue-500">
              <ShieldCheck size={48} />
            </div>
          </div>
          <h1 className="text-2xl font-bold text-center mb-2">АИС Учет техники</h1>
          <p className="text-slate-400 text-center mb-8">Вход в систему</p>
          
          <div className="space-y-4">
            <button 
              onClick={() => { setUserRole('Admin'); setIsLoggedIn(true); }}
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 rounded-xl font-semibold transition-all flex items-center justify-center space-x-2"
            >
              <ShieldCheck size={20} />
              <span>Войти как Администратор</span>
            </button>
            <button 
              onClick={() => { setUserRole('User'); setIsLoggedIn(true); }}
              className="w-full py-3 bg-slate-800 hover:bg-slate-700 rounded-xl font-semibold transition-all flex items-center justify-center space-x-2"
            >
              <User size={20} />
              <span>Войти как Пользователь</span>
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-slate-900 border-r border-slate-800 p-6 flex flex-col">
        <div className="flex items-center space-x-3 mb-10">
          <div className="p-2 bg-blue-600 rounded-lg">
            <Monitor size={24} className="text-white" />
          </div>
          <span className="font-bold text-lg tracking-tight">АИС Учет</span>
        </div>

        <nav className="flex-1 space-y-2">
          <button className="w-full flex items-center space-x-3 p-3 rounded-xl bg-blue-600/10 text-blue-400 font-medium">
            <LayoutDashboard size={20} />
            <span>Дашборд</span>
          </button>
          <button className="w-full flex items-center space-x-3 p-3 rounded-xl hover:bg-slate-800 text-slate-400 hover:text-white transition-colors">
            <Database size={20} />
            <span>Реестр</span>
          </button>
          <button className="w-full flex items-center space-x-3 p-3 rounded-xl hover:bg-slate-800 text-slate-400 hover:text-white transition-colors">
            <FileDown size={20} />
            <span>Отчеты</span>
          </button>
        </nav>

        <div className="pt-6 border-t border-slate-800 mt-6">
          <div className="flex items-center space-x-3 mb-4 p-2">
            <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-blue-400">
              {userRole === 'Admin' ? <ShieldCheck size={20} /> : <User size={20} />}
            </div>
            <div>
              <p className="text-sm font-bold">{userRole === 'Admin' ? 'Админ' : 'Сотрудник'}</p>
              <p className="text-xs text-slate-500">АППК Колледж</p>
            </div>
          </div>
          <button 
            onClick={() => setIsLoggedIn(false)}
            className="w-full flex items-center space-x-3 p-3 rounded-xl hover:bg-red-500/10 text-slate-400 hover:text-red-400 transition-colors"
          >
            <LogOut size={20} />
            <span>Выход</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto">
        <header className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Панель управления</h1>
            <p className="text-slate-400">Добро пожаловать в систему учета техники АППК</p>
          </div>
          {userRole === 'Admin' && (
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-bold flex items-center justify-center space-x-2 transition-all shadow-lg shadow-blue-900/20">
              <Plus size={20} />
              <span>Добавить технику</span>
            </button>
          )}
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {[
            { label: 'Всего единиц', value: stats.total, icon: Database, color: 'blue' },
            { label: 'В работе', value: stats.inUse, icon: Monitor, color: 'green' },
            { label: 'В ремонте', value: stats.repair, icon: Cpu, color: 'amber' },
            { label: 'На складе', value: stats.storage, icon: Printer, color: 'slate' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-sm"
            >
              <div className={`p-3 rounded-xl bg-${stat.color}-500/10 text-${stat.color}-500 w-fit mb-4`}>
                <stat.icon size={24} />
              </div>
              <p className="text-slate-400 text-sm font-medium mb-1">{stat.label}</p>
              <p className="text-3xl font-bold text-white">{stat.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Registry Section */}
        <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden">
          <div className="p-6 border-b border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center space-x-4 flex-1">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <input 
                  type="text" 
                  placeholder="Поиск по названию, инв. номеру..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                />
              </div>
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <select 
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className="bg-slate-950 border border-slate-800 rounded-xl py-2.5 pl-10 pr-8 focus:outline-none focus:ring-2 focus:ring-blue-500/50 appearance-none transition-all"
                >
                  <option value="All">Все категории</option>
                  <option value="Computer">Компьютеры</option>
                  <option value="Printer">Принтеры</option>
                  <option value="Network">Сетевое</option>
                  <option value="Peripheral">Периферия</option>
                </select>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <button 
                onClick={exportPDF}
                className="p-2.5 bg-slate-800 hover:bg-slate-700 rounded-xl text-slate-300 transition-colors"
                title="Экспорт PDF"
              >
                <Download size={20} />
              </button>
              <button 
                onClick={exportCSV}
                className="p-2.5 bg-slate-800 hover:bg-slate-700 rounded-xl text-slate-300 transition-colors"
                title="Экспорт CSV"
              >
                <FileDown size={20} />
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-950/50 text-slate-400 text-xs uppercase tracking-wider">
                  <th className="px-6 py-4 font-semibold">Наименование</th>
                  <th className="px-6 py-4 font-semibold">Инв. номер</th>
                  <th className="px-6 py-4 font-semibold">Категория</th>
                  <th className="px-6 py-4 font-semibold">Статус</th>
                  <th className="px-6 py-4 font-semibold">Местоположение</th>
                  <th className="px-6 py-4 font-semibold">Ответственный</th>
                  {userRole === 'Admin' && <th className="px-6 py-4 font-semibold text-right">Действия</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {filteredEquipment.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-800/30 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="font-medium text-white">{item.name}</div>
                    </td>
                    <td className="px-6 py-4 text-sm font-mono text-slate-400">{item.inventoryNumber}</td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-slate-300">{item.category}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                        item.status === 'In Use' ? 'bg-green-500/10 text-green-500' :
                        item.status === 'Repair' ? 'bg-amber-500/10 text-amber-500' :
                        'bg-slate-500/10 text-slate-400'
                      }`}>
                        {item.status === 'In Use' ? 'В работе' : item.status === 'Repair' ? 'Ремонт' : 'Склад'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-300">{item.location}</td>
                    <td className="px-6 py-4 text-sm text-slate-300">{item.responsible}</td>
                    {userRole === 'Admin' && (
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button className="p-1.5 hover:bg-blue-500/20 text-blue-400 rounded-lg transition-colors">
                            <Edit size={16} />
                          </button>
                          <button className="p-1.5 hover:bg-red-500/20 text-red-400 rounded-lg transition-colors">
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {filteredEquipment.length === 0 && (
            <div className="p-20 text-center">
              <div className="inline-flex p-6 bg-slate-950 rounded-full text-slate-700 mb-4">
                <Search size={48} />
              </div>
              <p className="text-slate-500 font-medium">Ничего не найдено по вашему запросу</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
