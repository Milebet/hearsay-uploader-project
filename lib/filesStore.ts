export type UploadedFile = {
  id: string;
  name: string;
  size: number;
  uploadedAt: string;
};

export const filesStore: UploadedFile[] = [];
