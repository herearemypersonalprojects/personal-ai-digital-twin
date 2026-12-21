import Header from './components/Header';
import HomePage from './pages/HomePage';

export default function App() {
  return (
      <>
        <Header />

        <HomePage />

        <footer>
          © {new Date().getFullYear()} Quoc Le
        </footer>
      </>
  );
}