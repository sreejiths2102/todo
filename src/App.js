import './App.css';
import { Tasks } from './Component/Tasks';
import { Navbar } from './Component/Navbar';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <header>
            <Navbar/>
          </header>
        <main>
          <Routes>
            <Route path="/" element={<Tasks/>} />
          </Routes>
          
        </main>
        

      </div>
    </BrowserRouter>  
  );
}

export default App;
