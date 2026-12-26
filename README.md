# Conversor de letras bonitas (Unicode)

Un conversor pequeño y sin dependencias que transforma texto normal en
letras decoradas para copiar y pegar, usando caracteres Unicode.
Funciona en el navegador y en Node.js.

No son fuentes: cada estilo es un conjunto de caracteres con su propio
código, así que el resultado se copia como texto y no hay que instalar
nada. Algunos dispositivos pueden no dibujar todos los caracteres y
mostrar cuadritos; en ese caso prueba un estilo más sencillo, como la
negrita.

## Uso en el navegador

Abre `index.html`, escribe tu texto y copia el estilo que te guste.

## Uso en JavaScript

```js
const { convert, convertAll } = require("./converter.js");

convert("Sofía", "cursiva");   // 𝓢𝓸𝓯𝓲́𝓪
convert("México 2026", "negrita");
convertAll("Renata");          // todos los estilos de una vez
```

## Estilos incluidos

Negrita, cursiva negrita, gótica, doble trazo, monoespaciada, burbuja,
ancha (aesthetic) y versalitas. La ñ y las vocales con tilde conservan
su marca. No todos los estilos tienen números: la cursiva y la gótica
dejan los dígitos como están, porque Unicode no tiene dígitos cursivos
ni góticos.

## Versión completa

Este repositorio es una versión mínima y abierta. El conversor completo,
con 721 estilos, contadores para Instagram y Facebook, símbolos y el
abecedario completo en 20 estilos, está en
[Letras Bonitas](https://letraschidas.mx/).

## Licencia

MIT
