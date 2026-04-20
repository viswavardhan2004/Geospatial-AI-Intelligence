import { supabase } from '../config/supabase';

export const uploadToS3 = async (file: Express.Multer.File, folder: string) => {
  const fileName = `${folder}/${Date.now()}-${file.originalname}`;
  
  const { data, error } = await supabase.storage
    .from('intelligence-images') // You must create this "bucket" in Supabase Dashboard
    .upload(fileName, file.buffer, {
      contentType: file.mimetype,
      upsert: true
    });

  if (error) throw error;

  const { data: { publicUrl } } = supabase.storage
    .from('intelligence-images')
    .getPublicUrl(fileName);

  return {
    Key: fileName,
    Location: publicUrl
  };
};

export const getSignedUrl = (key: string, expiresIn: number = 3600): string => {
  // Supabase public URLs don't need signing if bucket is public,
  // but if private, we use createSignedUrl:
  // For simplicity we return public URL or implement signed logic here
  const { data: { publicUrl } } = supabase.storage
    .from('intelligence-images')
    .getPublicUrl(key);
    
  return publicUrl;
};

export const listS3Objects = async (prefix: string) => {
  const { data, error } = await supabase.storage
    .from('intelligence-images')
    .list(prefix);
    
  if (error) throw error;
  return data;
};

export const deleteFromS3 = async (key: string) => {
  const { data, error } = await supabase.storage
    .from('intelligence-images')
    .remove([key]);
    
  if (error) throw error;
  return data;
};
