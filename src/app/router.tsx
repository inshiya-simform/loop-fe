import { createBrowserRouter, Navigate } from 'react-router'

import { AppShell, PublicOnly } from '@/components/layout/app-shell'
import { paths } from '@/config/paths'
import BlendPage from '@/pages/blend-page'
import FriendsPage from '@/pages/friends-page'
import LoginPage from '@/pages/login-page'
import NotFoundPage from '@/pages/not-found-page'
import ProfilePage from '@/pages/profile-page'
import ReelsPage from '@/pages/reels-page'
import SignupPage from '@/pages/signup-page'
import UploadDetailsPage from '@/pages/upload-details-page'
import UploadPage from '@/pages/upload-page'
import UploadProgressPage from '@/pages/upload-progress-page'
import VerifyPage from '@/pages/verify-page'

export const router = createBrowserRouter([
  {
    element: <PublicOnly />,
    children: [
      { path: paths.signup, element: <SignupPage /> },
      { path: paths.verify, element: <VerifyPage /> },
      { path: paths.login, element: <LoginPage /> },
    ],
  },
  {
    element: <AppShell />,
    children: [
      { path: paths.home, element: <ReelsPage /> },
      { path: paths.reels, element: <Navigate to={paths.home} replace /> },
      { path: paths.upload, element: <UploadPage /> },
      { path: paths.uploadDetails, element: <UploadDetailsPage /> },
      { path: paths.uploadPosting, element: <UploadProgressPage /> },
      { path: paths.profile, element: <ProfilePage /> },
      { path: paths.friends, element: <FriendsPage /> },
      { path: paths.blend, element: <BlendPage /> },
      { path: paths.blendDetail, element: <BlendPage /> },
    ],
  },
  { path: paths.notFound, element: <NotFoundPage /> },
])
