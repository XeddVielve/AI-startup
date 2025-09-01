import { useState, useEffect } from 'react';
import './App.css';

interface ApiResponse {
  message: string;
  status: string;
  timestamp: string;
}

interface HealthResponse {
  status: string;
  uptime: number;
  userAgent?: string;
  timestamp: string;
  memory?: any;
  environment?: string;
}

interface Service {
  id: number;
  name: string;
  description: string;
  status: string;
}

interface ServicesResponse {
  services: Service[];
}

function App() {
  const [apiData, setApiData] = useState<ApiResponse | null>(null);
  const [healthData, setHealthData] = useState<HealthResponse | null>(null);
  const [servicesData, setServicesData] = useState<ServicesResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchApiData = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('http://localhost:5000/');
      if (!response.ok) throw new Error('Failed to fetch');
      const data: ApiResponse = await response.json();
      setApiData(data);
    } catch (err) {
      setError('Failed to connect to backend API');
      console.error('API Error:', err);
    } finally {
      setLoading(false);
    }
  }; // ← This closing brace was missing!

  const fetchServicesData = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('http://localhost:5000/api/services');
      if (!response.ok) throw new Error('Failed to fetch');
      const data: ServicesResponse = await response.json();
      setServicesData(data);
    } catch (err) {
      setError('Failed to get services data');
      console.error('Services API Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchHealthData = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('http://localhost:5000/health');
      if (!response.ok) throw new Error('Failed to fetch');
      const data: HealthResponse = await response.json();
      setHealthData(data);
    } catch (err) {
      setError('Failed to get health status');
      console.error('Health API Error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApiData();
  }, []);

  return (
    <div className="app">
      <header className="app-header">
        <h1>🤖 AI Automation Service</h1>
        <p>Servicios de automatización con IA para empresas mexicanas</p>
      </header>

      <main className="app-main">
        <div className="api-section">
          <h2>Backend Connection Status</h2>
          
          {loading && <p className="loading">Loading...</p>}
          {error && <p className="error">{error}</p>}
          
          {apiData && (
            <div className="api-response">
              <h3>Main API Response:</h3>
              <pre>{JSON.stringify(apiData, null, 2)}</pre>
            </div>
          )}

          {healthData && (
            <div className="api-response">
              <h3>Health Check Response:</h3>
              <pre>{JSON.stringify(healthData, null, 2)}</pre>
              <p>Server uptime: {Math.floor(healthData.uptime)} seconds</p>
            </div>
          )}

          {servicesData && (
            <div className="api-response">
              <h3>Available AI Services:</h3>
              <div className="services-list">
                {servicesData.services.map(service => (
                  <div key={service.id} className="service-item">
                    <h4>{service.name}</h4>
                    <p>{service.description}</p>
                    <span className={`status ${service.status}`}>{service.status}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="button-group">
            <button onClick={fetchApiData} disabled={loading}>
              Test Main API
            </button>
            <button onClick={fetchHealthData} disabled={loading}>
              Check Health
            </button>
            <button onClick={fetchServicesData} disabled={loading}>
              View AI Services
            </button>
          </div>
        </div>

        <div className="info-section">
          <h2>About This Service</h2>
          <div className="features">
            <div className="feature">
              <h3>🎯 Automatización Inteligente</h3>
              <p>Soluciones de IA personalizadas para empresas mexicanas</p>
            </div>
            <div className="feature">
              <h3>⚡ API Rápida y Confiable</h3>
              <p>Backend optimizado con Node.js y TypeScript</p>
            </div>
            <div className="feature">
              <h3>🌐 Frontend Moderno</h3>
              <p>Interfaz responsive construida con React y Vite</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;