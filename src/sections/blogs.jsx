import Featured from '../components/featured.jsx';
import Articles from '../components/articles.jsx';
const blogs = ({searchQuery}) => {
  return (
    <section className="pb-20">
      <div className="container">
        <div id="blog__wrapper">
          {!searchQuery ? 

          <Featured />
          : 
            ''
          }
          <Articles searchQuery={searchQuery}/>
        </div>
      </div>
    </section>
  )
}

export default blogs
