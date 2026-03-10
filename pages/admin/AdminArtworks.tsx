import React, { useEffect, useState } from 'react';
import { fetchArtworks, fetchArtists } from '../../services/api';

const AdminArtworks = () => {
  const [artworks, setArtworks] = useState<any[]>([]);
  const [artists, setArtists] = useState<any[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [newArtwork, setNewArtwork] = useState({
    title: '', artistId: '', medium: '', dimensions: '', year: new Date().getFullYear(),
    price: 0, description: '', isGalleryCollection: false, isForSale: true
  });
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
      await fetch(`http://localhost:5000/api/artworks/${id}`, { method: 'DELETE' });
      loadData();
    } catch (e) {
      console.error(e);
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('title', newArtwork.title);
    formData.append('artistId', newArtwork.artistId);
    formData.append('medium', newArtwork.medium);
    formData.append('dimensions', newArtwork.dimensions);
    formData.append('year', newArtwork.year.toString());
    formData.append('price', newArtwork.price.toString());
    formData.append('description', newArtwork.description);
    formData.append('isGalleryCollection', String(newArtwork.isGalleryCollection));
    formData.append('isForSale', String(newArtwork.isForSale));
    if (imageFile) formData.append('image', imageFile);

    try {
      await fetch('http://localhost:5000/api/artworks', {
        method: 'POST',
        body: formData,
      });
      setIsAdding(false);
      setNewArtwork({
        title: '', artistId: '', medium: '', dimensions: '', year: new Date().getFullYear(),
        price: 0, description: '', isGalleryCollection: false, isForSale: true
      });
      setImageFile(null);
      loadData();
    } catch (e) {
      console.error(e);
      alert('Failed to create artwork');
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Manage Artworks</h1>
        <button onClick={() => setIsAdding(!isAdding)} className="bg-black text-white px-4 py-2 rounded">
          {isAdding ? 'Cancel' : 'Add Artwork'}
        </button>
      </div>

      {isAdding && (
        <form onSubmit={handleCreate} className="bg-white p-6 rounded shadow mb-6 space-y-4 max-w-2xl">
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-sm font-medium">Title</label><input required type="text" className="w-full border p-2 rounded" value={newArtwork.title} onChange={e => setNewArtwork({...newArtwork, title: e.target.value})} /></div>
            <div>
              <label className="block text-sm font-medium">Artist</label>
              <select required className="w-full border p-2 rounded bg-white" value={newArtwork.artistId} onChange={e => setNewArtwork({...newArtwork, artistId: e.target.value})}>
                <option value="">Select Artist...</option>
                {artists.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
              </select>
            </div>
            <div><label className="block text-sm font-medium">Medium</label><input required type="text" className="w-full border p-2 rounded" value={newArtwork.medium} onChange={e => setNewArtwork({...newArtwork, medium: e.target.value})} /></div>
            <div><label className="block text-sm font-medium">Dimensions</label><input required type="text" className="w-full border p-2 rounded" value={newArtwork.dimensions} onChange={e => setNewArtwork({...newArtwork, dimensions: e.target.value})} placeholder="e.g. 24 x 36 in" /></div>
            <div><label className="block text-sm font-medium">Year</label><input required type="number" className="w-full border p-2 rounded" value={newArtwork.year} onChange={e => setNewArtwork({...newArtwork, year: parseInt(e.target.value)})} /></div>
            <div><label className="block text-sm font-medium">Price ($)</label><input required type="number" className="w-full border p-2 rounded" value={newArtwork.price} onChange={e => setNewArtwork({...newArtwork, price: parseInt(e.target.value)})} /></div>
          </div>
          <div><label className="block text-sm font-medium">Description</label><textarea required className="w-full border p-2 rounded" value={newArtwork.description} onChange={e => setNewArtwork({...newArtwork, description: e.target.value})} /></div>
          
          <div className="flex gap-4">
            <label className="flex items-center space-x-2">
              <input type="checkbox" checked={newArtwork.isGalleryCollection} onChange={e => setNewArtwork({...newArtwork, isGalleryCollection: e.target.checked})} />
              <span className="text-sm">Gallery Collection</span>
            </label>
            <label className="flex items-center space-x-2">
              <input type="checkbox" checked={newArtwork.isForSale} onChange={e => setNewArtwork({...newArtwork, isForSale: e.target.checked})} />
              <span className="text-sm">For Sale</span>
            </label>
          </div>

          <div><label className="block text-sm font-medium">Image</label><input type="file" required onChange={e => e.target.files && setImageFile(e.target.files[0])} /></div>
          <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded">Save Artwork</button>
        </form>
      )}

      <div className="bg-white rounded shadow overlow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Title</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Artist</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3"></th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {artworks.map((art: any) => (
              <tr key={art.id}>
                <td className="px-6 py-4 whitespace-nowrap">{art.title}</td>
                <td className="px-6 py-4 whitespace-nowrap">{art.artist?.name}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {art.isGalleryCollection ? 'Gallery Collection' : art.isForSale ? 'For Sale' : 'Private'}
                </td>
                <td className="px-6 py-4 text-right text-sm font-medium">
                  <button onClick={() => handleDelete(art.id)} className="text-red-600 hover:text-red-900 mx-2">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminArtworks;
