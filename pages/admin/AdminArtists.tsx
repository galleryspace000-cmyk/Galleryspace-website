import React, { useEffect, useState } from 'react';
import { fetchArtists } from '../../services/api';

const AdminArtists = () => {
  const [artists, setArtists] = useState<any[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [newArtist, setNewArtist] = useState({ name: '', bio: '', contactEmail: '', phone: '' });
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
      await fetch(`http://localhost:5000/api/artists/${id}`, { method: 'DELETE' });
      loadArtists();
    } catch (e) {
      console.error(e);
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('name', newArtist.name);
    formData.append('bio', newArtist.bio);
    formData.append('contactEmail', newArtist.contactEmail);
    formData.append('phone', newArtist.phone);
    if (imageFile) formData.append('image', imageFile);

    try {
      await fetch('http://localhost:5000/api/artists', {
        method: 'POST',
        body: formData,
      });
      setIsAdding(false);
      setNewArtist({ name: '', bio: '', contactEmail: '', phone: '' });
      setImageFile(null);
      loadArtists();
    } catch (e) {
      console.error(e);
      alert('Failed to create artist');
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Manage Artists</h1>
        <button onClick={() => setIsAdding(!isAdding)} className="bg-black text-white px-4 py-2 rounded">
          {isAdding ? 'Cancel' : 'Add Artist'}
        </button>
      </div>

      {isAdding && (
        <form onSubmit={handleCreate} className="bg-white p-6 rounded shadow mb-6 space-y-4 max-w-2xl">
          <div><label className="block text-sm font-medium">Name</label><input required type="text" className="w-full border p-2 rounded" value={newArtist.name} onChange={e => setNewArtist({...newArtist, name: e.target.value})} /></div>
          <div><label className="block text-sm font-medium">Bio</label><textarea required className="w-full border p-2 rounded" value={newArtist.bio} onChange={e => setNewArtist({...newArtist, bio: e.target.value})} /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-sm font-medium">Email</label><input type="email" className="w-full border p-2 rounded" value={newArtist.contactEmail} onChange={e => setNewArtist({...newArtist, contactEmail: e.target.value})} /></div>
            <div><label className="block text-sm font-medium">Phone</label><input type="text" className="w-full border p-2 rounded" value={newArtist.phone} onChange={e => setNewArtist({...newArtist, phone: e.target.value})} /></div>
          </div>
          <div><label className="block text-sm font-medium">Image</label><input type="file" required onChange={e => e.target.files && setImageFile(e.target.files[0])} /></div>
          <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded">Save Artist</button>
        </form>
      )}

      <div className="bg-white rounded shadow overlow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Image</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
              <th className="px-6 py-3"></th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {artists.map((artist: any) => (
              <tr key={artist.id}>
                <td className="px-6 py-4 whitespace-nowrap"><img src={`http://localhost:5000${artist.imageUrl}`} alt="" className="h-10 w-10 rounded-full object-cover" /></td>
                <td className="px-6 py-4 whitespace-nowrap">{artist.name}</td>
                <td className="px-6 py-4 whitespace-nowrap">{artist.contactEmail}</td>
                <td className="px-6 py-4 text-right text-sm font-medium">
                  <button onClick={() => handleDelete(artist.id)} className="text-red-600 hover:text-red-900 mx-2">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminArtists;
