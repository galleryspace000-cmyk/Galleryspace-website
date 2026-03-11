import React, { useEffect, useState } from 'react';
import { fetchArtists, updateArtist, getImageUrl, API_BASE } from '../../services/api';
import { Search, Edit2, Trash2, X, Check, Plus, Image as ImageIcon } from 'lucide-react';

const AdminArtists = () => {
  const [artists, setArtists] = useState<any[]>([]);
  
  // Filtering states
  const [searchName, setSearchName] = useState('');
  
  // Form/Edit states
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const initialFormState = { name: '', bio: '' };
  const [formData, setFormData] = useState(initialFormState);
  const [imageFile, setImageFile] = useState<File | null>(null);

  const loadArtists = () => {
    fetchArtists().then(setArtists).catch(console.error);
  };

  useEffect(() => {
    loadArtists();
  }, []);

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this artist?')) return;
    try {
      await fetch(`${API_BASE}/artists/${id}`, { method: 'DELETE' });
      loadArtists();
    } catch (e) {
      console.error(e);
    }
  };

  const handleEditInit = (artist: any) => {
    setIsAdding(false);
    setEditingId(artist.id);
    setFormData({
      name: artist.name,
      bio: artist.bio || ''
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
    data.append('name', formData.name);
    data.append('bio', formData.bio);
    if (imageFile) data.append('image', imageFile);

    try {
      if (editingId) {
        await updateArtist(editingId, data);
      } else {
        await fetch(`${API_BASE}/artists`, {
          method: 'POST',
          body: data,
        });
      }
      handleCancelEdit();
      loadArtists();
    } catch (e) {
      console.error(e);
      alert('Failed to save artist');
    }
  };

  // Compute filtered artists
  const filteredArtists = artists.filter(artist => 
    artist.name.toLowerCase().includes(searchName.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold tracking-tight text-neutral-900">Manage Artists</h1>
        <button 
          onClick={() => { setIsAdding(!isAdding); setEditingId(null); setFormData(initialFormState); setImageFile(null); }} 
          className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-lg hover:bg-neutral-800 transition-colors"
        >
          {isAdding ? <><X size={18} /> Cancel</> : <><Plus size={18} /> Add Artist</>}
        </button>
      </div>

      {/* Advanced Filters */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-neutral-200 w-full md:w-1/2">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" size={18}/>
          <input 
            type="text" 
            placeholder="Search artists by name..." 
            value={searchName}
            onChange={(e) => setSearchName(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-black focus:border-black outline-none transition-all"
          />
        </div>
      </div>

      {/* Form Area */}
      {(isAdding || editingId) && (
        <div className="bg-white p-6 rounded-xl shadow-md border border-neutral-200 max-w-3xl">
          <div className="flex justify-between items-center mb-6 pb-4 border-b border-neutral-100">
            <h2 className="text-xl font-semibold">{editingId ? 'Edit Artist' : 'Create New Artist'}</h2>
            <button onClick={handleCancelEdit} className="text-neutral-500 hover:text-red-500 rounded-full p-1"><X size={20}/></button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">Name</label>
              <input required type="text" className="w-full border border-neutral-300 p-2.5 rounded-lg focus:ring-2 focus:ring-black" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">Bio</label>
              <textarea required rows={5} className="w-full border border-neutral-300 p-2.5 rounded-lg focus:ring-2 focus:ring-black" value={formData.bio} onChange={e => setFormData({...formData, bio: e.target.value})} />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">Profile Image {editingId && <span className="text-xs text-neutral-400 font-normal">(Leave empty to keep existing)</span>}</label>
              <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-neutral-300 border-dashed rounded-lg">
                <div className="space-y-1 text-center">
                  <ImageIcon className="mx-auto h-12 w-12 text-neutral-400" />
                  <div className="flex text-sm text-neutral-600 justify-center">
                    <label className="relative cursor-pointer bg-white rounded-md font-medium text-black hover:text-neutral-700 focus-within:outline-none">
                      <span>Upload a file</span>
                      <input type="file" className="sr-only" required={!editingId} onChange={e => e.target.files && setImageFile(e.target.files[0])} accept="image/*" />
                    </label>
                  </div>
                  <p className="text-xs text-neutral-500">{imageFile ? imageFile.name : 'PNG, JPG, GIF up to 10MB'}</p>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end pt-4">
              <button type="submit" className="flex items-center gap-2 bg-black text-white px-6 py-2.5 rounded-lg font-medium hover:bg-neutral-800 transition-colors">
                <Check size={18}/> {editingId ? 'Update Artist' : 'Save Artist'}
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
              <th className="px-6 py-4 text-left text-xs font-semibold text-neutral-500 uppercase tracking-wider">Artist</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-neutral-500 uppercase tracking-wider">Bio Snippet</th>
              <th className="px-6 py-4 text-right text-xs font-semibold text-neutral-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-neutral-200">
            {filteredArtists.map((artist: any) => (
              <tr key={artist.id} className="hover:bg-neutral-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="h-10 w-10 flex-shrink-0">
                      <img className="h-10 w-10 rounded-full object-cover border border-neutral-200" src={getImageUrl(artist.imageUrl)} alt="" />
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-neutral-900">{artist.name}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-neutral-600 line-clamp-2 max-w-md">{artist.bio}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <div className="flex justify-end gap-3">
                    <button onClick={() => handleEditInit(artist)} className="text-blue-600 hover:text-blue-900 bg-blue-50 p-2 rounded-md transition-colors"><Edit2 size={16}/></button>
                    <button onClick={() => handleDelete(artist.id)} className="text-red-600 hover:text-red-900 bg-red-50 p-2 rounded-md transition-colors"><Trash2 size={16}/></button>
                  </div>
                </td>
              </tr>
            ))}
            {filteredArtists.length === 0 && (
              <tr><td colSpan={3} className="px-6 py-12 text-center text-neutral-500">No artists match your search.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View (Hidden on Desktop) */}
      <div className="grid grid-cols-1 gap-4 md:hidden">
        {filteredArtists.map((artist: any) => (
          <div key={artist.id} className="bg-white p-4 rounded-xl shadow-sm border border-neutral-200 flex items-center space-x-4">
            <img className="h-16 w-16 rounded-full object-cover border border-neutral-200" src={getImageUrl(artist.imageUrl)} alt="" />
            <div className="flex-1">
              <h3 className="text-sm font-bold text-neutral-900">{artist.name}</h3>
              <div className="flex gap-2 mt-3">
                <button onClick={() => handleEditInit(artist)} className="flex-1 flex justify-center items-center gap-1 text-blue-600 bg-blue-50 py-1.5 rounded-md text-xs font-medium"><Edit2 size={12}/> Edit</button>
                <button onClick={() => handleDelete(artist.id)} className="flex-1 flex justify-center items-center gap-1 text-red-600 bg-red-50 py-1.5 rounded-md text-xs font-medium"><Trash2 size={12}/> Delete</button>
              </div>
            </div>
          </div>
        ))}
        {filteredArtists.length === 0 && (
          <div className="text-center py-10 text-neutral-500 bg-white rounded-xl border border-neutral-200">No artists found.</div>
        )}
      </div>

    </div>
  );
};

export default AdminArtists;
