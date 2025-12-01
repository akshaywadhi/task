import axios from "axios"
import { useEffect, useState } from "react"


function ProductsPage() {
   const [form, setForm] = useState({
    title: "",
    price: "",
    description: "",
    category: "",
  })
  

  const [products, setProducts] = useState([])
  const [allProducts, setAllProducts] = useState([]) 
const [ filterCategory,setFilterCategory] = useState('all')
const [loadingProduct, setLoadingProduct] = useState(false);



  const [search, setSearch] = useState("")
  const [categories, setCategories] = useState([])
  const [sortType, setSortType] = useState("none")

  const [page, setPage] = useState(1)


  const [selected, setSelected] = useState(null)
  const [editing, setEditing] = useState(null)

 


  useEffect(() => {

     const getCategories = async () => {
    const res = await axios.get("https://fakestoreapi.com/products/categories")
    setCategories(["all", ...res.data])
  }

    const getAllProducts = async () => {
      try {
        let res = await axios.get("https://fakestoreapi.com/products")
        setProducts(res.data)
         setAllProducts(res.data)
      } catch (err) {
        console.log(err)
      }
    }
getCategories()
    getAllProducts()


    
  }, [])

useEffect(() => {
      setPage(1)
}, [search, filterCategory])
 



  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  };

 
  const handleCreate = async (e) => {
    e.preventDefault()

    if (!form.title || !form.price || !form.description || !form.category)
      return alert("please fill all the blanks")

    const formData = {
      title: form.title,
      price: Number(form.price),
      description: form.description,
      category: form.category,
      image: `https://picsum.photos/300?random=${Date.now()}`,
    };

    try {
      const res = await axios.post("https://fakestoreapi.com/products", formData)
      alert("product has been created")
      setProducts((prev) => [...prev, res.data])
        setAllProducts((prev) => [...prev, res.data])
      setForm({ title: "", price: "", description: "", category: "" })
      setPage(1)
    } catch (err) {
      console.log(err)
    }
  };

  
  const edit = (p) => {
    setEditing(p)
    setForm({
      title: p.title,
      price: p.price,
      description: p.description,
      category: p.category,
    })
  }

 
  const handleUpdate = async (e) => {
    e.preventDefault()

    const formData = {
      title: form.title,
      price: Number(form.price),
      description: form.description,
      category: form.category,
      image: editing.image,
    }

    try {
      const res = await axios.put(
        `https://fakestoreapi.com/products/${editing.id}`,
        formData
      );

      alert("products has been updated")
      const updatedList = products.map((item) =>
        item.id === editing.id ? res.data : item
      );

      setProducts(updatedList)
      setAllProducts(updatedList)

      setEditing(null)
      setForm({ title: "", price: "", description: "", category: "" })
    } catch (err) {
      console.log(err)
    }
  }


  const handleDelete = async (p) => {
    try {
      await axios.delete(`https://fakestoreapi.com/products/${p.id}`)

      alert("product has been deleted")

      setProducts(products.filter((item) => item.id !== p.id))
      setAllProducts(products.filter((item) => item.id !== p.id)) 
      setPage(1)

    } catch (err) {

      console.log(err)
    }
  }

 const asc = async () => {
  try {
    const url =
      filterCategory === "all"
        ? "https://fakestoreapi.com/products?sort=asc"
        : `https://fakestoreapi.com/products/category/${filterCategory}?sort=asc`

    const res = await axios.get(url)
    setProducts(res.data)
  } catch (err) {
    console.log(err)
  }
}

const desc = async () => {
  try {
    const url =
      filterCategory === "all"
        ? "https://fakestoreapi.com/products?sort=desc"
        : `https://fakestoreapi.com/products/category/${filterCategory}?sort=desc`

    const res = await axios.get(url)
    setProducts(res.data)
  } catch (err) {
    console.log(err)
  }
}

const getOneProduct = async (id) => {
  try {
     setLoadingProduct(true);
    const res = await axios.get(`https://fakestoreapi.com/products/${id}`)
    setSelected(res.data)
  } catch (err) {
    console.log(err)
  }
    finally {
    setLoadingProduct(false);
  }
};


const getByCategory = (e) => { 
    const cat = e.target.value;
    setFilterCategory(cat);

    if (cat === "all") {
    
      setProducts(allProducts);
      return;
    }

    const filteredLocalProducts = allProducts.filter(p => p.category === cat);
    

    setProducts(filteredLocalProducts);
  }

  const filteredProducts = products.filter((p) =>
  p.title.toLowerCase().includes(search.toLowerCase()) ||
  p.description.toLowerCase().includes(search.toLowerCase())
)



const limit = 5

const paginatedProducts = filteredProducts.slice((page - 1) * limit, page * limit);


const totalPages = Math.ceil(filteredProducts.length / limit)






  return (
    <div className="p-8 max-w-7xl mx-auto">
      <h1 className="text-4xl font-bold mb-6 mx-auto text-center bg-gray-900 text-white py-2 rounded-2xl">Product Management</h1>

     
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <input
          className="border px-4 py-2 rounded w-full"
          placeholder="search product here"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      <select
  value={filterCategory}
  onChange={(e) => getByCategory(e)}
>
  {categories.map((c) => (
    <option key={c}>{c}</option>
  ))}
</select>



      <select
  className="border py-2 rounded w-full md:w-20"
  value={sortType}
  onChange={(e) => {
    setSortType(e.target.value)

    if (e.target.value === "asc") {
      asc()
    } else if (e.target.value === "desc") {
      desc()
    }
  }}
>
          <option value="none">sort</option>
          <option value="asc">ASC</option>
          <option value="desc">Desc</option>
        </select>
      </div>

      
      <div className="bg-white border border-gray-100 p-6 rounded-xl shadow mb-10">
        <h2 className="text-xl font-semibold mb-4 text-center">
          {editing ? "Update Product" : "Create Product"}
        </h2>

        <form
          onSubmit={editing ? handleUpdate : handleCreate}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            className="border p-3 rounded"
            placeholder="Title"
          />

          <input
            name="price"
            value={form.price}
            onChange={handleChange}
            className="border p-3 rounded"
            placeholder="Price"
          />

          <input
            name="description"
            value={form.description}
            onChange={handleChange}
            className="border p-3 rounded col-span-1 md:col-span-2"
            placeholder="Description"
          />

          <input
            name="category"
            value={form.category}
            onChange={handleChange}
            className="border p-3 rounded"
            placeholder="Category"
          />

          <button className="bg-gray-900 text-white py-3 rounded-xl col-span-1 md:col-span-2 w-1/2 mx-auto font-bold  cursor-pointer">
            {editing ? "Update" : "Create"}
          </button>
        </form>
      </div>

     
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {paginatedProducts.map((p) => (
          <div
            key={p.id}
            className="bg-white p-5 rounded-xl shadow hover:shadow-xl transition"
          >
            <img
              src={p.image}
              alt={p.title}
              className="h-48 w-full object-contain mb-4"
            />
            <h3 className="font-semibold text-lg">{p.title}</h3>
            <p className="text-gray-600 mt-1 text-sm line-clamp-2">
              {p.description}
            </p>
            <p className="mt-2 font-bold">${p.price}</p>

            <div className="flex gap-3 mt-4">
              <button
                onClick={(e) =>{
                  e.stopPropagation();
getOneProduct(p.id)
                } }
                className="px-4 py-2 bg-green-500 text-white rounded text-sm cursor-pointer"
              >
                View
              </button>

              <button
                onClick={() => edit(p)}
                className="px-4 py-2 bg-yellow-500 text-white rounded text-sm cursor-pointer"
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(p)}
                className="px-4 py-2 bg-red-500 text-white rounded text-sm cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

    
      <div className="flex justify-center mt-8 gap-4">
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className="px-4 py-2 bg-gray-900 text-white rounded disabled:opacity-50 cursor-pointer"
        >
          Previous
        </button>

        <span>Page {page} of {totalPages}</span>
        <button
            disabled={page === totalPages || totalPages === 0}
    onClick={() => setPage(page + 1)}
          className="px-4 py-2 bg-gray-900 text-white rounded disabled:opacity-50 cursor-pointer"
        >
          Next
        </button>
      </div>

    
      {selected && (
        <div
          className="fixed inset-0 bg-black/60 flex items-center justify-center"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-white p-6 w-96 rounded-xl shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-xl font-semibold mb-3">{selected.title}</h2>
            <img
              src={selected.image}
              className="h-52 mx-auto object-contain"
            />
            <p className="mt-3">
              <strong>Price:</strong> ${selected.price}
            </p>
            <p className="mt-1">
              <strong>Category:</strong> {selected.category}
            </p>
            <p className="mt-3 text-gray-700">{selected.description}</p>

            <button
              onClick={() => setSelected(null)}
              className="mt-6 w-full bg-gray-900 text-white py-3 rounded cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default ProductsPage