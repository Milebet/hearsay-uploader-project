import { renderHook, act } from '@testing-library/react'
import { AuthProvider, useAuth } from '../AuthContext'

// Mock document.cookie
Object.defineProperty(document, 'cookie', {
  writable: true,
  value: '',
})

describe('AuthContext', () => {
  beforeEach(() => {
    document.cookie = ''
  })

  const wrapper = ({ children }: { children: React.ReactNode }) => (
    <AuthProvider>{children}</AuthProvider>
  )

  describe('login function', () => {
    it('should return true for valid credentials', () => {
      const { result } = renderHook(() => useAuth(), { wrapper })
      
      act(() => {
        const success = result.current.login('test@test.com', '123456')
        expect(success).toBe(true)
      })
    })

    it('should return false for invalid email', () => {
      const { result } = renderHook(() => useAuth(), { wrapper })
      
      act(() => {
        const success = result.current.login('wrong@test.com', '123456')
        expect(success).toBe(false)
      })
    })

    it('should return false for invalid password', () => {
      const { result } = renderHook(() => useAuth(), { wrapper })
      
      act(() => {
        const success = result.current.login('test@test.com', 'wrongpass')
        expect(success).toBe(false)
      })
    })

    it('should set session cookie on successful login', () => {
      const { result } = renderHook(() => useAuth(), { wrapper })
      
      act(() => {
        result.current.login('test@test.com', '123456')
      })
      
      expect(document.cookie).toContain('session=true')
    })
  })

  describe('logout function', () => {
    it('should clear session cookie', () => {
      const { result } = renderHook(() => useAuth(), { wrapper })
      
      // First login to set cookie
      act(() => {
        result.current.login('test@test.com', '123456')
      })
      
      expect(document.cookie).toContain('session=true')
      
      // Then logout
      act(() => {
        result.current.logout()
      })
      
      expect(document.cookie).toContain('session=;')
    })

    it('should have logout function defined', () => {
      const { result } = renderHook(() => useAuth(), { wrapper })
      
      expect(result.current.logout).toBeInstanceOf(Function)
    })
  })
})