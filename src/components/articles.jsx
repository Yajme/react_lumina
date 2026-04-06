import ArticleCard from './card.jsx';
import data from '../data.json';
import {Search} from 'lucide-react';
const articles = data;
const Articles = ({ searchQuery }) => {
  const filtered = articles.filter((article) =>
    article.title.toLowerCase().includes(searchQuery.toLowerCase())
    || article.author.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="py-16">
    <h2 className="font-bold mb-6 text-2xl">{!searchQuery ? "Latest Articles" : `Search results(${filtered.length})`}</h2>
    <div className="grid  grid-cols-1 md:grid-cols-3 gap-6">
      {filtered.length > 0 ? (
        filtered.map((article) => (
         <ArticleCard
              key={article.id}
           image={article.image}
      category={article.category}
      readTime={article.readTime}
      title={article.title}
      excerpt={article.excerpt}
      author={article.author}
      date={article.date}
      likes={article.likes}
      comments={article.comments}
         /> 
        ))
      ) : (
      <div className="flex flex-col justify-center items-center mx-auto col-span-3">
        <span className="bg-light rounded-full p-6 mb-4">
        <Search size={24} />
        </span>
        <h4 className="text-black text-2xl font-bold">No articles found</h4>   

              <p className="text-black/50">Try adjusting your search or filter to find what you are looking for.</p>

      </div>
      )}
    </div>
    </div>
  )
}

export default Articles
