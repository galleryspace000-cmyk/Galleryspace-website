import React, { useEffect, useState } from 'react';
import { fetchArtworks, fetchArtists, updateArtwork, getImageUrl, API_BASE } from '../../services/api';
import { Search, Filter, Edit2, Trash2, X, Check, Plus, Image as ImageIcon } from 'lucide-react';

const AdminArtworks = () => {
  const [artworks, setArtworks] = useState<any[]>([]);
  const [artists, setArtists] = useState<any[]>([]);
  
  // Filtering states
  const [searchTitle, setSearchTitle] = useState('');
  const [filterArtist, setFilterArtist] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  
  // Form/Edit states
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const initialFormState = {
    title: '', artistId: '', medium: '', dimensions: '', year: new Date().getFullYear(),
    price: 0, description: '', isGalleryCollection: false, isForSale: true
  };
  
  const [formData, setFormData] = useState(initialFormState);
  const [imageFile, setImageFile] = useState<File | null>(null);

  const loadData = () => {
    fetchArtworks().then(setArtworks).catch(console.error);
    fetchArtists().then(setArtists).catch(console.error);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this artwork?')) return;
    try {
      await fetch(`${API_BASE}/artworks/${id}`, { method: 'DELETE' });
      loadData();
    } catch (e) {
      console.error(e);
    }
  };

  const handleEditInit = (art: any) => {
    setIsAdding(false);
    setEditingId(art.id);
    setFormData({
      title: art.title,
      artistId: art.artistId,
      medium: art.medium,
      dimensions: art.dimensions,
      year: art.year,
      price: art.price || 0,
      description: art.description || '',
      isGalleryCollection: art.isGalleryCollection,
      isForSale: art.isForSale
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
    data.append('title', formData.title);
    data.append('artistId', formData.artistId);
    data.append('medium', formData.medium);
    data.append('dimensions', formData.dimensions);
    data.append('year', formData.year.toString());
    data.append('price', formData.price.toString());
    data.append('description', formData.description);
    data.append('isGalleryCollection', String(formData.isGalleryCollection));
    data.append('isForSale', String(formData.isForSale));
    if (imageFile) data.append('image', imageFile);

    try {
      if (editingId) {
        await updateArtwork(editingId, data);
      } else {
        await fetch(`${API_BASE}/artworks`, {
          method: 'POST',
          body: data,
        });
      }
      handleCancelEdit();
      loadData();
    } catch (e) {
      console.error(e);
      alert('Failed to save artwork');
    }
  };

  // Compute filtered artworks
  const filteredArtworks = artworks.filter(art => {
    const matchesTitle = art.title.toLowerCase().includes(searchTitle.toLowerCase());
    const matchesArtist = filterArtist === 'All' || art.artistId === filterArtist;
    
    let matchesStatus = true;
    if (filterStatus === 'Gallery Collection') matchesStatus = art.isGalleryCollection;
    if (filterStatus === 'For Sale') matchesStatus = art.isForSale && !art.isGalleryCollection;
    if (filterStatus === 'Private') matchesStatus = !art.isForSale && !art.isGalleryCollection;

    return matchesTitle && matchesArtist && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold tracking-tight text-neutral-900">Manage Artworks</h1>
        <button 
          onClick={() => { setIsAdding(!isAdding); setEditingId(null); setFormData(initialFormState); setImageFile(null); }} 
          className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-lg hover:bg-neutral-800 transition-colors"
        >
          {isAdding ? <><X size={18} /> Cancel</> : <><Plus size={18} /> Add Artwork</>}
        </button>
      </div>

      {/* Advanced Filters */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-neutral-200">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" size={18}/>
            <input 
              type="text" 
              placeholder="Search by title..." 
              value={searchTitle}
              onChange={(e) => setSearchTitle(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-black focus:border-black outline-none transition-all"
            />
          </div>
          <div className="flex flex-col sm:flex-row gap-4 flex-1">
            <div className="relative flex-1">
              <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" size={18}/>
              <select 
                value={filterArtist}
                onChange={(e) => setFilterArtist(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-black outline-none appearance-none bg-white cursor-pointer"
              >
                <option value="All">All Artists</option>
                {artists.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
              </select>
            </div>
            <div className="relative flex-1">
              <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" size={18}/>
              <select 
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-black outline-none appearance-none bg-white cursor-pointer"
              >
                <option value="All">All Statuses</option>
                <option value="Gallery Collection">Gallery Collection</option>
                <option value="For Sale">For Sale</option>
                <option value="Private">Private</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Form Area */}
      {(isAdding || editingId) && (
        <div className="bg-white p-6 rounded-xl shadow-md border border-neutral-200">
          <div className="flex justify-between items-center mb-6 pb-4 border-b border-neutral-100">
            <h2 className="text-xl font-semibold">{editingId ? 'Edit Artwork' : 'Create New Artwork'}</h2>
            <button onClick={handleCancelEdit} className="text-neutral-500 hover:text-red-500 rounded-full p-1"><X size={20}/></button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div><label className="block text-sm font-medium text-neutral-700 mb-1">Title</label><input required type="text" className="w-full border border-neutral-300 p-2.5 rounded-lg focus:ring-2 focus:ring-black" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} /></div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">Artist</label>
                <select required className="w-full border border-neutral-300 p-2.5 rounded-lg bg-white focus:ring-2 focus:ring-black" value={formData.artistId} onChange={e => setFormData({...formData, artistId: e.target.value})}>
                  <option value="">Select Artist...</option>
                  {artists.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
                </select>
              </div>
              <div><label className="block text-sm font-medium text-neutral-700 mb-1">Medium</label><input required type="text" className="w-full border border-neutral-300 p-2.5 rounded-lg focus:ring-2 focus:ring-black" value={formData.medium} onChange={e => setFormData({...formData, medium: e.target.value})} /></div>
              <div><label className="block text-sm font-medium text-neutral-700 mb-1">Dimensions</label><input required type="text" className="w-full border border-neutral-300 p-2.5 rounded-lg focus:ring-2 focus:ring-black" value={formData.dimensions} onChange={e => setFormData({...formData, dimensions: e.target.value})} placeholder="e.g. 24 x 36 in" /></div>
              <div><label className="block text-sm font-medium text-neutral-700 mb-1">Year</label><input required type="number" className="w-full border border-neutral-300 p-2.5 rounded-lg focus:ring-2 focus:ring-black" value={formData.year} onChange={e => setFormData({...formData, year: parseInt(e.target.value)})} /></div>
              <div><label className="block text-sm font-medium text-neutral-700 mb-1">Price ($)</label><input required type="number" className="w-full border border-neutral-300 p-2.5 rounded-lg focus:ring-2 focus:ring-black" value={formData.price} onChange={e => setFormData({...formData, price: parseInt(e.target.value)})} /></div>
            </div>
            
            <div><label className="block text-sm font-medium text-neutral-700 mb-1">Description</label><textarea required rows={4} className="w-full border border-neutral-300 p-2.5 rounded-lg focus:ring-2 focus:ring-black" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} /></div>
            
            <div className="flex flex-col sm:flex-row gap-6 p-4 bg-neutral-50 rounded-lg border border-neutral-200">
              <label className="flex items-center space-x-3 cursor-pointer">
                <input type="checkbox" className="w-5 h-5 rounded border-gray-300 text-black focus:ring-black" checked={formData.isGalleryCollection} onChange={e => setFormData({...formData, isGalleryCollection: e.target.checked})} />
                <span className="text-sm font-medium">Gallery Collection</span>
              </label>
              <label className="flex items-center space-x-3 cursor-pointer">
                <input type="checkbox" className="w-5 h-5 rounded border-gray-300 text-black focus:ring-black" checked={formData.isForSale} onChange={e => setFormData({...formData, isForSale: e.target.checked})} />
                <span className="text-sm font-medium">For Sale</span>
              </label>
            </div>

            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">Image {editingId && <span className="text-xs text-neutral-400 font-normal">(Leave empty to keep existing)</span>}</label>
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
                <Check size={18}/> {editingId ? 'Update Artwork' : 'Save Artwork'}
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
              <th className="px-6 py-4 text-left text-xs font-semibold text-neutral-500 uppercase tracking-wider">Artwork</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-neutral-500 uppercase tracking-wider">Artist</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-neutral-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-right text-xs font-semibold text-neutral-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-neutral-200">
            {filteredArtworks.map((art: any) => (
              <tr key={art.id} className="hover:bg-neutral-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="h-10 w-10 flex-shrink-0">
                      <img className="h-10 w-10 rounded-md object-cover border border-neutral-200" src={getImageUrl(art.imageUrl)} alt="" />
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-neutral-900">{art.title}</div>
                      <div className="text-sm text-neutral-500">{art.year} &bull; {art.medium}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-600 font-medium">
                  {art.artist?.name}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2.5 py-1 inline-flex text-xs leading-5 font-semibold rounded-full 
                    ${art.isGalleryCollection ? 'bg-purple-100 text-purple-800' : art.isForSale ? 'bg-green-100 text-green-800' : 'bg-neutral-100 text-neutral-800'}`}>
                    {art.isGalleryCollection ? 'Gallery Collection' : art.isForSale ? 'For Sale' : 'Private'}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <div className="flex justify-end gap-3">
                    <button onClick={() => handleEditInit(art)} className="text-blue-600 hover:text-blue-900 bg-blue-50 p-2 rounded-md transition-colors"><Edit2 size={16}/></button>
                    <button onClick={() => handleDelete(art.id)} className="text-red-600 hover:text-red-900 bg-red-50 p-2 rounded-md transition-colors"><Trash2 size={16}/></button>
                  </div>
                </td>
              </tr>
            ))}
            {filteredArtworks.length === 0 && (
              <tr><td colSpan={4} className="px-6 py-12 text-center text-neutral-500">No artworks match your filters.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View (Hidden on Desktop) */}
      <div className="grid grid-cols-1 gap-4 md:hidden">
        {filteredArtworks.map((art: any) => (
          <div key={art.id} className="bg-white p-4 rounded-xl shadow-sm border border-neutral-200 flex space-x-4">
            <img className="h-24 w-24 rounded-lg object-cover border border-neutral-200" src={getImageUrl(art.imageUrl)} alt="" />
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-bold text-neutral-900 line-clamp-1">{art.title}</h3>
                <p className="text-xs text-neutral-500">{art.artist?.name}</p>
                <div className="mt-2">
                  <span className={`px-2 py-0.5 inline-flex text-[10px] leading-4 font-semibold rounded-sm 
                    ${art.isGalleryCollection ? 'bg-purple-100 text-purple-800' : art.isForSale ? 'bg-green-100 text-green-800' : 'bg-neutral-100 text-neutral-800'}`}>
                    {art.isGalleryCollection ? 'Gallery Collection' : art.isForSale ? 'For Sale' : 'Private'}
                  </span>
                </div>
              </div>
              <div className="flex justify-end gap-2 mt-2">
                <button onClick={() => handleEditInit(art)} className="text-blue-600 hover:text-blue-900 bg-blue-50 p-1.5 rounded-md transition-colors"><Edit2 size={14}/></button>
                <button onClick={() => handleDelete(art.id)} className="text-red-600 hover:text-red-900 bg-red-50 p-1.5 rounded-md transition-colors"><Trash2 size={14}/></button>
              </div>
            </div>
          </div>
        ))}
        {filteredArtworks.length === 0 && (
          <div className="text-center py-10 text-neutral-500 bg-white rounded-xl border border-neutral-200">No artworks found.</div>
        )}
      </div>

    </div>
  );
};

export default AdminArtworks;
