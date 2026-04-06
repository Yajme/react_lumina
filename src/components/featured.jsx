import FeaturedCard from './featuredCard.jsx';
import data from '../data.json';
import {Minus} from 'lucide-react';
const featuredData = data[0];
const featured = () => {
  return (
    <div className="py-6">
      <div className=""></div>
      <h2 className="text-primary font-bold flex mb-16 uppercase tracking-wide"><span><Minus /></span> Featured Story</h2>
      <FeaturedCard 
      image={featuredData.image}
      category={featuredData.category}
      readTime={featuredData.readTime}
      title={featuredData.title}
      excerpt={featuredData.excerpt}
      author={featuredData.author}
      date={featuredData.date}
      />
    </div>
  )
}

export default featured
