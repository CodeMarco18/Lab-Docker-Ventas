import React, { useEffect, useMemo, useState } from 'react';
import './App.css';

function App() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('success');

  const apiUrl = process.env.REACT_APP_API_URL || 'http://localhost:5000';

  const loadProducts = async () => {
    try {
      const res = await fetch(`${apiUrl}/api/products`);
      const data = await res.json();
      setProducts(data);
    } catch (error) {
      console.error('Error cargando productos:', error);
      setMessageType('error');
      setMessage('No se pudieron cargar los productos.');
    }
  };

  const loadOrders = async () => {
    try {
      const res = await fetch(`${apiUrl}/api/orders`);
      const data = await res.json();
      setOrders(data);
    } catch (error) {
      console.error('Error cargando pedidos:', error);
      setMessageType('error');
      setMessage('No se pudieron cargar los pedidos.');
    }
  };

  useEffect(() => {
    loadProducts();
    loadOrders();
  }, []);

  const createOrder = async (productId) => {
    try {
      const res = await fetch(`${apiUrl}/api/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          product_id: productId,
          quantity: 1
        })
      });

      const data = await res.json();

      if (res.ok) {
        setMessageType('success');
        setMessage(`Pedido registrado correctamente. ID: ${data.id}`);
        loadOrders();
      } else {
        setMessageType('error');
        setMessage(`Error: ${data.error}`);
      }
    } catch (error) {
      console.error('Error creando pedido:', error);
      setMessageType('error');
      setMessage('No se pudo registrar el pedido.');
    }

    setTimeout(() => setMessage(''), 3000);
  };

  const totalProducts = products.length;
  const totalOrders = orders.length;

  const totalQuantity = useMemo(() => {
    return orders.reduce((acc, order) => acc + Number(order.quantity || 0), 0);
  }, [orders]);

  const totalCatalogValue = useMemo(() => {
    return products.reduce((acc, product) => acc + Number(product.price || 0), 0);
  }, [products]);

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('es-PE', {
      style: 'currency',
      currency: 'PEN'
    }).format(Number(value));
  };

  const formatDate = (date) => {
    if (!date) return 'Sin fecha';
    return new Date(date).toLocaleString('es-PE');
  };

  return (
    <div className="app">
      <header className="topbar">
        <div>
          <p className="eyebrow">Panel administrativo</p>
          <h1>Sistema de Ventas</h1>
          <p className="subtitle">Gestión de productos y pedidos en tiempo real</p>
        </div>
        <div className="status-chip">Sistema operativo</div>
      </header>

      <main className="container">
        {message && (
          <div className={`alert ${messageType === 'error' ? 'alert-error' : 'alert-success'}`}>
            {message}
          </div>
        )}

        <section className="stats-grid">
          <div className="stat-card">
            <span className="stat-label">Productos</span>
            <strong>{totalProducts}</strong>
            <small>Catálogo disponible</small>
          </div>

          <div className="stat-card">
            <span className="stat-label">Pedidos</span>
            <strong>{totalOrders}</strong>
            <small>Órdenes registradas</small>
          </div>

          <div className="stat-card">
            <span className="stat-label">Unidades pedidas</span>
            <strong>{totalQuantity}</strong>
            <small>Cantidad total solicitada</small>
          </div>

          <div className="stat-card">
            <span className="stat-label">Valor del catálogo</span>
            <strong>{formatCurrency(totalCatalogValue)}</strong>
            <small>Suma de precios de productos</small>
          </div>
        </section>

        <section className="panel">
          <div className="panel-header">
            <div>
              <h2>Productos Disponibles</h2>
              <p>Seleccione un producto para registrar un pedido</p>
            </div>
            <span className="badge">{products.length} productos</span>
          </div>

          <div className="products-grid">
            {products.map((product) => (
              <div className="product-card" key={product.id}>
                <div className="product-top">
                  <span className="product-id">ID #{product.id}</span>
                  <span className="product-tag">Disponible</span>
                </div>

                <h3>{product.name}</h3>
                <p className="product-price">{formatCurrency(product.price)}</p>
                <p className="product-description">
                  Producto activo dentro del catálogo del sistema.
                </p>

                <button className="primary-btn" onClick={() => createOrder(product.id)}>
                  Comprar ahora
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="panel">
          <div className="panel-header">
            <div>
              <h2>Pedidos Registrados</h2>
              <p>Historial de transacciones realizadas en el sistema</p>
            </div>
            <span className="badge">{orders.length} pedidos</span>
          </div>

          {orders.length === 0 ? (
            <div className="empty-state">Aún no existen pedidos registrados.</div>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>ID Pedido</th>
                    <th>ID Producto</th>
                    <th>Cantidad</th>
                    <th>Estado</th>
                    <th>Fecha</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order.id}>
                      <td>#{order.id}</td>
                      <td>{order.product_id}</td>
                      <td>{order.quantity}</td>
                      <td>
                        <span className="table-status">Registrado</span>
                      </td>
                      <td>{formatDate(order.created_at)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;