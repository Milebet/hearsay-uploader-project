import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import LoginPage from '../page'
import { AuthProvider } from '@/context/AuthContext'

// Mock next/navigation
const mockPush = jest.fn()
const mockReplace = jest.fn()
const mockRefresh = jest.fn()

jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: mockPush,
    replace: mockReplace,
    refresh: mockRefresh,
    back: jest.fn(),
    forward: jest.fn(),
  }),
}))

describe('Login Page', () => {
  const renderWithAuth = (ui: React.ReactElement) => {
    return render(
      <AuthProvider>
        {ui}
      </AuthProvider>
    )
  }

  beforeEach(() => {
    jest.clearAllMocks()
    // Clear cookies
    document.cookie = ''
  })

  it('should render login form elements', () => {
    renderWithAuth(<LoginPage />)
    
    expect(screen.getByPlaceholderText('Email')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Password')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Sign in' })).toBeInTheDocument()
    expect(screen.getByText('Login')).toBeInTheDocument()
  })

  it('should render Hearsay logo', () => {
    renderWithAuth(<LoginPage />)
    
    const logo = screen.getByAltText('Hearsay Logo')
    expect(logo).toBeInTheDocument()
    expect(logo).toHaveAttribute('src', '/images/hearsay-logo.svg')
  })

  it('should handle successful login', async () => {
    const user = userEvent.setup()
    renderWithAuth(<LoginPage />)
    
    const emailInput = screen.getByPlaceholderText('Email')
    const passwordInput = screen.getByPlaceholderText('Password')
    const submitButton = screen.getByRole('button', { name: 'Sign in' })
    
    await user.type(emailInput, 'test@test.com')
    await user.type(passwordInput, '123456')
    await user.click(submitButton)
    
    expect(mockReplace).toHaveBeenCalledWith('/upload')
    expect(mockRefresh).toHaveBeenCalled()
  })

  it('should handle failed login', async () => {
    const user = userEvent.setup()
    renderWithAuth(<LoginPage />)
    
    const emailInput = screen.getByPlaceholderText('Email')
    const passwordInput = screen.getByPlaceholderText('Password')
    const submitButton = screen.getByRole('button', { name: 'Sign in' })
    
    await user.type(emailInput, 'wrong@email.com')
    await user.type(passwordInput, 'wrongpass')
    await user.click(submitButton)
    
    await waitFor(() => {
      expect(screen.getByText('Invalid credentials')).toBeInTheDocument()
    })
    
    expect(mockReplace).not.toHaveBeenCalled()
  })

  it('should require email and password fields', async () => {
    renderWithAuth(<LoginPage />)
    
    const emailInput = screen.getByPlaceholderText('Email')
    const passwordInput = screen.getByPlaceholderText('Password')
    
    expect(emailInput).toBeRequired()
    expect(passwordInput).toBeRequired()
    expect(passwordInput).toHaveAttribute('type', 'password')
  })

  it('should have proper styling for form container', () => {
    renderWithAuth(<LoginPage />)
    
    const main = screen.getByRole('main')
    expect(main).toHaveClass('min-h-screen', 'flex', 'flex-col', 'items-center', 'justify-center')
    
    const formContainer = screen.getByText('Login').closest('div')
    expect(formContainer).toHaveClass('bg-white', 'p-8', 'rounded-lg', 'shadow-lg')
  })
})