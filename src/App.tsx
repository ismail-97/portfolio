import './App.css';
import { ThemeProvider } from "./providers/ThemeProvider";

import Header from './components/Header';
import Footer from './components/Footer';
import Content from './components/Content';


function App() {
  // const [theme, setTheme] = useState('dark');

  return (
    <ThemeProvider>
      <div className="main-frame bg-body shadow-sm rounded-3">
          <Header />
        <div className='pt-1 px-3 px-sm-5'>
          <Content />
        </div>

        <Footer/>
      </div>
    </ThemeProvider>
  )
}

export default App;
