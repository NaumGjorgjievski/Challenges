import type { NextPage } from "next";
import Head from "next/head";
import BlogItem from "../components/BlogItem";
import PageTitle from "../components/PageTitle";
import ProductItem from "../components/ProductItem";
import { useRouter } from "next/router";

interface SearchProps {
  blogs: any[];
  products: any[];
}

const Search: NextPage<SearchProps> = ({ blogs, products }) => {
  const router = useRouter();
  const { q } = router.query;

  const searchTerm = (q as string)?.toLowerCase() || "";

  const filteredBlogs = blogs.filter((blog) =>
    blog.title.toLowerCase().includes(searchTerm),
  );

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchTerm),
  );

  return (
    <>
      <Head>
        <title>Store - Search</title>
      </Head>

      <PageTitle title="Search" />

      <div className="bg0 m-t-23 p-b-140 mt-5">
        <div className="container">
          <h2 className="mb-5">Blogs</h2>

          <div className="row isotope-grid">
            {filteredBlogs.length === 0 ? (
              <p>No blogs found</p>
            ) : (
              filteredBlogs.map((blog) => (
                <div className="col-4" key={blog.id}>
                  <BlogItem blog={blog} />
                </div>
              ))
            )}
          </div>

          <h2 className="mb-5 mt-5">Products</h2>

          <div className="row isotope-grid">
            {filteredProducts.length === 0 ? (
              <p>No products found</p>
            ) : (
              filteredProducts.map((product) => (
                <ProductItem key={product.id} product={product} />
              ))
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export async function getStaticProps() {
  const blogsRes = await fetch("http://localhost:5001/blogs");
  const productsRes = await fetch("http://localhost:5001/products");

  const blogs = await blogsRes.json();
  const products = await productsRes.json();

  return {
    props: {
      blogs,
      products,
    },
  };
}

export default Search;
