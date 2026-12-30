import { ExampleFeature } from '../../features/example/ExampleFeature'

export function ExamplePlaceholder() {
  return <ExampleFeature />
}

export function NotFound() {
  return (
    <>
      <h1>Page not found</h1>
      <p>The requested page does not exist.</p>
    </>
  )
}
