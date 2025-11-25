import React, { useState } from "react";
import { Form } from "react-router-dom";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "./components/firebase";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

const loginWithGoogle = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      console.log("Usuario logueado:", result.user);
    } catch (error) {
      console.error("Error al iniciar sesión:", error);
    }
  };
const UserForm = () => {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    telefono: "",
    direccion: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Datos guardados:\nNombre: ${formData.nombre}\nEmail: ${formData.email}\nTeléfono: ${formData.telefono}\nDirección: ${formData.direccion}`);
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto bg-white p-8 rounded-xl shadow-lg space-y-4">
      <h2 className="text-2xl font-bold mb-4 text-center">Iniciar sesión</h2>
      
      <div>
        <label className="block mb-1 font-semibold">Nombre</label>
        <input
          type="text"
          name="nombre"
          value={formData.nombre}
          onChange={handleChange}
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
          required
        />
      </div>

      <div>
        <label className="block mb-1 font-semibold">Correo Electrónico</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
          required
        />
      </div>

      <div>
        <label className="block mb-1 font-semibold">Contraseña</label>
        <input
          type="text"
          name="direccion"
          value={formData.direccion}
          onChange={handleChange}
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
        />
      </div>

      <button type="submit" className="w-full py-2 bg-gray-900 text-white font-bold rounded-lg hover:bg-gray-700 transition">
        Iniciar
      </button>
       <button type="button" onClick={loginWithGoogle} className="w-full py-2 bg-gray-900 text-white font-bold rounded-lg hover:bg-gray-700 transition">
        Registrar con google
      </button>
    </form>
  );
};


// --- ICONOS ---
const MenuIcon = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>;
const CloseIcon = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>;
const ShoppingCart = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 12.87a2 2 0 0 0 2 1.63h9.72a2 2 0 0 0 2-1.63L23 6H6"/></svg>;
const User = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>;
const ChevronDown = (props) => <svg {...props} className="ml-1 h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" /></svg>;

// --- HEADER ---
const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const logoUrl = "/logo.jpeg";
  const menuItems = [
    { name: "INICIO", path: "/" },
    { name: "MUJER", path: "/mujer" },
    { name: "HOMBRE", path: "/hombre" },
    { name: "LOS MÁS VENDIDOS", path: "/mas-vendidos" },
    { name: "NUEVO EN", path: "/nuevo-en" },
    { name: "VENTA", path: "/venta" },
    { name: "COLECCIONES", path: "/colecciones" },
  ];

  return (
    <header className="bg-white shadow-md sticky top-0 z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/">
              <img src={logoUrl} alt="NOVA LOGO" className="h-10 w-auto" />
            </Link>
          </div>

          {/* Menú Desktop */}
          <nav className="hidden lg:flex lg:space-x-8">
            {menuItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className="text-gray-700 hover:text-gray-900 px-3 py-2 text-sm font-medium transition duration-150 uppercase"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Iconos y menú móvil */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            <Link to="/usuario" className="text-gray-600 hover:text-gray-900 p-2 rounded-full hover:bg-gray-100 transition duration-150">
              <User className="w-6 h-6" />
            </Link>
            <Link to="/carrito" className="text-gray-600 hover:text-gray-900 p-2 rounded-full hover:bg-gray-100 transition duration-150">
              <ShoppingCart className="w-6 h-6" />
            </Link>
            <button 
              className="lg:hidden text-gray-600 hover:text-gray-900 p-2 rounded-full hover:bg-gray-100 transition duration-150 ml-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <CloseIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Menú móvil */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 shadow-lg">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {menuItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setIsMenuOpen(false)}
                className="block text-gray-700 hover:bg-gray-50 hover:text-gray-900 rounded-md px-3 py-2 text-base font-medium uppercase"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

// --- HERO SECTION ---
const HeroSection = () => {
  const VideoUrl = "/visteteconconfianza.mp4"; 
  const heroHeightStyle = { minHeight: 'calc(100vh - 4rem)' };

  return (
    <div className="relative flex items-center justify-center overflow-hidden" style={heroHeightStyle}>
      <video src={VideoUrl} autoPlay loop muted playsInline className="absolute inset-0 h-full w-full object-cover" poster="/vistetoconconfianza.jpg" />
      <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      <div className="relative text-center z-10 p-8"></div>
    </div>
  );
};

// --- CATEGORY GRID ---
const CategoryGrid = () => {
  const categories = [
    { title: "PARA MUJER", description: "Descubre nuestra colección de temporada.", imageUrl: "mujer.png", link: "/mujer" },
    { title: "PARA HOMBRE", description: "Explora la moda masculina actual.", imageUrl: "hombre.png", link: "/hombre" },
    { title: "ACCESORIOS", description: "El toque final para tu estilo.", imageUrl: "accesorios.png", link: "#" },
    { title: "OFERTAS", description: "Precios increíbles que no puedes perder.", imageUrl: "ofertas.png", link: "/venta" },
  ];

  const CategoryCard = ({ title, description, imageUrl, link }) => (
    <Link to={link} className="relative block group overflow-hidden rounded-lg shadow-xl hover:shadow-2xl transition duration-300 ease-in-out">
      <img src={imageUrl} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500 ease-in-out" style={{ aspectRatio: '3/4' }} />
      <div className="absolute inset-0 bg-black bg-opacity-30 group-hover:bg-opacity-50 transition duration-300"></div>
      <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
        <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2 uppercase tracking-wider">{title}</h3>
        <p className="text-sm sm:text-base text-gray-100 opacity-90">{description}</p>
        <div className="mt-4 px-6 py-2 bg-white text-gray-800 text-sm font-semibold rounded-full shadow-lg opacity-90 group-hover:opacity-100 group-hover:bg-gray-100 transition duration-300">
          Ver Ahora
        </div>
      </div>
    </Link>
  );

  return (
    <section id="categorias" className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 text-center mb-12 uppercase tracking-tight">
          Compra por Categoría
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
          {categories.map((cat, index) => (
            <CategoryCard key={index} {...cat} />
          ))}
        </div>
      </div>
    </section>
  );
};

// --- FEATURED PRODUCTS ---
const FeaturedProducts = () => {
  const products = [
    { name: "Chaqueta Biker", category: "Abrigos", price: 120.00, imageUrl: "saco1.jpeg", link: "#" },
    { name: "Jeans Slim Fit", category: "Pantalones", price: 65.00, imageUrl: "pan1.png", link: "#" },
    { name: "Top Cruzado", category: "Blusas", price: 45.00, imageUrl: "blusa1.png", link: "#" },
    { name: "Botines Negros", category: "Calzado", price: 90.00, imageUrl: "zapato1.jpeg", link: "#" },
  ];

  const ProductCard = ({ name, category, price, imageUrl, link }) => (
    <a href={link} className="block bg-white rounded-xl shadow-lg hover:shadow-2xl transition duration-300 overflow-hidden group">
      <div className="relative overflow-hidden" style={{ aspectRatio: '3/4' }}>
        <img src={imageUrl} alt={name} className="w-full h-full object-cover group-hover:scale-105 transition duration-500"/>
        <div className="absolute inset-0 flex items-end justify-center bg-black bg-opacity-0 group-hover:bg-opacity-30 transition duration-300">
          <button className="transform translate-y-full group-hover:translate-y-0 opacity-0 group-hover:opacity-100 mb-4 px-6 py-2 bg-white text-gray-900 text-sm font-semibold rounded-full shadow-xl transition duration-500 ease-in-out">
            Añadir al Carrito
          </button>
        </div>
      </div>
      <div className="p-4 text-center">
        <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">{category}</p>
        <h3 className="text-lg font-bold text-gray-900 truncate mb-2">{name}</h3>
        <p className="text-xl font-extrabold text-gray-800">${price.toFixed(2)}</p>
      </div>
    </a>
  );

  return (
    <section id="destacados" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 text-center mb-12 uppercase tracking-tight">
          Productos Destacados
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {products.map((product, index) => (
            <ProductCard key={index} {...product} />
          ))}
        </div>
        <div className="mt-16 text-center">
          <Link to="/colecciones" className="inline-block px-10 py-3 text-lg font-bold uppercase text-white bg-gray-900 rounded-full shadow-lg hover:bg-gray-700 transition duration-300 tracking-wider">
            Ver Toda la Colección
          </Link>
        </div>
      </div>
    </section>
  );
};

// --- FOOTER ---
const Footer = () => (
  <footer className="bg-gray-900 text-white mt-16 py-8 border-t border-gray-700">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <p className="text-sm text-gray-400">&copy; {new Date().getFullYear()} NOVA. Derechos Reservados.</p>
    </div>
  </footer>
);

// --- PÁGINAS ---
const createPage = (title, content) => () => (
  <div className="min-h-screen font-sans">
    <Header />
    <main className="p-8 bg-gray-100 min-h-[calc(100vh-4rem)]">
      <h1 className="text-4xl font-bold mb-6">{title}</h1>
      <p>{content}</p>
    </main>
    <Footer />
  </div>
);

const Home = () => (
  <div className="min-h-screen font-sans">
    <Header />
    <main>
      <HeroSection />
      <CategoryGrid />
      <FeaturedProducts />
      <Footer />
    </main>
  </div>
);

const createPageWithProducts = (title, products) => () => {
  const [favorites, setFavorites] = useState([]);
  const [cart, setCart] = useState([]);

  const toggleFavorite = (name) => {
    setFavorites((prev) =>
      prev.includes(name) ? prev.filter((f) => f !== name) : [...prev, name]
    );
  };

  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
    alert(`${product.name} añadido al carrito`);
  };

  return (
    <div className="min-h-screen font-sans bg-gray-100">
      <Header />
      <main className="p-8 min-h-[calc(100vh-4rem)]">
        <h1 className="text-4xl font-bold mb-12 text-center">{title}</h1>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {products.map((prod, i) => (
            <div
              key={i}
              className="relative bg-white rounded-2xl shadow-md overflow-hidden group hover:shadow-xl transform hover:-translate-y-1 hover:scale-105 transition-all duration-500"
              style={{ height: '28rem' }}
            >
              <div className="relative h-2/3 overflow-hidden rounded-t-2xl">
                <img
                  src={prod.imageUrl}
                  alt={prod.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Botón favorito */}
                <div className="absolute top-3 right-3 cursor-pointer text-2xl transition-transform duration-300 hover:scale-125">
                  <span
                    onClick={() => toggleFavorite(prod.name)}
                    className={`transition-colors duration-300 ${
                      favorites.includes(prod.name)
                        ? 'text-red-500 drop-shadow-md'
                        : 'text-gray-300'
                    }`}
                  >
                    ♡
                  </span>
                </div>
                {/* Botón añadir al carrito */}
                <button
                  onClick={() => addToCart(prod)}
                  className="absolute bottom-3 left-1/2 transform -translate-x-1/2 px-5 py-2 bg-gray-900 text-white font-semibold rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-105"
                >
                  Añadir al Carrito
                </button>
              </div>
              {/* Información del producto */}
              <div className="p-4 h-1/3 flex flex-col justify-between text-center">
                <div>
                  <h3 className="font-semibold text-lg text-gray-900 truncate">{prod.name}</h3>
                  <p className="text-gray-500 text-sm mb-2">{prod.category}</p>
                </div>
                <p className="text-xl font-bold text-gray-800">
                  ${prod.price.toFixed(2)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
};


const mujerProducts = [
  { name: "Chaqueta Biker", category: "Abrigos", price: 120.0, imageUrl: "saco2.jpeg" },
  { name: "Jeans Slim Fit", category: "Pantalones", price: 65.0, imageUrl: "pan2.png" },
  { name: "Top Cruzado", category: "Blusas", price: 45.0, imageUrl: "blusa2.png" },
  { name: "Botines Negros", category: "Calzado", price: 90.0, imageUrl: "zapato2.jpeg" },
  { name: "Falda Plisada", category: "Faldas", price: 125.0, imageUrl: "saco4.jpeg" },
  { name: "Blusa de Encaje", category: "Blusas", price: 50.0, imageUrl: "blusa3.png" },
   { name: "Falda Plisada", category: "Faldas", price: 65.0, imageUrl: "pan4.png" },
  { name: "Blusa de Encaje", category: "Blusas", price: 50.0, imageUrl: "pan3.png" },
];

const MujerPage = createPageWithProducts("Sección Mujer", mujerProducts);

const HombrePage = createPage("Sección Hombre", "Aquí irán tus productos de hombre, filtros, etc.");

const VentaPage = createPage("Sección Venta", "Aquí irán tus ofertas y productos en venta.");

const MasVendidosPage = createPage("Sección Más Vendidos", "Aquí irán tus productos más vendidos.");
const NuevoEnPage = createPage("Sección Nuevo En", "Aquí irán tus nuevos productos.");
const ColeccionesPage = createPage("Sección Colecciones", "Aquí irán tus colecciones especiales.");
const CartPage = createPage("Carrito de Compras", "Aquí se mostrarán los productos que el usuario agregue al carrito.");
const UserPage = () => (
  <div className="min-h-screen font-sans bg-gray-100">
    <Header />
    <main className="p-8 min-h-[calc(100vh-4rem)]">
      <UserForm />
    </main>
    <Footer />
  </div>
);
 
// --- APP ---
const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/mujer" element={<MujerPage />} />
        <Route path="/hombre" element={<HombrePage />} />
        <Route path="/venta" element={<VentaPage />} />
        <Route path="/mas-vendidos" element={<MasVendidosPage />} />
        <Route path="/nuevo-en" element={<NuevoEnPage />} />
        <Route path="/colecciones" element={<ColeccionesPage />} />
        <Route path="/carrito" element={<CartPage />} />
        <Route path="/usuario" element={<UserPage />} />
      </Routes>
    </Router>
  );
};

export default App;
