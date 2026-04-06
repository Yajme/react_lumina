import {Search} from 'lucide-react';
const hero = ({searchQuery, onSearch}) => {
  return (
    <section className="bg-sky py-20 h-125">
    <div className="container">
        <div id="hero__wrapper" className="flex flex-col justify-center items-center gap-4">
        <h1 id="hero__heading" className="font-bold text-5xl md:text-6xl text-secondary text-center">Ideas that <span className="text-primary">resonate</span>.</h1>
          <p id="hero__subheading" className="text-lg text-gray/80 text-center">Explore more stories, thinking, and expertise from writers on any topic</p>
          <div className="relative flex">
            <Search className="absolute left-2 top-4 text-gray"/>
            <input
              value={searchQuery}
              className="py-4 pl-10 bg-white rounded-2xl shadow w-125" 
              type="text" 
              onChange={(e) => onSearch(e.target.value)}
              placeholder="Search by title or author"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default hero
