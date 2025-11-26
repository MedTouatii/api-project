import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import ListUsers from './components/ListUsers';

function App() {
  return (
    <div className="app-shell">
      <div className="app-content">
        <ListUsers />
      </div>
    </div>
  );
}

export default App;
