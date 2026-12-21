import { useState } from 'react';
import Header from './dashboard/Header/Header';
import ProductCard from './dashboard/ProductCard/ProductCard';
import SyncPanel from './dashboard/SyncPanel/SyncPanel';
import './App.css';

export default function App() {
  const [showPanel, setShowPanel] = useState(true);
  return (
    <main className="App">
      <Header />
      {showPanel ? <SyncPanel onBack={() => setShowPanel(false)} /> : (
        <div>
          <ProductCard />
          <button className="sync-button" type="button" onClick={() => setShowPanel(true)}>Открыть панель синхронизации</button>
        </div>
      )}
    </main>
  );
}
