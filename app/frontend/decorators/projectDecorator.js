import moment from 'moment'

const projectDecorator = projects => projects.map(project => ({
  ...project,
  created_at: moment(project.created_at).format('YYYY-MM-DD HH:mm'),
  updated_at: moment(project.updated_at).format('YYYY-MM-DD HH:mm')
}))

export default projectDecorator

