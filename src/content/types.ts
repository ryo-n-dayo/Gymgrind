export type Section = { heading: string; body: string }

export type Content = {
  appStoreUrl: string
  header: { menuLabel: string; privacy: string; support: string; languageLabel: string }
  footer: { privacy: string; support: string }
  home: {
    title: string
    description: string
    eyebrow: string
    heading: string
    lead: string
    download: string
    note: string
    mockupLabel: string
    featuresLabel: string
    features: Section[]
    importHeading: string
    importBody: string
    importSources: string[]
  }
  privacy: { title: string; description: string; heading: string; updated: string; intro: string; sections: Section[] }
  support: {
    title: string
    description: string
    heading: string
    intro: string
    contactHeading: string
    contactBody: string
    copyButton: string
    copiedLabel: string
    faq: Section[]
  }
}
