import { HashRouter, Routes, Route } from 'react-router-dom';
import Shell from './components/Shell';
import Landing from './pages/Landing';
import Build from './pages/Build';
import Generate from './pages/Generate';
import Versions from './pages/Versions';

function App() {
  return (
    <HashRouter>
      <Shell>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/build" element={<Build />} />
          <Route path="/generate" element={<Generate />} />
          <Route path="/versions" element={<Versions />} />
        </Routes>
      </Shell>
    </HashRouter>
  );
}

export default App;
