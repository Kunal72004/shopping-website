import React, { useEffect, useState } from 'react'
import Product from '../components/Product'
import Spinner from '../components/Spinner';

const Home = () => {
  const [loading, setLoading] = useState(false);
  const [posts,setPosts] = useState([]);
  const url = "https://fakestoreapi.com/products";

  async function fetchProductData(){
    setLoading(true);
    try {
      const res = await fetch(url);
      const data = await res.json();
      console.log(data);
      
      setPosts(data);
      
    } catch (error) {
      console.log("error in fetching product");
      setPosts([]);
    }
    setLoading(false);
  }

  useEffect(() => {
    fetchProductData();
  }, [])
  
  return (
    <div>
      {loading ? <Spinner/> : posts.length >0 ? 
      <div className='grid xs:grid-col-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 max-w-5xl p-2 mx-auto space-y-5 space-x-5 min-h-[80vh] '>
        {posts.map((post)=>(
          <Product key={post.id} post={post}/>
        ))}
      </div>:
       <div className="w-full bg-green-800  text-white py-2 px-5 rounded-md mt-3 ">
        <p>Page not found</p>
      </div> 
      }
    </div>
  )
}

export default Home