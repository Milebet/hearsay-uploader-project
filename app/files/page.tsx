import ProtectedRoute from '../components/ProtectedRoute';

export default function FilesPage() {
  return (
    <ProtectedRoute>
      <main>
        <h1>Uploaded Files</h1>
        <p>List of uploaded files will appear here</p>
      </main>
    </ProtectedRoute>
  );
}
