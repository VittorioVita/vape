export const atomizerContent = {
  header: {
    title: "ATOM",
    titleHighlight: "IZZATORI",
    description: "Dagli RBA high-end ai tank a testina più performanti.",
    breadcrumbs: "Catalogo",
    icon: "bullseye" // FontAwesome icon name
  },
  filters: {
    tech: {
      title: "Tecnologia",
      options: [
        { value: 'all', label: 'Tutti' },
        { value: 'rba', label: 'Rigenerabili' },
        { value: 'stock', label: 'Testine' }
      ]
    },
    type: {
      title: "Tiro",
      options: [
        { value: 'all', label: 'Tutti', icon: null },
        { value: 'mtl', label: 'MTL (Guancia)', icon: 'wind' },
        { value: 'dtl', label: 'DTL (Polmone)', icon: 'cloud' }
      ]
    }
  }
};