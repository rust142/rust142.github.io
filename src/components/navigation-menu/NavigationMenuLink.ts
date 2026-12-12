export interface NavlinkMenuLink {
  name: string
  url: string
}

export function navMenuLinks(): NavlinkMenuLink[] {
  return [
    {
      name: 'About',
      url: '/about'
    },
    {
      name: 'Resume',
      url: '/resume'
    },
    {
      name: 'Projects',
      url: '/projects'
    },
    {
      name: 'Uses',
      url: '/uses'
    },
  ]
}
