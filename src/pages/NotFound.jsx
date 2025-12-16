import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 px-4">
      <div className="max-w-md w-full bg-white p-8 rounded-xl shadow-lg text-center">
        <div className="text-9xl font-bold text-blue-600 mb-4">404</div>
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Page non trouvée</h1>
        <p className="text-gray-600 mb-8">
          Oups ! La page que vous recherchez semble introuvable ou a été déplacée.
        </p>
        <Link 
          to="/" 
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition transform hover:scale-105"
        >
          <i className="fas fa-home mr-2"></i> Retour à l'accueil
        </Link>
      </div>
    </div>
  );
}
