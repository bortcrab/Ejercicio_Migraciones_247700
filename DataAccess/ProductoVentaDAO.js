const { ProductoVenta } = require('../models');

class ProductoVentaDAO {
  constructor() {}

  async crearProductoVenta(idventa, idproducto, cantidadvendida, subtotal, precioVenta) {
    try {
      const productoventa = await ProductoVenta.create({
        idventa,
        idproducto,
        cantidadvendida,
        subtotal,
        precioVenta,
      });
      return productoventa;
    } catch (error) {
      throw error;
    }
  }

  async obtenerProductosVenta() {
    try {
      const productosVenta = await ProductoVenta.findAll();
      return productosVenta;
    } catch (error) {
      throw error;
    }
  }

  async obtenerProductoVentaPorId(id) {
    try {
      const productoVenta = await ProductoVenta.findByPk(id);
      return productoVenta;
    } catch (error) {
      throw error;
    }
  }

  async actualizarProductoVenta(id, idventa, idproducto, cantidadvendida, subtotal, precioVenta) {
    try {
      await ProductoVenta.update(
        { idventa, idproducto, cantidadvendida, subtotal, precioVenta },
        { where: { id } }
      );
      const productoVentaActualizada = await ProductoVenta.findByPk(id);
      return productoVentaActualizada;
    } catch (error) {
      throw error;
    }
  }

  async eliminarProductoVenta(id) {
    try {
      const productoventa = await ProductoVenta.findByPk(id);
      if (!productoventa) {
        throw new Error('ProductoVenta no encontrada');
      }
      await productoventa.destroy();
      return 'ProductoVenta eliminada con éxito';
    } catch (error) {
      throw error;
    }
  }
}

module.exports = new ProductoVentaDAO();