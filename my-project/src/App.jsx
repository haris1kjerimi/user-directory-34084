import { useState } from 'react'
import './App.css'
/////////////////////Haris Kjerimi 134084/////////////////////////

//the endpoint returns an arraz of user objects. Each object had an id,name,email,phone and website.WHen storing each user in state, add the following in extra fields that api does not provide.
//rating: 5 add this as default when storing each item
//verified: false add this to default when storing each item
//Use separate loading and error state variables. While the request is in progress displaz an error message and Retrz button. Clicking retrz must re run the fetch.
//Create a component named USerCard inside the components folder.It recives a single user object as props and must displays every field on screen. Nothing should be left out the render cars must show following:
//id: number
//name: string
//email: string phone:string, website,string, rating: number, verified bollean


//haris kjerimi 134084
import UserCard from './components/UserCard'
import RegisterUser from './components/RegisterUser'

function App() {
    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    const fetchUsers = () => {
        setLoading(true)
        setError(null)

        fetch('https://jsonplaceholder.typicode.com/users')
            .then(response => response.json())
            .then(data => {
                const enrichedUsers = data.map(user => ({
                    ...user,
                    rating: 5,
                    verified: false,
                }))
                setUsers(enrichedUsers)
                setLoading(false)
            })
            .catch(() => {
                setError('Failed to fetch users. Please try again.')
                setLoading(false)
            })
    }

    const addUser = (newUser) => {
        setUsers(prev => [...prev, newUser])
    }

    useEffect(() => {
        fetchUsers()
    }, [])

    if (loading) return <p>Loading...</p>

    if (error) return (
        <>
            <p>{error}</p>
            <button onClick={fetchUsers}>Retry</button>
        </>
    )

    return (
        <>
            <h1>Users</h1>
            <RegisterUser addUser={addUser} />
            {users.map(user => (
                <UserCard key={user.id} user={user} />
            ))}
        </>
    )
}

export default App
