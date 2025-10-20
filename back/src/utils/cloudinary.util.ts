import axios from 'axios';

export class ImgBBUtil {
  private static readonly API_URL = 'https://api.imgbb.com/1/upload';
  private static readonly API_KEY = process.env.IMGBB_API_KEY;

  /**
   * Upload une image vers ImgBB depuis un buffer
   */
  static async uploadImage(
    fileBuffer: Buffer,
    name?: string
  ): Promise<{ url: string; publicId: string }> {
    try {
      // Convertir le buffer en base64
      const base64Image = fileBuffer.toString('base64');

      const formData = new FormData();
      formData.append('key', this.API_KEY!);
      formData.append('image', base64Image);
      if (name) {
        formData.append('name', name);
      }

      const response = await axios.post(this.API_URL, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (response.data.success) {
        return {
          url: response.data.data.url,
          publicId: response.data.data.id, // ImgBB utilise 'id' au lieu de 'public_id'
        };
      } else {
        throw new Error('ImgBB upload failed');
      }
    } catch (error) {
      console.error('Error uploading image to ImgBB:', error);
      throw error;
    }
  }

  /**
   * Upload plusieurs images
   */
  static async uploadMultipleImages(
    files: Express.Multer.File[]
  ): Promise<{ url: string; publicId: string }[]> {
    const uploadPromises = files.map((file) =>
      this.uploadImage(file.buffer, file.originalname)
    );
    return Promise.all(uploadPromises);
  }

  /**
   * Supprimer une image d'ImgBB (ImgBB ne supporte pas la suppression via API)
   * Cette méthode est présente pour compatibilité mais ne fait rien
   */
  static async deleteImage(publicId: string): Promise<void> {
    console.log(`ImgBB doesn't support image deletion via API. Image ${publicId} remains on ImgBB servers.`);
    // ImgBB ne permet pas la suppression via API, les images restent indéfiniment
  }

  /**
   * Supprimer plusieurs images (ImgBB ne supporte pas la suppression)
   */
  static async deleteMultipleImages(publicIds: string[]): Promise<void> {
    console.log(`ImgBB doesn't support image deletion via API. Images ${publicIds.join(', ')} remain on ImgBB servers.`);
  }

  /**
   * Obtenir les détails d'une image (ImgBB ne fournit pas cette fonctionnalité)
   */
  static async getImageDetails(publicId: string) {
    console.log(`ImgBB doesn't provide image details API. Public ID: ${publicId}`);
    return { publicId };
  }
}

export default ImgBBUtil;
