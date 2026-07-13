import Insights from '../components/Insights'
import FeaturedArticle from '../components/FeaturedArticle'
import CategoryTabs from '../components/CategoryTabs'
import Fintech from '../components/Fintech'
import ResourcesGrid from '../components/ResourcesGrid'
import DigitalInsights from '../components/DigitalInsights'

export default function Resource() {
  return (
    <div>

<Insights/>
<FeaturedArticle/>
<div className="mx-5">
  <CategoryTabs />
</div>

<Fintech/>
<ResourcesGrid/>
<DigitalInsights/>

    </div>
  )
}
