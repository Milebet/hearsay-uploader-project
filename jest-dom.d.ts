import '@testing-library/jest-dom'
import { ReactElement } from 'react'

declare global {
  namespace JSX {
    interface Element extends ReactElement<any, any> {}
  }
  
  namespace jest {
    interface Matchers<R> {
      toBeInTheDocument(): R
      toHaveClass(...classNames: string[]): R
      toHaveAttribute(attr: string, value?: string): R
    }
  }
}