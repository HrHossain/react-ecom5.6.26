
import { RouterProvider } from "react-router"
import pageRouter from "./routers/PageRouter"
import { QueryClientProvider } from "@tanstack/react-query"
import { queryClient } from "./lib/queryClient"


const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
    <RouterProvider  router={pageRouter}/>
    </QueryClientProvider>
  )
}

export default App