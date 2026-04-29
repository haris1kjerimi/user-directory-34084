import { useState } from 'react'

function RegisterUser({ addUser }) {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [phone, setPhone] = useState('')
    const [rating, setRating] = useState(1)
    const [verified, setVerified] = useState(false)
    const [errors, setErrors] = useState({})

    const validate = () => {
        const newErrors = {}
        if (!name.trim()) newErrors.name = 'Name cannot be empty'
        if (rating < 1 || rating > 5) newErrors.rating = 'Rating must be between 1 and 5'
        return newErrors
    }

    const handleRegister = () => {
        const newErrors = validate()
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors)
            return
        }

        const newUser = {
            id: Date.now(),
            name,
            email,
            phone,
            website: '',
            rating: Number(rating),
            verified,
        }

        addUser(newUser)

        setName('')
        setEmail('')
        setPhone('')
        setRating(1)
        setVerified(false)
        setErrors({})
    }

    return (
        <div>
            <h2>Register User</h2>

            <div>
                <input
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={e => setName(e.target.value)}
                />
                {errors.name && <p>{errors.name}</p>}
            </div>

            <div>
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                />
            </div>

            <div>
                <input
                    type="text"
                    placeholder="Phone"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                />
            </div>

            <div>
                <input
                    type="number"
                    placeholder="Rating (1-5)"
                    value={rating}
                    min={1}
                    max={5}
                    onChange={e => setRating(e.target.value)}
                />
                {errors.rating && <p>{errors.rating}</p>}
            </div>

            <div>
                <label>
                    <input
                        type="checkbox"
                        checked={verified}
                        onChange={e => setVerified(e.target.checked)}
                    />
                    Verified
                </label>
            </div>

            <button onClick={handleRegister}>Register</button>
        </div>
    )
}

export default RegisterUser