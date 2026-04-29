function UserCard({ user }) {
    return (
        <div>
            <p>ID: {user.id}</p>
            <p>Name: {user.name}</p>
            <p>Email: {user.email}</p>
            <p>Phone: {user.phone}</p>
            <p>Website: {user.website}</p>
            <p>Rating: {user.rating}</p>
            <p>Verified: {user.verified ? 'true' : 'false'}</p>
        </div>
    )
}

export default UserCard