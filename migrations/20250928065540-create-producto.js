'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  // Creamos la tabla de productos.
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('Productos', 'descripcion', {
      type: Sequelize.STRING,
      allowNull: true
    });
  },
  async down(queryInterface, Sequelize) {
    // Dropeamos la tabla de productos.
    await queryInterface.dropTable('Productos');
  }
};