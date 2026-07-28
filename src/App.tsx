import { Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from './components/AppLayout'
import { BasicInfoPage } from './pages/BasicInfoPage/BasicInfoPage'
import { NotFoundPage } from './pages/NotFoundPage/NotFoundPage'
import { ProjectDetailsPage } from './pages/ProjectDetailsPage/ProjectDetailsPage'
import { ResourceDetailsPage } from './pages/ResourceDetailsPage/ResourceDetailsPage'
import { ResourceLayout } from './pages/ResourceLayout/ResourceLayout'
import { ResourceOverviewPage } from './pages/ResourceOverviewPage/ResourceOverviewPage'
import { ResourcesListPage } from './pages/ResourcesListPage/ResourcesListPage'

/**
 * `ResourceLayout` acts as a data boundary: it loads the resource once and
 * shares it with every child page through the outlet context, so moving between
 * a resource's modules does not refetch.
 */
function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<Navigate to="/resources" replace />} />
        <Route path="resources" element={<ResourcesListPage />} />
        <Route path="resources/:resourceId" element={<ResourceLayout />}>
          <Route index element={<ResourceOverviewPage />} />
          <Route path="details" element={<ResourceDetailsPage />} />
          <Route path="basic-info" element={<BasicInfoPage />} />
          <Route path="project-details" element={<ProjectDetailsPage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App
