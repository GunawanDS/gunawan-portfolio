export interface ViewerDocument {
  src: string
  title: string
}

export const useDocumentViewer = () => {
  const current = useState<ViewerDocument | null>('document-viewer', () => null)

  const open = (src: string, title: string) => {
    current.value = { src, title }
  }

  const close = () => {
    current.value = null
  }

  return { current, open, close }
}
