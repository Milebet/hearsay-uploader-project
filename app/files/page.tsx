'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import ProtectedLayout from '../components/ProtectedLayout';
import Modal from '../components/Modal';

interface UploadedFile {
  id: string;
  name: string;
  size: number;
  source: string;
  createdAt: string;
}

export default function FilesPage() {
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedFile, setSelectedFile] = useState<UploadedFile | null>(null);

  useEffect(() => {
    const fetchFiles = async () => {
      try {
        const response = await fetch('/api/files');
        if (!response.ok) {
          throw new Error('Failed to fetch files');
        }
        const data = await response.json();
        
        // Transform API data to match interface
        const transformedFiles = data.map((file: {
          id: string;
          name: string;
          size: number;
          source: string;
          createdAt: string;
        }) => ({
          id: file.id.toString(),
          name: file.name,
          size: file.size,
          source: file.source || 'Unknown',
          createdAt: file.createdAt,
        }));
        
        setFiles(transformedFiles);
      } catch (error) {
        console.error('Error fetching files:', error);
        // Fallback to empty array if fetch fails
        setFiles([]);
      } finally {
        setLoading(false);
      }
    };

    fetchFiles();
  }, []);

  return (
    <ProtectedLayout
      headerTitle="Uploaded Files"
      headerButtonText="Back"
      onHeaderButtonClick={() => history.back()}
      showAsModal={true}
    >
      <div className="bg-white p-6 w-full max-h-[600px] overflow-y-auto">
        {loading ? (
          <p className="text-center text-gray-600">Loading files...</p>
        ) : (
          <table className="w-full border-collapse rounded-lg overflow-hidden shadow-sm">
              <thead className="sticky top-0">
                <tr className="bg-purple-600">
                  <th className="text-white font-semibold text-left py-3 px-4">Name</th>
                  <th className="text-white font-semibold text-left py-3 px-4">Size (KB)</th>
                  <th className="text-white font-semibold text-left py-3 px-4">Source</th>
                  <th className="text-white font-semibold text-left py-3 px-4">Uploaded</th>
                  <th className="text-white font-semibold text-left py-3 px-4">Action</th>
                </tr>
              </thead>
              <tbody>
                {files.map((file, index) => (
                  <tr key={file.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="py-3 px-4 border-b border-gray-200">{file.name}</td>
                    <td className="py-3 px-4 border-b border-gray-200">{Math.round(file.size / 1024)}</td>
                    <td className="py-3 px-4 border-b border-gray-200">{file.source}</td>
                    <td className="py-3 px-4 border-b border-gray-200 text-sm text-gray-600">
                      {new Date(file.createdAt).toLocaleString()}
                    </td>
                    <td className="py-3 px-4 border-b border-gray-200">
                      <button
                        className="text-purple-600 hover:text-purple-800 font-medium text-sm"
                        onClick={() => setSelectedFile(file)}
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
        )}
      </div>

      <Modal open={selectedFile !== null} onClose={() => setSelectedFile(null)}>
        {selectedFile && (
          <div className="p-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">
              {selectedFile.name}
            </h2>
            
            <div className="mb-4">
              <Image
                src={`/api/files/${selectedFile.id}`}
                alt={selectedFile.name}
                width={400}
                height={300}
                className="max-w-full max-h-96 object-contain mx-auto rounded-lg shadow-md"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.nextElementSibling?.classList.remove('hidden');
                }}
              />
              <div className="hidden text-center py-8 text-gray-500">
                <p>Preview not available for this file type</p>
                <p className="text-sm mt-2">File: {selectedFile.name}</p>
              </div>
            </div>

            <div className="text-sm text-gray-600 space-y-1">
              <p><strong>Size:</strong> {Math.round(selectedFile.size / 1024)} KB</p>
              <p><strong>Source:</strong> {selectedFile.source}</p>
              <p><strong>Uploaded:</strong> {new Date(selectedFile.createdAt).toLocaleString()}</p>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setSelectedFile(null)}
                className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-md transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </Modal>
    </ProtectedLayout>
  );
}
