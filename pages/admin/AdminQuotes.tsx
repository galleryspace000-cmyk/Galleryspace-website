import React, { useEffect, useState } from 'react';
import { fetchQuotes, updateQuote, getImageUrl, API_BASE } from '../../services/api';
import { Edit2, Trash2, X, Check, Plus, Image as ImageIcon } from 'lucide-react';

const AdminQuotes = () => {
  const [quotes, setQuotes] = useState<any[]>([]);
  
  // Form/Edit states
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const initialFormState = { artist: '', line: '' };
  const [formData, setFormData] = useState(initialFormState);
  const [imageFile, setImageFile] = useState<File | null>(null);

  const loadQuotes = () => {
    fetchQuotes().then(setQuotes).catch(console.error);
  };

  useEffect(() => {
    loadQuotes();
  }, []);

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this quote?')) return;
    try {
      await fetch(`${API_BASE}/quotes/${id}`, { method: 'DELETE' });
      loadQuotes();
    } catch (e) {
      console.error(e);
    }
  };

  const handleEditInit = (quote: any) => {
    setIsAdding(false);
    setEditingId(quote.id);
    setFormData({
      artist: quote.artist,
      line: quote.line
    });
    setImageFile(null);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setIsAdding(false);
    setFormData(initialFormState);
    setImageFile(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const data = new FormData();
    data.append('artist', formData.artist);
    data.append('line', formData.line);
    if (imageFile) data.append('image', imageFile);

    try {
      if (editingId) {
        // Since quotes uses FormData on the backend as well (assuming it has an image upload), 
        // we use standard fetch instead of the JSON-based updateQuote helper if image is involved.
        await fetch(`${API_BASE}/quotes/${editingId}`, {
          method: 'PUT',
          body: data,
        });
      } else {
        await fetch(`${API_BASE}/quotes`, {
          method: 'POST',
          body: data,
        });
      }
      handleCancelEdit();
      loadQuotes();
    } catch (e) {
      console.error(e);
      alert('Failed to save quote');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold tracking-tight text-neutral-900">Manage Quotes</h1>
        <button 
          onClick={() => { setIsAdding(!isAdding); setEditingId(null); setFormData(initialFormState); setImageFile(null); }} 
          className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-lg hover:bg-neutral-800 transition-colors"
        >
          {isAdding ? <><X size={18} /> Cancel</> : <><Plus size={18} /> Add Quote</>}
        </button>
      </div>

      {/* Form Area */}
      {(isAdding || editingId) && (
        <div className="bg-white p-6 rounded-xl shadow-md border border-neutral-200 max-w-2xl">
          <div className="flex justify-between items-center mb-6 pb-4 border-b border-neutral-100">
            <h2 className="text-xl font-semibold">{editingId ? 'Edit Quote' : 'Create New Quote'}</h2>
            <button onClick={handleCancelEdit} className="text-neutral-500 hover:text-red-500 rounded-full p-1"><X size={20}/></button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">Artist Name</label>
              <input required maxLength={5000} type="text" className="w-full border border-neutral-300 p-2.5 rounded-lg focus:ring-2 focus:ring-black" value={formData.artist} onChange={e => setFormData({...formData, artist: e.target.value})} />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">Quote Line</label>
              <textarea required maxLength={10000} rows={4} className="w-full border border-neutral-300 p-2.5 rounded-lg focus:ring-2 focus:ring-black" value={formData.line} onChange={e => setFormData({...formData, line: e.target.value})} />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">Background Image {editingId && <span className="text-xs text-neutral-400 font-normal">(Leave empty to keep existing)</span>}</label>
              <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-neutral-300 border-dashed rounded-lg">
                <div className="space-y-1 text-center">
                  <ImageIcon className="mx-auto h-12 w-12 text-neutral-400" />
                  <div className="flex text-sm text-neutral-600 justify-center">
                    <label className="relative cursor-pointer bg-white rounded-md font-medium text-black hover:text-neutral-700 focus-within:outline-none">
                      <span>Upload a file</span>
                      <input type="file" className="sr-only" required={!editingId} onChange={e => e.target.files && setImageFile(e.target.files[0])} accept="image/*" />
                    </label>
                  </div>
                  <p className="text-xs text-neutral-500">{imageFile ? imageFile.name : 'PNG, JPG, GIF'}</p>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end pt-4">
              <button type="submit" className="flex items-center gap-2 bg-black text-white px-6 py-2.5 rounded-lg font-medium hover:bg-neutral-800 transition-colors">
                <Check size={18}/> {editingId ? 'Update Quote' : 'Save Quote'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Desktop Table View (Hidden on Mobile) */}
      <div className="hidden md:block bg-white rounded-xl shadow-sm border border-neutral-200 overflow-hidden">
        <table className="min-w-full divide-y divide-neutral-200">
          <thead className="bg-neutral-50">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-semibold text-neutral-500 uppercase tracking-wider">Image</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-neutral-500 uppercase tracking-wider">Artist</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-neutral-500 uppercase tracking-wider">Quote</th>
              <th className="px-6 py-4 text-right text-xs font-semibold text-neutral-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-neutral-200">
            {quotes.map((quote: any) => (
              <tr key={quote.id} className="hover:bg-neutral-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap">
                   {quote.imageUrl ? (
                     <img src={getImageUrl(quote.imageUrl)} alt="" className="h-10 w-16 rounded object-cover border border-neutral-200" />
                   ) : (
                     <div className="h-10 w-16 bg-neutral-100 rounded border border-neutral-200 flex items-center justify-center text-xs text-neutral-400">None</div>
                   )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-neutral-900">{quote.artist}</td>
                <td className="px-6 py-4">
                  <div className="text-sm text-neutral-600 italic line-clamp-2 max-w-lg">"{quote.line}"</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <div className="flex justify-end gap-3">
                    <button onClick={() => handleEditInit(quote)} className="text-blue-600 hover:text-blue-900 bg-blue-50 p-2 rounded-md transition-colors"><Edit2 size={16}/></button>
                    <button onClick={() => handleDelete(quote.id)} className="text-red-600 hover:text-red-900 bg-red-50 p-2 rounded-md transition-colors"><Trash2 size={16}/></button>
                  </div>
                </td>
              </tr>
            ))}
            {quotes.length === 0 && (
              <tr><td colSpan={4} className="px-6 py-12 text-center text-neutral-500">No quotes exist yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View (Hidden on Desktop) */}
      <div className="grid grid-cols-1 gap-4 md:hidden">
        {quotes.map((quote: any) => (
          <div key={quote.id} className="bg-white p-4 rounded-xl shadow-sm border border-neutral-200 flex flex-col space-y-4">
            {quote.imageUrl && (
                <img className="h-24 w-full rounded-lg object-cover border border-neutral-200" src={getImageUrl(quote.imageUrl)} alt="" />
            )}
            <div>
                <h3 className="text-sm font-bold text-neutral-900">{quote.artist}</h3>
                <p className="text-sm text-neutral-600 italic mt-2">"{quote.line}"</p>
            </div>
            
            <div className="flex gap-2 pt-2 border-t border-neutral-100">
              <button onClick={() => handleEditInit(quote)} className="flex-1 flex justify-center items-center gap-1 text-blue-600 bg-blue-50 py-2 rounded-md text-xs font-medium"><Edit2 size={14}/> Edit</button>
              <button onClick={() => handleDelete(quote.id)} className="flex-1 flex justify-center items-center gap-1 text-red-600 bg-red-50 py-2 rounded-md text-xs font-medium"><Trash2 size={14}/> Delete</button>
            </div>
          </div>
        ))}
        {quotes.length === 0 && (
          <div className="text-center py-10 text-neutral-500 bg-white rounded-xl border border-neutral-200">No quotes found.</div>
        )}
      </div>

    </div>
  );
};

export default AdminQuotes;
