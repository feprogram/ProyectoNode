const args = process.argv.slice(2);

// GET 

if ("GET" === args[0] && "products" === args[1]) {
  async function obtenerDatos() {
    try {
      const respuesta = await fetch("https://fakestoreapi.com/products");
      const datos = await respuesta.json();
      console.log(datos);
    } catch (error) {
      console.log("Error:", error);
    }
  }
  obtenerDatos();


} else if ("GET" === args[0] && args[1].startsWith("products/")) {

    const [, datoBuscado] = args[1].split("/");

    async function obtenerDatos(id) {
    try {
      const respuesta = await fetch(`https://fakestoreapi.com/products/${id}`);
      const datos = await respuesta.json();
        console.log("Producto encontrado:", datos);
    } catch (error) {
      console.log("Error:", error);
    }
  }
  obtenerDatos(datoBuscado);

} else if ("POST" === args[0] && "products" === args[1]) {
  const product = {
    title: `${args[2]}`,
    price: `${args[3]}`,
    category: `${args[4]}`,
  };
  fetch("https://fakestoreapi.com/products", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product),
  })
    .then((response) => response.json())
    .then((data) => console.log(data));

} else if ("DELETE" === args[0] && args[1].startsWith("products/")) {
    
    const [, datoBuscado] = args[1].split("/")
    
    {
  fetch(`https://fakestoreapi.com/products/${datoBuscado}`, {
    method: "DELETE",
  })
    .then((response) => response.json())
    .then((data) => console.log(data));
} 

}else {
  console.log("No se reconoce el método");
}
