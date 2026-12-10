import useTasks from '../context/useTasks.js'
import useAuth from '../context/useAuth.js'

function ProfilePage() {
  const { tasks } = useTasks()
  const { user } = useAuth()
  const initials = user.name.split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase()
  const completed = tasks.filter((task) => task.status === 'Completed').length

  return (
    <>
      <div className="page-heading">
        <div>
          <span className="eyebrow">Your account</span>
          <h1>Profile</h1>
          <p>A little space for your personal details and progress.</p>
        </div>
      </div>
      <section className="profile-card">
        <div className="profile-header">
          <div className="avatar large" aria-hidden="true">{initials}</div>
          <div>
            <h2>{user.name}</h2>
            <p>TaskFlow account</p>
          </div>
        </div>
        <div className="profile-details">
          <div className="profile-detail"><span>Full name</span><strong>{user.name}</strong></div>
          <div className="profile-detail"><span>Email address</span><strong>{user.email}</strong></div>
          <div className="profile-detail"><span>Tasks created</span><strong>{tasks.length}</strong></div>
          <div className="profile-detail"><span>Tasks completed</span><strong>{completed}</strong></div>
        </div>
      </section>
    </>
  )
}

export default ProfilePage
