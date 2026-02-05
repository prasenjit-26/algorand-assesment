import './App.css'
import TopNav from './components/TopNav'
import AppRoutes from './routes/AppRoutes'

function App() {
  return (
    <div className="min-h-screen bg-slate-950">
      <TopNav />
      <AppRoutes />
    </div>
  )
}

export default App
