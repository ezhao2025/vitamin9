import ProductList from './components/ProductList';
import Cart from './components/Cart';

function App() {
  return (
    // TODO 17: Create app layout
    <div>
      {/* Navbar */}
      <nav className="navbar navbar-dark bg-dark">
        <div className="container-fluid">
          <span className="navbar-brand mb-0 h1">🛒 Redux Shopping Cart</span>
        </div>
      </nav>

      {/* Main content: two-column layout */}
      <div className="container-fluid mt-4">
        <div className="row">
          {/* Products column (wider) */}
          <div className="col-md-8">
            <ProductList />
          </div>

          {/* Cart column */}
          <div className="col-md-4">
            <Cart />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
