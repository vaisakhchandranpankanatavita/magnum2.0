import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import Admin from '@/pages/Admin'

const queryClient = new QueryClient()

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Admin />
    </QueryClientProvider>
  )
}
