import { useLoaderData } from 'react-router-dom'
import { Drawer, DescriptionList } from '@components'
import { humanizeString } from '@helpers'
import { projectDecorator } from '@decorators'

const Project = () => {
  const data = useLoaderData()
  const [decoratedProject] = projectDecorator([data])
  const { title, ...obj } = decoratedProject
  const items = Object.entries(obj).map(([key, value]) => (
    { label: humanizeString(key), value }
  ))

  return (
    <Drawer title={title}>
      {() => <DescriptionList items={items} />}
    </Drawer>
  )
}

export default Project

