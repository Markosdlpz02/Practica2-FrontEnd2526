# Buscador de Países con Next.js

Este proyecto es una práctica en la que he realizado una aplicación en **Next.js**, implementando navegación multipágina con rutas normales y dinámicas a partir de la API pública de **REST Countries**.

## Instalación y arranque

Para instalar las dependencias:

```bash
npm install
```

Para arrancar el proyecto:

```bash
npm run dev
```

## Funcionamiento del proyecto

La página principal muestra un listado de países con su **bandera**, **nombre común** y **población**. Además, incluye un buscador para filtrar países por nombre.

Al hacer clic sobre un país, se navega a una ruta dinámica del tipo:

```bash
/country/[name]
```

En esa página de detalle muestro información más específica del país, como:

- nombre oficial
- capital
- subregión
- lenguajes
- monedas

También añadí un enlace para volver a la página principal.

## Cómo he estructurado la navegación

He dividido la aplicación en dos pantallas principales:

- `/` → listado y buscador de países
- `/country/[name]` → detalle de un país concreto

Para la navegación entre ambas páginas utilizo `Link` de Next.js. La ruta dinámica la construyo con el nombre oficial del pais. He cogido el nombre oficial por el motivo de ser una clave única entre distintos países

## Problemas encontrados con la API

Uno de los primeros problemas fue el endpoint `/all`. Al principio esperaba que devolviera los países directamente, pero no estaba funcionando como necesitaba. Revisando la documentación vi que en este caso había que indicar los campos con `?fields=...`, por ejemplo:

```bash
/all?fields=name,flags,population
```

De esta forma pude cargar solo los datos necesarios para el listado inicial.

Otro punto importante fueron los datos anidados de la API, sobre todo en `languages` y `currencies`. Aquí encontré la principal dificultad del ejercicio, porque estos campos no vienen como arrays simples, sino como **objetos con claves dinámicas**.

Por ejemplo, en lugar de devolver algo como esto:

```ts
languages: ["Spanish", "English"]
```

la API devuelve algo más parecido a esto:

```ts
languages: {
  spa: "Spanish",
  eng: "English"
}
```

Y con las monedas ocurre algo similar:

```ts
currencies: {
  EUR: {
    name: "Euro"
  }
}
```

Esto me obligó a tiparlo de forma distinta en TypeScript. En el tipo del país no podía poner directamente un array, porque realmente la API devuelve un objeto. Por eso utilicé una estructura con claves dinámicas:

```ts
languages?: {
  [key: string]: string;
};

currencies?: {
  [key: string]: {
    name: string;
  };
};
```

Aquí `[key: string]` no significa que exista una propiedad llamada `key`, sino que el objeto puede tener cualquier clave de tipo string, como por ejemplo `spa`, `eng` o `EUR`. Esto era necesario porque no conocía qué claves concretas va a devolver la API para cada país.

A la hora de mostrar esos datos en pantalla, tampoco podía acceder a ellos como si fueran arrays normales. Por eso tuve que recorrer el objeto para extraer sus valores. En mi caso lo resolví usando `Object.keys(...)` y después accediendo al valor de cada clave para construir el texto que se muestra en la página.

## Resumen

En esta práctica he trabajado:

- navegación multipágina con Next.js
- rutas dinámicas
- consumo de una API pública
- manejo de datos anidados
- renderizado de listados y páginas de detalle
