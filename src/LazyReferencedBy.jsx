import {lazy, Suspense} from 'react'

// ReferencedBy imports from sanity's internals `/lazy` entry, which must not load with the studio config
const ReferencedBy = lazy(() => import('./ReferencedBy'))

const LazyReferencedBy = (props) => (
  // eslint-disable-next-line react/jsx-filename-extension
  <Suspense fallback={<div>Looking for referring documents...</div>}>
    <ReferencedBy {...props} />
  </Suspense>
)

export default LazyReferencedBy
