import { render, screen } from '@testing-library/react'
import UserProfile from './UserProfile.jsx'

describe('UserProfile - normal cases', () => {
  it('renders user name and email from props', () => {
    render(<UserProfile name="Jane Doe" email="jane.doe@example.com" />)

    expect(screen.getByText('Name: Jane Doe')).toBeInTheDocument()
    expect(screen.getByText('Email: jane.doe@example.com')).toBeInTheDocument()
  })

  it('uses a valid mailto link when email is valid', () => {
    render(<UserProfile name="Jane Doe" email="jane.doe@example.com" />)

    const emailLink = screen.getByRole('link', { name: 'Send Email' })
    expect(emailLink).toHaveAttribute('href', 'mailto:jane.doe@example.com')
  })

  it('renders the profile image with accessible alt text', () => {
    render(<UserProfile name="Jane Doe" email="jane.doe@example.com" />)

    const image = screen.getByAltText('User Photo')
    expect(image).toBeInTheDocument()
    expect(image).toHaveClass('photo')
  })
})

describe('UserProfile - edge cases', () => {
  it('shows fallback name when name is an empty string', () => {
    render(<UserProfile name="" email="jane.doe@example.com" />)

    expect(screen.getByText('Name: Unknown User')).toBeInTheDocument()
  })

  it('shows fallback email when email is missing', () => {
    render(<UserProfile name="Jane Doe" />)

    expect(screen.getByText('Email: Not provided')).toBeInTheDocument()
  })

  it('uses # link when email format is invalid', () => {
    render(<UserProfile name="Jane Doe" email="invalid-email" />)

    const emailLink = screen.getByRole('link', { name: 'Send Email' })
    expect(emailLink).toHaveAttribute('href', '#')
  })
})
