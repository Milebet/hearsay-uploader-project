import { render, screen, fireEvent } from '@testing-library/react'
import Modal from '../Modal'

describe('Modal Component', () => {
  const mockOnClose = jest.fn()
  
  beforeEach(() => {
    mockOnClose.mockClear()
  })

  it('should not render when open is false', () => {
    render(
      <Modal open={false} onClose={mockOnClose}>
        <div>Modal Content</div>
      </Modal>
    )
    
    expect(screen.queryByText('Modal Content')).not.toBeInTheDocument()
  })

  it('should render when open is true', () => {
    render(
      <Modal open={true} onClose={mockOnClose}>
        <div>Modal Content</div>
      </Modal>
    )
    
    expect(screen.getByText('Modal Content')).toBeInTheDocument()
  })

  it('should call onClose when backdrop is clicked', () => {
    render(
      <Modal open={true} onClose={mockOnClose}>
        <div>Modal Content</div>
      </Modal>
    )
    
    const backdrop = screen.getByTestId('modal-backdrop')
    fireEvent.click(backdrop)
    
    expect(mockOnClose).toHaveBeenCalledTimes(1)
  })

  it('should render children correctly', () => {
    const testContent = 'Test Modal Content'
    
    render(
      <Modal open={true} onClose={mockOnClose}>
        <h1>{testContent}</h1>
        <button>Test Button</button>
      </Modal>
    )
    
    expect(screen.getByText(testContent)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Test Button' })).toBeInTheDocument()
  })

  it('should have proper CSS classes for styling', () => {
    render(
      <Modal open={true} onClose={mockOnClose}>
        <div>Modal Content</div>
      </Modal>
    )
    
    const overlay = screen.getByTestId('modal-overlay')
    const container = screen.getByTestId('modal-container')
    
    expect(overlay).toHaveClass('fixed', 'inset-0', 'z-[9999]')
    expect(container).toHaveClass('bg-white', 'rounded-xl')
  })
})