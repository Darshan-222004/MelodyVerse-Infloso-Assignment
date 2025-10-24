import { render, screen, fireEvent } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from '../contexts/AuthContext'
import Login from '../components/Auth/Login'

const renderWithProviders = (component) => {
  return render(
    <BrowserRouter>
      <AuthProvider>
        {component}
      </AuthProvider>
    </BrowserRouter>
  )
}

test('renders login form', () => {
  renderWithProviders(<Login />)
  expect(screen.getByLabelText(/email/i)).toBeInTheDocument()
  expect(screen.getByLabelText(/password/i)).toBeInTheDocument()
})

test('shows validation errors', async () => {
  renderWithProviders(<Login />)
  fireEvent.click(screen.getByRole('button', { name: /sign in/i }))
  expect(await screen.findByText(/email is required/i)).toBeInTheDocument()
})