import React, { useEffect, useState } from 'react';
import { fetchExhibitions, updateExhibition, getImageUrl, API_BASE } from '../../services/api';
import { Search, Filter, Edit2, Trash2, X, Check, Plus, Image as ImageIcon } from 'lucide-react';

const AdminExhibitions = () => {
  const [exhibitions, setExhibitions] = useState<any[]>([]);
  
  // Filtering states
  const [searchTitle, setSearchTitle] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  
  // Form/Edit states
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const initialFormState = {
    title: '', startDate: '', endDate: '', description: '', location: '', curatorNotes: ''
  };
  const [formData, setFormData] = useState(initialFormState);
  
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [detailFile, setDetailFile] = useState<File | null>(null);

  const loadExhibs = () => {
    fetchExhibitions().then(setExhibitions).catch(console.error);
  };

  useEffect(() => {
    loadExhibs();
  }, []);

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this exhibition?')) return;
    try {
      await fetch(`${API_BASE}/exhibitions/${id}`, { method: 'DELETE' });
      loadExhibs();
    } catch (e) {
      console.error(e);
    }
  };

  const handleEditInit = (ex: any) => {
    setIsAdding(false);
    setEditingId(ex.id);
    setFormData({
      title: ex.title,
      startDate: new Date(ex.startDate).toISOString().split('T')[0], // Format for date input
      endDate: new Date(ex.endDate).toISOString().split('T')[0],
      description: ex.description || '',
      location: ex.location || '',
      curatorNotes: ex.curatorNotes || ''
    });
    setImageFile(null);
    setDetailFile(null);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setIsAdding(false);
    setFormData(initialFormState);
    setImageFile(null);
    setDetailFile(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const data = new FormData();
    data.append('title', formData.title);
    data.append('startDate', new Date(formData.startDate).toISOString());
    data.append('endDate', new Date(formData.endDate).toISOString());
    data.append('description', formData.description);
    data.append('location', formData.location);
    data.append('curatorNotes', formData.curatorNotes);
    if (imageFile) data.append('coverImage', imageFile);
    if (detailFile) data.append('detailImage', detailFile);

    try {
      if (editingId) {
        await updateExhibition(editingId, data);
      } else {
        await fetch(`${API_BASE}/exhibitions`, {
          method: 'POST',
          body: data,
        });
      }
      handleCancelEdit();
      loadExhibs();
    } catch (e) {
      console.error(e);
      alert('Failed to save exhibition');
    }
  };

  // Compute filtered exhibitions
  const filteredExhibitions = exhibitions.filter(ex => {
    const matchesTitle = ex.title.toLowerCase().includes(searchTitle.toLowerCase());
    const matchesStatus = filterStatus === 'All' || ex.status === filterStatus.toLowerCase();
    
    return matchesTitle && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold tracking-tight text-neutral-900">Manage Exhibitions</h1>
        <button 
          onClick={() => { setIsAdding(!isAdding); setEditingId(null); setFormData(initialFormState); setImageFile(null); setDetailFile(null); }} 
          className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-lg hover:bg-neutral-800 transition-colors"
        >
          {isAdding ? <><X size={18} /> Cancel</> : <><Plus size={18} /> Add Exhibition</>}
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
          <div className="flex-1 relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" size={18}/>
            <select 
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-black outline-none appearance-none bg-white cursor-pointer"
            >
              <option value="All">All Statuses</option>
              <option value="Upcoming">Upcoming</option>
              <option value="Ongoing">Ongoing</option>
              <option value="Past">Past</option>
            </select>
          </div>
        </div>
      </div>

      {/* Form Area */}
      {(isAdding || editingId) && (
        <div className="bg-white p-6 rounded-xl shadow-md border border-neutral-200">
          <div className="flex justify-between items-center mb-6 pb-4 border-b border-neutral-100">
            <h2 className="text-xl font-semibold">{editingId ? 'Edit Exhibition' : 'Create New Exhibition'}</h2>
            <button onClick={handleCancelEdit} className="text-neutral-500 hover:text-red-500 rounded-full p-1"><X size={20}/></button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-neutral-700 mb-1">Title</label>
                <input required type="text" className="w-full border border-neutral-300 p-2.5 rounded-lg focus:ring-2 focus:ring-black" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
              </div>
              
              <div><label className="block text-sm font-medium text-neutral-700 mb-1">Start Date</label><input required type="date" className="w-full border border-neutral-300 p-2.5 rounded-lg bg-white focus:ring-2 focus:ring-black" value={formData.startDate} onChange={e => setFormData({...formData, startDate: e.target.value})} /></div>
              <div><label className="block text-sm font-medium text-neutral-700 mb-1">End Date</label><input required type="date" className="w-full border border-neutral-300 p-2.5 rounded-lg bg-white focus:ring-2 focus:ring-black" value={formData.endDate} onChange={e => setFormData({...formData, endDate: e.target.value})} /></div>
              
              <div className="md:col-span-2"><label className="block text-sm font-medium text-neutral-700 mb-1">Location</label><input required type="text" className="w-full border border-neutral-300 p-2.5 rounded-lg focus:ring-2 focus:ring-black" value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} /></div>
              
              <div className="md:col-span-2"><label className="block text-sm font-medium text-neutral-700 mb-1">Description</label><textarea required rows={4} className="w-full border border-neutral-300 p-2.5 rounded-lg focus:ring-2 focus:ring-black" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} /></div>
              
              <div className="md:col-span-2"><label className="block text-sm font-medium text-neutral-700 mb-1">Curator Notes</label><textarea rows={3} className="w-full border border-neutral-300 p-2.5 rounded-lg focus:ring-2 focus:ring-black" value={formData.curatorNotes} onChange={e => setFormData({...formData, curatorNotes: e.target.value})} /></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">Cover Image {editingId && <span className="text-xs text-neutral-400 font-normal">(Leave empty to keep existing)</span>}</label>
                <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-neutral-300 border-dashed rounded-lg">
                  <div className="space-y-1 text-center">
                    <ImageIcon className="mx-auto h-12 w-12 text-neutral-400" />
                    <div className="flex text-sm text-neutral-600 justify-center">
                      <label className="relative cursor-pointer bg-white rounded-md font-medium text-black hover:text-neutral-700 focus-within:outline-none">
                        <span>Upload cover file</span>
                        <input type="file" className="sr-only" required={!editingId} onChange={e => e.target.files && setImageFile(e.target.files[0])} accept="image/*" />
                      </label>
                    </div>
                    <p className="text-xs text-neutral-500">{imageFile ? imageFile.name : 'PNG, JPG, GIF'}</p>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">Detail/Background Image {editingId && <span className="text-xs text-neutral-400 font-normal">(Leave empty to keep existing)</span>}</label>
                <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-neutral-300 border-dashed rounded-lg">
                  <div className="space-y-1 text-center">
                    <ImageIcon className="mx-auto h-12 w-12 text-neutral-400" />
                    <div className="flex text-sm text-neutral-600 justify-center">
                      <label className="relative cursor-pointer bg-white rounded-md font-medium text-black hover:text-neutral-700 focus-within:outline-none">
                        <span>Upload detail file</span>
                        <input type="file" className="sr-only" onChange={e => e.target.files && setDetailFile(e.target.files[0])} accept="image/*" />
                      </label>
                    </div>
                    <p className="text-xs text-neutral-500">{detailFile ? detailFile.name : 'PNG, JPG, GIF'}</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end pt-4">
              <button type="submit" className="flex items-center gap-2 bg-black text-white px-6 py-2.5 rounded-lg font-medium hover:bg-neutral-800 transition-colors">
                <Check size={18}/> {editingId ? 'Update Exhibition' : 'Save Exhibition'}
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
              <th className="px-6 py-4 text-left text-xs font-semibold text-neutral-500 uppercase tracking-wider">Exhibition</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-neutral-500 uppercase tracking-wider">Dates</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-neutral-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-right text-xs font-semibold text-neutral-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-neutral-200">
            {filteredExhibitions.map((ex: any) => (
              <tr key={ex.id} className="hover:bg-neutral-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="h-10 w-16 flex-shrink-0">
                      <img className="h-10 w-16 rounded-md object-cover border border-neutral-200" src={getImageUrl(ex.coverImage)} alt="" />
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-neutral-900">{ex.title}</div>
                      <div className="text-sm text-neutral-500">{ex.location}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-600">
                  {new Date(ex.startDate).toLocaleDateString()} - <br/>{new Date(ex.endDate).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2.5 py-1 inline-flex text-xs leading-5 font-semibold rounded-full 
                    ${ex.status === 'upcoming' ? 'bg-blue-100 text-blue-800' : ex.status === 'ongoing' ? 'bg-green-100 text-green-800' : 'bg-neutral-100 text-neutral-800'}`}>
                    {ex.status.toUpperCase()}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <div className="flex justify-end gap-3">
                    <button onClick={() => handleEditInit(ex)} className="text-blue-600 hover:text-blue-900 bg-blue-50 p-2 rounded-md transition-colors"><Edit2 size={16}/></button>
                    <button onClick={() => handleDelete(ex.id)} className="text-red-600 hover:text-red-900 bg-red-50 p-2 rounded-md transition-colors"><Trash2 size={16}/></button>
                  </div>
                </td>
              </tr>
            ))}
            {filteredExhibitions.length === 0 && (
              <tr><td colSpan={4} className="px-6 py-12 text-center text-neutral-500">No exhibitions match your filters.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View (Hidden on Desktop) */}
      <div className="grid grid-cols-1 gap-4 md:hidden">
        {filteredExhibitions.map((ex: any) => (
          <div key={ex.id} className="bg-white p-4 rounded-xl shadow-sm border border-neutral-200 flex flex-col space-y-3">
            <div className="flex space-x-4">
                <img className="h-20 w-24 rounded-lg object-cover border border-neutral-200" src={getImageUrl(ex.coverImage)} alt="" />
                <div className="flex-1">
                    <h3 className="text-sm font-bold text-neutral-900 line-clamp-2">{ex.title}</h3>
                    <p className="text-xs text-neutral-500 mt-1">{new Date(ex.startDate).toLocaleDateString()} - {new Date(ex.endDate).toLocaleDateString()}</p>
                    <div className="mt-2">
                        <span className={`px-2 py-0.5 inline-flex text-[10px] leading-4 font-semibold rounded-sm 
                            ${ex.status === 'upcoming' ? 'bg-blue-100 text-blue-800' : ex.status === 'ongoing' ? 'bg-green-100 text-green-800' : 'bg-neutral-100 text-neutral-800'}`}>
                            {ex.status.toUpperCase()}
                        </span>
                    </div>
                </div>
            </div>
            <div className="flex gap-2 pt-2 border-t border-neutral-100">
              <button onClick={() => handleEditInit(ex)} className="flex-1 flex justify-center items-center gap-1 text-blue-600 bg-blue-50 py-2 rounded-md text-xs font-medium"><Edit2 size={14}/> Edit</button>
              <button onClick={() => handleDelete(ex.id)} className="flex-1 flex justify-center items-center gap-1 text-red-600 bg-red-50 py-2 rounded-md text-xs font-medium"><Trash2 size={14}/> Delete</button>
            </div>
          </div>
        ))}
        {filteredExhibitions.length === 0 && (
          <div className="text-center py-10 text-neutral-500 bg-white rounded-xl border border-neutral-200">No exhibitions found.</div>
        )}
      </div>

    </div>
  );
};

export default AdminExhibitions;
