
import { RouterProvider } from "react-router"
import pageRouter from "./routers/PageRouter"
import { QueryClientProvider } from "@tanstack/react-query"
import { queryClient } from "./lib/queryClient"


const App = () => {
  return (
   
    // for tanstack query
    <QueryClientProvider client={queryClient}>
      {/* react data mode router */}
    <RouterProvider  router={pageRouter}/>
    </QueryClientProvider>
  )
}

export default App