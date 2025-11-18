import React from 'react'
import ErrorBoundary from './ErrorBoundary'
import MockComponent from './MockComponent'

const App = () => {
  const FallbackCmp = React.memo(() => <h1>Something went wrong!</h1>)

  return (
    <ErrorBoundary FallbackComponent={FallbackCmp}>
      <MockComponent />
    </ErrorBoundary>
  )
}

export default App
