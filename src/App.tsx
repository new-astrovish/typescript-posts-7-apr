import { useEffect, useState } from 'react'
import './App.css'
import type { PostProps } from './types/PostProps';
import { Posts } from './components/Posts';

function App() {
  const [allPosts, setAllPosts] = useState<PostProps[]>([])
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<null | string>(null);


  useEffect(() => {
    async function fetchPosts() {
      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts");

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }

        const data = await response.json();
        setAllPosts(data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occured')
      } finally {
        setIsLoading(false);
      }
    }

    fetchPosts();
  });

  return (
    <>
      <section>
        <div>
          <h2>My Posts Application</h2>
        </div>
        <div>
          <input type="text" name="search-post" />
        </div>
        <div>
          { isLoading && `<i>Loading posts...</i>`}
        </div>
        <div>
          { error && `Error: ${error}`}
        </div>
        <div><Posts posts={allPosts} /></div>
      </section>
    </>
  )
}

export default App
