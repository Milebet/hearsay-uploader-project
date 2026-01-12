import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import UploadPage from '../page'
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

// Mock fetch for API calls
const mockFetch = jest.fn()
global.fetch = mockFetch

describe('Upload Workflow Integration', () => {
  const renderWithAuth = (ui: React.ReactElement) => {
    return render(
      <AuthProvider>
        {ui}
      </AuthProvider>
    )
  }

  beforeEach(() => {
    jest.clearAllMocks()
    mockFetch.mockResolvedValue({
      ok: true,
      status: 200,
      json: () => Promise.resolve({ success: true }),
    })
  })

  it('should complete full upload workflow', async () => {
    const user = userEvent.setup()
    renderWithAuth(<UploadPage />)
    
    // Initial state - should show Start extraction button
    expect(screen.getByRole('button', { name: 'Start extraction' })).toBeInTheDocument()
    expect(screen.getByText('Hearsay Extraction Assistant')).toBeInTheDocument()
    
    // Click Start extraction
    await user.click(screen.getByRole('button', { name: 'Start extraction' }))
    
    // Should show wizard with Case Details header
    await waitFor(() => {
      expect(screen.getByText('Case Details')).toBeInTheDocument()
      expect(screen.getByRole('button', { name: 'Exit Case' })).toBeInTheDocument()
    })
    
    // Should show step start with device options
    expect(screen.getByText('Hearsay extraction assistant')).toBeInTheDocument()
    expect(screen.getByText('iPhone')).toBeInTheDocument()
    expect(screen.getByText('Android')).toBeInTheDocument()
  })

  it('should handle iPhone selection workflow', async () => {
    const user = userEvent.setup()
    renderWithAuth(<UploadPage />)
    
    // Start wizard
    await user.click(screen.getByRole('button', { name: 'Start extraction' }))
    
    await waitFor(() => {
      expect(screen.getByText('iPhone')).toBeInTheDocument()
    })
    
    // Click iPhone option
    await user.click(screen.getByText('iPhone'))
    
    // Should go to uploading step
    await waitFor(() => {
      expect(screen.getByText('iPhone Extraction Assistant')).toBeInTheDocument()
      expect(screen.getByText('iPhone extraction in progress')).toBeInTheDocument()
    })
  })

  it('should handle upload files workflow', async () => {
    const user = userEvent.setup()
    renderWithAuth(<UploadPage />)
    
    // Start wizard
    await user.click(screen.getByRole('button', { name: 'Start extraction' }))
    
    await waitFor(() => {
      expect(screen.getByText('Upload files')).toBeInTheDocument()
    })
    
    // Click Upload files
    await user.click(screen.getByText('Upload files'))
    
    // Should go to upload step (original behavior)
    await waitFor(() => {
      expect(screen.getByText('Upload files to analyze')).toBeInTheDocument()
    }, { timeout: 3000 })
  })

  it('should handle Exit Case functionality', async () => {
    const user = userEvent.setup()
    renderWithAuth(<UploadPage />)
    
    // Start wizard
    await user.click(screen.getByRole('button', { name: 'Start extraction' }))
    
    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Exit Case' })).toBeInTheDocument()
    })
    
    // Click Exit Case
    await user.click(screen.getByRole('button', { name: 'Exit Case' }))
    
    // Should return to initial state
    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Start extraction' })).toBeInTheDocument()
      expect(screen.getByText('Hearsay Extraction Assistant')).toBeInTheDocument()
    })
  })

  it('should handle Logout functionality', async () => {
    const user = userEvent.setup()
    renderWithAuth(<UploadPage />)
    
    // Should show Logout button initially
    expect(screen.getByRole('button', { name: 'Logout' })).toBeInTheDocument()
    
    // Click Logout
    await user.click(screen.getByRole('button', { name: 'Logout' }))
    
    // Should navigate to login
    expect(mockPush).toHaveBeenCalledWith('/login')
  })

  it('should show List files button and handle navigation', async () => {
    const user = userEvent.setup()
    renderWithAuth(<UploadPage />)
    
    // Should show List files button
    expect(screen.getByRole('button', { name: 'List files' })).toBeInTheDocument()
    
    // Click List files
    await user.click(screen.getByRole('button', { name: 'List files' }))
    
    // Should navigate to files page
    expect(mockPush).toHaveBeenCalledWith('/files')
  })
})