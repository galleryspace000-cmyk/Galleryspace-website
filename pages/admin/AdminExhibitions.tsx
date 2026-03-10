import React, { useEffect, useState } from 'react';
import { fetchExhibitions } from '../../services/api';

const AdminExhibitions = () => {
  const [exhibitions, setExhibitions] = useState<any[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [newExhib, setNewExhib] = useState({
    title: '', startDate: '', endDate: '', description: '', location: '', curatorNotes: ''
  });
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
      await fetch(`http://localhost:5000/api/exhibitions/${id}`, { method: 'DELETE' });
      loadExhibs();
    } catch (e) {
      console.error(e);
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('title', newExhib.title);
    formData.append('startDate', new Date(newExhib.startDate).toISOString());
    formData.append('endDate', new Date(newExhib.endDate).toISOString());
    formData.append('description', newExhib.description);
    formData.append('location', newExhib.location);
    formData.append('curatorNotes', newExhib.curatorNotes);
    if (imageFile) formData.append('coverImage', imageFile);
    if (detailFile) formData.append('detailImage', detailFile);

    try {
      await fetch('http://localhost:5000/api/exhibitions', {
        method: 'POST',
        body: formData,
      });
      setIsAdding(false);
      setNewExhib({
        title: '', startDate: '', endDate: '', description: '', location: '', curatorNotes: ''
      });
      setImageFile(null);
      setDetailFile(null);
      loadExhibs();
    } catch (e) {
      console.error(e);
      alert('Failed to create exhibition');
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Manage Exhibitions</h1>
        <button onClick={() => setIsAdding(!isAdding)} className="bg-black text-white px-4 py-2 rounded">
          {isAdding ? 'Cancel' : 'Add Exhibition'}
        </button>
      </div>

      {isAdding && (
        <form onSubmit={handleCreate} className="bg-white p-6 rounded shadow mb-6 space-y-4 max-w-2xl">
          <div><label className="block text-sm font-medium">Title</label><input required type="text" className="w-full border p-2 rounded" value={newExhib.title} onChange={e => setNewExhib({...newExhib, title: e.target.value})} /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-sm font-medium">Start Date</label><input required type="date" className="w-full border p-2 rounded bg-white" value={newExhib.startDate} onChange={e => setNewExhib({...newExhib, startDate: e.target.value})} /></div>
            <div><label className="block text-sm font-medium">End Date</label><input required type="date" className="w-full border p-2 rounded bg-white" value={newExhib.endDate} onChange={e => setNewExhib({...newExhib, endDate: e.target.value})} /></div>
          </div>
          <div><label className="block text-sm font-medium">Location</label><input required type="text" className="w-full border p-2 rounded" value={newExhib.location} onChange={e => setNewExhib({...newExhib, location: e.target.value})} /></div>
          <div><label className="block text-sm font-medium">Description</label><textarea required className="w-full border p-2 rounded" value={newExhib.description} onChange={e => setNewExhib({...newExhib, description: e.target.value})} /></div>
          <div><label className="block text-sm font-medium">Curator Notes</label><textarea className="w-full border p-2 rounded" value={newExhib.curatorNotes} onChange={e => setNewExhib({...newExhib, curatorNotes: e.target.value})} /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-sm font-medium">Cover Image (Home Featured)</label><input type="file" onChange={e => e.target.files && setImageFile(e.target.files[0])} /></div>
            <div><label className="block text-sm font-medium">Detail/Background Image</label><input type="file" onChange={e => e.target.files && setDetailFile(e.target.files[0])} /></div>
          </div>
          <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded">Save Exhibition</button>
        </form>
      )}

      <div className="bg-white rounded shadow overlow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Title</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Dates</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3"></th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {exhibitions.map((ex: any) => (
              <tr key={ex.id}>
                <td className="px-6 py-4 whitespace-nowrap">{ex.title}</td>
                <td className="px-6 py-4 whitespace-nowrap">{new Date(ex.startDate).toLocaleDateString()} - {new Date(ex.endDate).toLocaleDateString()}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${ex.status === 'upcoming' ? 'bg-blue-100 text-blue-800' : ex.status === 'ongoing' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                    {ex.status.toUpperCase()}
                  </span>
                </td>
                <td className="px-6 py-4 text-right text-sm font-medium">
                  <button onClick={() => handleDelete(ex.id)} className="text-red-600 hover:text-red-900 mx-2">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminExhibitions;
