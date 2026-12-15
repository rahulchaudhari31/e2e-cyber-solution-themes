import { useParams } from 'react-router-dom'
import { getCategoryBySlug, getServiceBySlug } from '../data/services'
import ServiceCategoryPage from './ServiceCategoryPage'
import ServiceDetailPage from './ServiceDetailPage'
import NotFound from './NotFound'

export default function ServiceRoute() {
  const { slug } = useParams()
  const category = getCategoryBySlug(slug)

  if (category) return <ServiceCategoryPage category={category} />

  const service = getServiceBySlug(slug)
  if (service) return <ServiceDetailPage service={service} />

  return <NotFound />
}
