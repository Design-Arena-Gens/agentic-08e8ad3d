'use client';

import { useState, useEffect } from 'react';

interface WeightRecord {
  id: string;
  plateNumber: string;
  yukBilan: number;
  yuksiz: number;
  sofVazin: number;
  date: string;
  summa: number;
}

export default function Home() {
  const [records, setRecords] = useState<WeightRecord[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [darkMode, setDarkMode] = useState(false);
  const [checkNumber, setCheckNumber] = useState(1);
  const [showAlarm, setShowAlarm] = useState(false);

  // Form state
  const [plateNumber, setPlateNumber] = useState('');
  const [yukBilan, setYukBilan] = useState('');
  const [yuksiz, setYuksiz] = useState('');
  const [sofVazin, setSofVazin] = useState('0');
  const [date, setDate] = useState('');
  const [summa, setSumma] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);

  // Auto-calculate net weight
  useEffect(() => {
    const yb = parseFloat(yukBilan) || 0;
    const yz = parseFloat(yuksiz) || 0;
    const calculated = yb - yz;
    setSofVazin(calculated.toFixed(2));
  }, [yukBilan, yuksiz]);

  // Set default date to today
  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    setDate(today);
  }, []);

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('weightRecords');
    const savedCheckNumber = localStorage.getItem('checkNumber');
    if (saved) {
      setRecords(JSON.parse(saved));
    }
    if (savedCheckNumber) {
      setCheckNumber(parseInt(savedCheckNumber));
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    if (records.length > 0) {
      localStorage.setItem('weightRecords', JSON.stringify(records));
    }
  }, [records]);

  useEffect(() => {
    localStorage.setItem('checkNumber', checkNumber.toString());
  }, [checkNumber]);

  const handleAdd = () => {
    if (!plateNumber || !yukBilan || !yuksiz || !summa) {
      triggerAlarm();
      return;
    }

    const newRecord: WeightRecord = {
      id: Date.now().toString(),
      plateNumber,
      yukBilan: parseFloat(yukBilan),
      yuksiz: parseFloat(yuksiz),
      sofVazin: parseFloat(sofVazin),
      date,
      summa: parseFloat(summa),
    };

    setRecords([...records, newRecord]);
    setCheckNumber(checkNumber + 1);
    clearForm();
  };

  const handleEdit = (record: WeightRecord) => {
    setEditingId(record.id);
    setPlateNumber(record.plateNumber);
    setYukBilan(record.yukBilan.toString());
    setYuksiz(record.yuksiz.toString());
    setSofVazin(record.sofVazin.toString());
    setDate(record.date);
    setSumma(record.summa.toString());
  };

  const handleUpdate = () => {
    if (!editingId || !plateNumber || !yukBilan || !yuksiz || !summa) {
      triggerAlarm();
      return;
    }

    setRecords(records.map(r =>
      r.id === editingId
        ? {
            ...r,
            plateNumber,
            yukBilan: parseFloat(yukBilan),
            yuksiz: parseFloat(yuksiz),
            sofVazin: parseFloat(sofVazin),
            date,
            summa: parseFloat(summa),
          }
        : r
    ));
    clearForm();
    setEditingId(null);
  };

  const handleDelete = (id: string) => {
    setRecords(records.filter(r => r.id !== id));
  };

  const clearForm = () => {
    setPlateNumber('');
    setYukBilan('');
    setYuksiz('');
    setSofVazin('0');
    setSumma('');
    const today = new Date().toISOString().split('T')[0];
    setDate(today);
    setEditingId(null);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleReload = () => {
    window.location.reload();
  };

  const triggerAlarm = () => {
    setShowAlarm(true);
    const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBTGH0fPTgjMGHm7A7+OZUA0PVq3m7q9gGQU+ltryxnMlBSuBzvLXijcIF2e37OGVSw0LTqTh7bVjHQc2jdXywXInBSl+zO/cmkELElyo5e2rWBUIQ5zd8r1uIwU1jtTzy3klBSp/0fDckUIKElys5eyoVhUKQ5vb88BxJgUtgsrzz4g1CRZkvOvimE8ODlOq4u+zYhoGPJTY88p0JwUqf8/v3JpBCxFZrOTsrFgVBz+Y2fK+cCUFM4bP88yAMgcfb8Pv4phRDQ1Wq+Pus2IaBjuR1fPGcycFK37K79qYQAoOV6zj7atXFQc9l9ryu3AkBTCDz/PIeiwFI3bF79yVQQsOVarh7K5aFgQ7lNXywW8lBSh+yO7Xljv/DlGn3+yrVhYJPZPU8L1vIwUrfsrtz5U8/xBQp+Hsq1YWCTuR0+68biMFK3/M7s+UPP8RUafi7K1bGAk7kNLuvnEmBSx/z+/QlT3/ElSo4uuuWRgIPJDT77xwJwUtfsnu0JU+/xJTqOLqr1wZCTuP0e+8cSgGLYDM7tGWQf8UV6rj67FfGwk9ktXwv3MqBi+Czu/Um0L/FVap4+mxYBwJPJHT77x1KwYtgM3u0Zk+/xFSqOPqsF0bCTuP0e69cygGLYDN79KZP/8SU6jh6q5aGAc7jdHwu28nBSx/zu/RlT7/EVOo4+utWhkIPJDT77xxJwUsf87u0JQ8/xFSqOPqrlsZCDuP0e+9ciYEKH7J7s+UPP8PUafi7K1bGQk7kNLuvnIoBSyAzu7RlT//E1Wq4+uwYBsJPZHT7712KQYuf9Du0pk//xVWquPqsF8bCT2P0+69dykFLoDO79GZPv8UVKjj67BfGwk9kNPvvXYpBi1/zu7Rmj7/E1So4uqvWxoIPJDT8L1zKQYsf87v0Zk//xNVqePrr10bCDyP0vC8cSgFLIDN7tCUPf8RUqfi66xaGAc7jtDuu3AoBSx/zu/Rmj7/E1Wq4+uvXhoJPZDT8Lx0KQYtgM/v0Zs+/xRWq+Ppsl4cCTuP0e+8dioGL37N79GaPf8TVKjj6a9cGgk8j9Lwu3IpBSyAzO7Qkz3/E1So4uuuWxgIPZDT8Lx0KgYsgc7v0Jk//xNVqeLpr1waCD2Q0++9dykGLX/O7tGZPv8TVanjsWAbCTyP0vC8dSoGLoHO79GaPv8UVqrj6rBfGwk9j9Pwu3YpBSyAzu/Smj//E1Wo4+qvXRsJO4/S8Lt1KQYtf87u0Zk+/xNVqOPqrl0aCDyP0/C7dCkGLYDO79GZP/8TVqvj67BeGwk9kNPwvHYqBi5/z+/Rmj7/E1Wq4+uwXxsJPY/S8Lx1KQYsf87v0Zo+/xNVqOPqsF4bCT2P0vC8dikGLX/O7tGaPv8TVqrj6rBeGwk9j9Lwu3YpBi1/zu7Rmj7/E1aq4+qwXhsJPY/S8Lx2KQYtf87u0Zo+/xNVquPqsF4bCT2P0vC8dikGLX/O7tGaPv8TValj67BeGwk9j9LwvHYpBi1/zu7Rmj7/E1Wq4+qwXhsJPY/S8Lx2KQYtf87u0Zo+/xNVquPqsF4bCT2P0vC8dikGLX/O7tGaPv8TVarj6rBeGwk9j9LwvHYpBi1/zu7Rmj7/E1Wq4+qwXhsJPY/S8Lx2KQYtf87u0Zo+/xNVquPqsF4bCT2P0vC8dikGLX/O7tGaPv8TVal');
    setTimeout(() => setShowAlarm(false), 2000);
  };

  const filteredRecords = records.filter(record =>
    Object.values(record).some(value =>
      value.toString().toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  const highlightText = (text: string) => {
    if (!searchTerm) return text;
    const parts = text.toString().split(new RegExp(`(${searchTerm})`, 'gi'));
    return parts.map((part, i) =>
      part.toLowerCase() === searchTerm.toLowerCase()
        ? <span key={i} className="bg-red-500 text-white">{part}</span>
        : part
    );
  };

  return (
    <div
      className={`min-h-screen ${darkMode ? 'bg-gray-900 text-white' : 'bg-white text-black'}`}
      style={{
        backgroundImage: 'url("https://images.unsplash.com/photo-1589279003535-78d71cd3cd8f?auto=format&fit=crop&w=2000&q=80")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      {/* Overlay */}
      <div className={`min-h-screen ${darkMode ? 'bg-black/70' : 'bg-white/85'} backdrop-blur-sm`}>

        {/* Alarm Modal */}
        {showAlarm && (
          <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/50">
            <div className="bg-red-600 text-white p-8 rounded-lg shadow-2xl animate-pulse">
              <div className="text-4xl font-bold text-center">⚠️ ALARM!</div>
              <div className="text-xl mt-4">Please fill all required fields!</div>
            </div>
          </div>
        )}

        {/* Header */}
        <header className={`${darkMode ? 'bg-gray-800' : 'bg-gradient-to-r from-amber-600 to-orange-500'} shadow-lg print:hidden`}>
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              {/* Logo */}
              <div className="flex items-center space-x-4">
                <div className="text-5xl">🐪</div>
                <div>
                  <h1 className="text-3xl font-bold text-white">Camel Weighbridge</h1>
                  <p className="text-sm text-white/80">Weight Management System</p>
                </div>
              </div>

              {/* Search Bar */}
              <div className="flex items-center space-x-4">
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className={`px-4 py-2 rounded-lg w-80 ${
                    darkMode ? 'bg-gray-700 text-white' : 'bg-white text-gray-800'
                  } border-2 border-white/30 focus:outline-none focus:border-white`}
                />
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className="text-3xl hover:scale-110 transition-transform"
                >
                  {darkMode ? '☀️' : '🌙'}
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="container mx-auto px-4 py-8">

          {/* Check Number Display */}
          <div className={`mb-6 text-center p-4 rounded-lg ${darkMode ? 'bg-gray-800/90' : 'bg-white/90'}`}>
            <div className="text-xl font-bold">Check Number: #{checkNumber.toString().padStart(6, '0')}</div>
          </div>

          {/* Control Buttons */}
          <div className="flex justify-center space-x-4 mb-6 print:hidden">
            <button
              onClick={handlePrint}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-bold"
            >
              🖨️ Print
            </button>
            <button
              onClick={handleReload}
              className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-bold"
            >
              🔄 Reload
            </button>
          </div>

          {/* Data Entry Form */}
          <div className={`mb-8 p-6 rounded-lg shadow-xl ${darkMode ? 'bg-gray-800/90' : 'bg-white/90'} print:hidden`}>
            <h2 className="text-2xl font-bold mb-4">
              {editingId ? '✏️ Edit Record' : '➕ Add New Record'}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-bold mb-2">Plate Number</label>
                <input
                  type="text"
                  value={plateNumber}
                  onChange={(e) => setPlateNumber(e.target.value)}
                  className={`w-full px-4 py-2 rounded-lg ${
                    darkMode ? 'bg-gray-700 text-white' : 'bg-gray-100 text-black'
                  } border-2 focus:outline-none focus:border-orange-500`}
                  placeholder="Enter plate number"
                />
              </div>

              <div>
                <label className="block text-sm font-bold mb-2">Yuk bilan (Kg)</label>
                <input
                  type="number"
                  value={yukBilan}
                  onChange={(e) => setYukBilan(e.target.value)}
                  className={`w-full px-4 py-2 rounded-lg ${
                    darkMode ? 'bg-gray-700 text-white' : 'bg-gray-100 text-black'
                  } border-2 focus:outline-none focus:border-orange-500`}
                  placeholder="Weight with load"
                />
              </div>

              <div>
                <label className="block text-sm font-bold mb-2">Yuksiz (Kg)</label>
                <input
                  type="number"
                  value={yuksiz}
                  onChange={(e) => setYuksiz(e.target.value)}
                  className={`w-full px-4 py-2 rounded-lg ${
                    darkMode ? 'bg-gray-700 text-white' : 'bg-gray-100 text-black'
                  } border-2 focus:outline-none focus:border-orange-500`}
                  placeholder="Empty weight"
                />
              </div>

              <div>
                <label className="block text-sm font-bold mb-2">Sof Vazin (Kg) - Auto</label>
                <input
                  type="number"
                  value={sofVazin}
                  readOnly
                  className={`w-full px-4 py-2 rounded-lg ${
                    darkMode ? 'bg-gray-600 text-white' : 'bg-gray-200 text-black'
                  } border-2 cursor-not-allowed`}
                  placeholder="Net weight (auto)"
                />
              </div>

              <div>
                <label className="block text-sm font-bold mb-2">Date</label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className={`w-full px-4 py-2 rounded-lg ${
                    darkMode ? 'bg-gray-700 text-white' : 'bg-gray-100 text-black'
                  } border-2 focus:outline-none focus:border-orange-500`}
                />
              </div>

              <div>
                <label className="block text-sm font-bold mb-2">Summa</label>
                <input
                  type="number"
                  value={summa}
                  onChange={(e) => setSumma(e.target.value)}
                  className={`w-full px-4 py-2 rounded-lg ${
                    darkMode ? 'bg-gray-700 text-white' : 'bg-gray-100 text-black'
                  } border-2 focus:outline-none focus:border-orange-500`}
                  placeholder="30,000 or 40,000"
                />
              </div>
            </div>

            <div className="flex space-x-4 mt-6">
              {editingId ? (
                <>
                  <button
                    onClick={handleUpdate}
                    className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-bold"
                  >
                    💾 Update
                  </button>
                  <button
                    onClick={clearForm}
                    className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors font-bold"
                  >
                    ❌ Cancel
                  </button>
                </>
              ) : (
                <button
                  onClick={handleAdd}
                  className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-bold"
                >
                  ➕ Add
                </button>
              )}
            </div>
          </div>

          {/* Table */}
          <div className={`rounded-lg shadow-xl overflow-hidden ${darkMode ? 'bg-gray-800/90' : 'bg-white/90'}`}>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className={`${darkMode ? 'bg-gray-700' : 'bg-orange-600'} text-white`}>
                  <tr>
                    <th className="px-4 py-3 text-left font-bold">#</th>
                    <th className="px-4 py-3 text-left font-bold">Plate_Number</th>
                    <th className="px-4 py-3 text-left font-bold">Yuk_bilan</th>
                    <th className="px-4 py-3 text-left font-bold">Yuksiz</th>
                    <th className="px-4 py-3 text-left font-bold">Sof_Vazin</th>
                    <th className="px-4 py-3 text-left font-bold">Sana (Date)</th>
                    <th className="px-4 py-3 text-left font-bold">Price</th>
                    <th className="px-4 py-3 text-left font-bold print:hidden">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRecords.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="text-center py-8 text-gray-500">
                        No records found. Add your first record above.
                      </td>
                    </tr>
                  ) : (
                    filteredRecords.map((record, index) => (
                      <tr
                        key={record.id}
                        className={`border-b ${
                          darkMode
                            ? 'border-gray-700 hover:bg-gray-700/50'
                            : 'border-gray-200 hover:bg-orange-50'
                        } transition-colors`}
                      >
                        <td className="px-4 py-3">{index + 1}</td>
                        <td className="px-4 py-3 font-semibold">{highlightText(record.plateNumber)}</td>
                        <td className="px-4 py-3">{highlightText(record.yukBilan.toString())} kg</td>
                        <td className="px-4 py-3">{highlightText(record.yuksiz.toString())} kg</td>
                        <td className="px-4 py-3 font-bold text-green-600">{highlightText(record.sofVazin.toString())} kg</td>
                        <td className="px-4 py-3">{highlightText(record.date)}</td>
                        <td className="px-4 py-3 font-bold">${highlightText(record.summa.toLocaleString())}</td>
                        <td className="px-4 py-3 print:hidden">
                          <div className="flex space-x-2">
                            <button
                              onClick={() => handleEdit(record)}
                              className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
                            >
                              ✏️ Edit
                            </button>
                            <button
                              onClick={() => handleDelete(record.id)}
                              className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
                            >
                              🗑️ Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Summary */}
          {filteredRecords.length > 0 && (
            <div className={`mt-6 p-6 rounded-lg shadow-xl ${darkMode ? 'bg-gray-800/90' : 'bg-white/90'}`}>
              <h3 className="text-xl font-bold mb-4">Summary</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-blue-100 dark:bg-blue-900 rounded-lg">
                  <div className="text-sm text-gray-600 dark:text-gray-300">Total Records</div>
                  <div className="text-3xl font-bold">{filteredRecords.length}</div>
                </div>
                <div className="p-4 bg-green-100 dark:bg-green-900 rounded-lg">
                  <div className="text-sm text-gray-600 dark:text-gray-300">Total Net Weight</div>
                  <div className="text-3xl font-bold">
                    {filteredRecords.reduce((sum, r) => sum + r.sofVazin, 0).toFixed(2)} kg
                  </div>
                </div>
                <div className="p-4 bg-purple-100 dark:bg-purple-900 rounded-lg">
                  <div className="text-sm text-gray-600 dark:text-gray-300">Total Amount</div>
                  <div className="text-3xl font-bold">
                    ${filteredRecords.reduce((sum, r) => sum + r.summa, 0).toLocaleString()}
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>

        {/* Footer */}
        <footer className={`mt-8 py-4 text-center ${darkMode ? 'bg-gray-800' : 'bg-gradient-to-r from-amber-600 to-orange-500'} text-white print:hidden`}>
          <p>🐪 Camel Weighbridge System © 2025</p>
        </footer>
      </div>

      <style jsx global>{`
        @media print {
          body {
            background: white !important;
          }
          .print\\:hidden {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}
