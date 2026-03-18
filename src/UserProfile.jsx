function UserProfile(props) {
  const { name, email } = props
  const displayName = typeof name === 'string' && name.trim() ? name : 'Unknown User'
  const displayEmail =
    typeof email === 'string' && email.trim() ? email : 'Not provided'
  const hasValidEmail =
    typeof email === 'string' && email.includes('@') && email.trim()

  return (
    <div className="profile-card">
      <h2>User Profile</h2>
      <img
        src="https://example.com/user-photo.jpg"
        alt="User Photo"
        className="photo"
      />
      <p>Name: {displayName}</p>
      <p>Email: {displayEmail}</p>
      <a href={hasValidEmail ? `mailto:${email}` : '#'}>Send Email</a>
    </div>
  )
}

export default UserProfile
