import { useState } from 'react'
import Header from './layout/header.jsx';
import Footer from './layout/footer.jsx';

import Hero from './sections/hero.jsx';
import Blogs from './sections/blogs.jsx';
import Cta from './sections/cta.jsx';

function App() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
   <>
    <Header />
    <Hero onSearch={setSearchQuery} searchQuery={searchQuery}/>
    <Blogs searchQuery={searchQuery}/>
    <Cta />
    <Footer />
    </>
  )
}

export default App
