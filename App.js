import React from 'react';
import { StyleSheet, Text, View, ScrollView } from 'react-native';

export default function App() {
  // --- a) Uso de funciones y variables ---
  const nombreUsuario = "Alex";

  const obtenerSaludo = (nombre) => {
    return `¡Hola, bienvenido de nuevo, ${nombre}!`;
  };

  // --- b) Estructuras condicionales ---
  const edad = 20;

  // --- c) Uso de bucles (Arreglo de productos) ---
  const productos = [
    { id: 1, nombre: 'Laptop Gamer', precio: '$1200' },
    { id: 2, nombre: 'Monitor 4K', precio: '$350' },
    { id: 3, nombre: 'Teclado Mecánico', precio: '$80' },
    { id: 4, nombre: 'Mouse Inalámbrico', precio: '$45' },
    { id: 5, nombre: 'Auriculares Pro', precio: '$150' },
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Fundamentos de React Native</Text>
        
        {/* Renderizado Punto A */}
        <Text style={styles.greeting}>{obtenerSaludo(nombreUsuario)}</Text>
        <Text style={styles.label}>Usuario activo: {nombreUsuario}</Text>
        
        <View style={styles.divider} />

        {/* Renderizado Punto B */}
        <Text style={styles.sectionTitle}>Estado de Cuenta:</Text>
        <Text style={styles.status}>
          {edad >= 18 ? "✅ Acceso Autorizado: Mayor de edad" : " Acceso Denegado: Menor de edad"}
        </Text>

        <View style={styles.divider} />

        {/* Renderizado Punto C (Bucle de productos) */}
        <Text style={styles.sectionTitle}>Catálogo de Productos:</Text>
        {productos.map((producto) => (
          <View key={producto.id} style={styles.productItem}>
            <Text style={styles.productName}>{producto.nombre}</Text>
            <Text style={styles.productPrice}>{producto.precio}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#f5f5f5',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 50,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 25,
    width: '90%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2c3e50',
    textAlign: 'center',
    marginBottom: 20,
  },
  greeting: {
    fontSize: 18,
    color: '#3498db',
    fontWeight: '600',
    textAlign: 'center',
  },
  label: {
    fontSize: 14,
    color: '#7f8c8d',
    textAlign: 'center',
    marginTop: 5,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#34495e',
    marginBottom: 10,
  },
  status: {
    fontSize: 15,
    color: '#27ae60',
    fontStyle: 'italic',
  },
  divider: {
    height: 1,
    backgroundColor: '#ecf0f1',
    marginVertical: 20,
  },
  productItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 0.5,
    borderBottomColor: '#eee',
  },
  productName: {
    fontSize: 15,
    color: '#333',
  },
  productPrice: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#e67e22',
  },
});