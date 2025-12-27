import { RouterProvider } from 'react-router-dom';
import { router } from './router';
import { AuthProvider } from '../contexts/AuthContext';
import { FinanceProvider } from '../contexts/FinanceContext';

function App() {
  return (
    <AuthProvider>
      <FinanceProvider>
        <RouterProvider router={router} />
      </FinanceProvider>
    </AuthProvider>
  );
}

export default App;
