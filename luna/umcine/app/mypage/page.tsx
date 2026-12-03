import { MyProfile } from '../_account/profile'

// The account layout withholds this segment until the browser confirms the session.
export const instant = false

export default function MyPage() {
  return <MyProfile />
}
