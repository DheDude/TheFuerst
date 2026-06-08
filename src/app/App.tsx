import { RouterProvider } from "react-router";
import { router } from "./routes";
import { DemoStateProvider } from "./context/DemoStateContext";

export default function App() {
  return (
    <DemoStateProvider>
      <RouterProvider router={router} />
    </DemoStateProvider>
  );
}
