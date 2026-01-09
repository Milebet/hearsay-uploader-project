import ProtectedRoute from "../components/ProtectedRoute";

export default function UploadPage() {
  return (
    <ProtectedRoute>
      <main>
        <h1>Upload</h1>
        <p>Protected upload wizard will live here</p>
      </main>
    </ProtectedRoute>
  );
}
