import React, { useEffect, useState } from 'react';
import { fetchQuotes } from '../../services/api';

const AdminQuotes = () => {
  const [quotes, setQuotes] = useState<any[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [newQuote, setNewQuote] = useState({ artist: '', line: '' });

  const loadQuotes = () => {
    fetchQuotes().then(setQuotes).catch(console.error);
  };

  useEffect(() => {
    loadQuotes();
  }, []);

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this quote?')) return;
    try {
      await fetch(`http://localhost:5000/api/quotes/${id}`, { method: 'DELETE' });
      loadQuotes();
    } catch (e) {
      console.error(e);
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch('http://localhost:5000/api/quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ artistName: newQuote.artist, line: newQuote.line }),
      });
      setIsAdding(false);
      setNewQuote({ artist: '', line: '' });
      loadQuotes();
    } catch (e) {
      console.error(e);
      alert('Failed to create quote');
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Manage Quotes</h1>
        <button onClick={() => setIsAdding(!isAdding)} className="bg-black text-white px-4 py-2 rounded">
          {isAdding ? 'Cancel' : 'Add Quote'}
        </button>
      </div>

      {isAdding && (
        <form onSubmit={handleCreate} className="bg-white p-6 rounded shadow mb-6 space-y-4 max-w-2xl">
          <div><label className="block text-sm font-medium">Artist Name</label><input required type="text" className="w-full border p-2 rounded" value={newQuote.artist} onChange={e => setNewQuote({...newQuote, artist: e.target.value})} /></div>
          <div><label className="block text-sm font-medium">Quote Line</label><textarea required className="w-full border p-2 rounded" value={newQuote.line} onChange={e => setNewQuote({...newQuote, line: e.target.value})} /></div>
          <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded">Save Quote</button>
        </form>
      )}

      <div className="bg-white rounded shadow overlow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Artist Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Quote Line</th>
              <th className="px-6 py-3"></th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {quotes.map((quote: any) => (
              <tr key={quote.id}>
                <td className="px-6 py-4 whitespace-nowrap truncate max-w-xs">{quote.artist}</td>
                <td className="px-6 py-4 whitespace-nowrap truncate max-w-md">{quote.line}</td>
                <td className="px-6 py-4 text-right text-sm font-medium">
                  <button onClick={() => handleDelete(quote.id)} className="text-red-600 hover:text-red-900 mx-2">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminQuotes;
