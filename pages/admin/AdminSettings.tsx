import React, { useEffect, useState } from 'react';
import { fetchSettings, API_BASE } from '../../services/api';

const AdminSettings = () => {
  const [settings, setSettings] = useState<any>({});
  const [heroDesc, setHeroDesc] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  
  const loadSettings = () => {
    fetchSettings().then((data) => {
      setSettings(data);
      if (data.hero_description) setHeroDesc(data.hero_description);
    }).catch(console.error);
  };

  useEffect(() => {
    loadSettings();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('hero_description', heroDesc);
    if (imageFile) formData.append('hero_image', imageFile);

    try {
      const res = await fetch(`${API_BASE}/settings`, {
        method: 'POST',
        body: formData,
      });
      if (res.ok) {
        alert('Settings Saved Successfully!');
        setImageFile(null);
        loadSettings();
      } else {
        alert('Failed to save settings.');
      }
    } catch(err) {
      console.error(err);
      alert('Error saving settings.');
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Site Settings</h1>
      
      <form onSubmit={handleSave} className="bg-white p-6 rounded shadow max-w-2xl">
        <h2 className="text-lg font-bold mb-4">Hero Section</h2>
        
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Hero Image</label>
          <input type="file" onChange={e => e.target.files && setImageFile(e.target.files[0])} className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-neutral-50 file:text-neutral-700 hover:file:bg-neutral-100" />
          {settings.hero_image && (
            <img src={settings.hero_image.startsWith('http') ? settings.hero_image : `${API_BASE.replace('/api', '')}${settings.hero_image}`} alt="Current Hero" className="mt-2 h-32 object-cover rounded" />
          )}
        </div>
        
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-1">Hero Description</label>
          <textarea 
            rows={4} 
            maxLength={5000}
            className="w-full border-gray-300 rounded-md shadow-sm focus:border-black focus:ring-black p-2 border" 
            value={heroDesc}
            onChange={e => setHeroDesc(e.target.value)}
          ></textarea>
        </div>
        
        <button type="submit" className="bg-black text-white px-4 py-2 rounded">Save Settings</button>
      </form>
    </div>
  );
};

export default AdminSettings;
