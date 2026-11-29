import { useNavigate } from '@tanstack/react-router'
import { EditProfile } from './profile-edit-view'

export default function MyPageEditPage() {
  const navigate = useNavigate()
  return <EditProfile onSuccess={() => navigate({ to: '/mypage' })} />
}
