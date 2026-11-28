import { createBrowserRouter } from "react-router-dom";

import AppLayout from "../components/layout/AppLayout";
import DashboardPage from "../features/dashboard/DashboardPage";

import ModulePage from "../platforms/react-native/pages/ModulePage";

function DashboardWrapper() {
  return (
    <AppLayout>
      <DashboardPage />
    </AppLayout>
  );
}

export const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <DashboardWrapper />,
    },
    {
      path: "/javascript",
      element: (
        <AppLayout>
          <ModulePage />
        </AppLayout>
      ),
    },
  ],
  {
    basename: import.meta.env.BASE_URL,
  },
);
