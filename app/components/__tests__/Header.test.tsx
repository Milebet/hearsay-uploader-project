import { render, screen, fireEvent } from '@testing-library/react'
import Header from '../Header'
import { AuthProvider } from '@/context/AuthContext'

// Mock next/navigation
const mockPush = jest.fn()
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: mockPush,
    replace: jest.fn(),
    refresh: jest.fn(),
    back: jest.fn(),
    forward: jest.fn(),
  }),
}))

describe('Header Component', () => {
  const renderWithAuth = (ui: React.ReactElement) => {
    return render(
      <AuthProvider>
        {ui}
      </AuthProvider>
    )
  }

  beforeEach(() => {
    mockPush.mockClear()
  })

  it('should render with default props', () => {
    renderWithAuth(<Header />)
    
    expect(screen.getByAltText('Hearsay Logo')).toBeInTheDocument()
    expect(screen.getByText('Hearsay Extraction Assistant')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Logout' })).toBeInTheDocument()
  })

  it('should render custom title and button text', () => {
    const customTitle = 'Custom Title'
    const customButtonText = 'Custom Button'
    
    renderWithAuth(
      <Header title={customTitle} buttonText={customButtonText} />
    )
    
    expect(screen.getByText(customTitle)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: customButtonText })).toBeInTheDocument()
  })

  it('should call custom onButtonClick when provided', () => {
    const mockOnClick = jest.fn()
    
    renderWithAuth(
      <Header onButtonClick={mockOnClick} buttonText="Custom Button" />
    )
    
    const button = screen.getByRole('button', { name: 'Custom Button' })
    fireEvent.click(button)
    
    expect(mockOnClick).toHaveBeenCalledTimes(1)
  })

  it('should call default logout when no custom handler provided', () => {
    renderWithAuth(<Header />)
    
    const logoutButton = screen.getByRole('button', { name: 'Logout' })
    fireEvent.click(logoutButton)
    
    expect(mockPush).toHaveBeenCalledWith('/login')
  })

  it('should render logo image', () => {
    renderWithAuth(<Header />)
    
    const logo = screen.getByAltText('Hearsay Logo')
    expect(logo).toBeInTheDocument()
    expect(logo).toHaveAttribute('src', '/images/hearsay-logo.svg')
    expect(logo).toHaveClass('h-12', 'w-auto')
  })

  it('should have proper styling classes', () => {
    renderWithAuth(<Header />)
    
    const header = screen.getByRole('banner')
    expect(header).toHaveClass('bg-black', 'text-white', 'p-4')
    
    const button = screen.getByRole('button')
    expect(button).toHaveClass('bg-purple-600', 'hover:bg-purple-700')
  })
})