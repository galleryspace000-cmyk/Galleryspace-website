import { v2 as cloudinary } from 'cloudinary';

/**
 * Extracts the Cloudinary public_id from a standard URL and deletes the asset.
 * @param url The full Cloudinary secure_url string stored in the database.
 */
export const deleteCloudinaryImage = async (url: string | null | undefined) => {
  if (!url || !url.includes('cloudinary.com')) return;
  
  try {
    // A typical cloudinary URL: https://res.cloudinary.com/.../upload/v1234/galleryspace/image-1234.jpg
    // We want the part after the upload/v[version]/ and without the file extension.
    
    const parts = url.split('/');
    const uploadIndex = parts.findIndex(p => p === 'upload');
    if (uploadIndex === -1) return;

    // Everything after upload/vXXX/ makes up the public id pathway
    // However, if there's no version string, it's just after 'upload/'
    let startIndex = uploadIndex + 1;
    if (parts[startIndex].startsWith('v') && !isNaN(parseInt(parts[startIndex].substring(1)))) {
      startIndex++; // Skip version
    }

    const publicIdWithExtension = parts.slice(startIndex).join('/');
    // Remove extension (.jpg, .png, etc.)
    const publicId = publicIdWithExtension.substring(0, publicIdWithExtension.lastIndexOf('.')) || publicIdWithExtension;

    console.log(`Deleting Cloudinary asset with public_id: ${publicId}`);
    await cloudinary.uploader.destroy(publicId);
  } catch (error) {
    console.error('Failed to delete image from Cloudinary:', error);
  }
};
