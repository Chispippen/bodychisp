# Guía Práctica BodyChisp: Dominio Gratis, Link de Descarga y Monetización con Publicidad

## 1. Cómo subir BodyChisp con Dominio Gratis ($0 pesos) en 2 minutos

Tu aplicación **BodyChisp** está programada como **PWA Estática Autónoma**, lo que significa que puedes hospedarla gratis de por vida con certificado `HTTPS` (necesario para que se instale como App en Android y iPhone).

### Opción más rápida (Sin comandos — Solo arrastrar carpeta): **Netlify Drop**
1. Crea una cuenta gratuita en **[app.netlify.com](https://app.netlify.com/)** (puedes entrar con tu correo o Google).
2. Ve a **[app.netlify.com/drop](https://app.netlify.com/drop)**.
3. **Arrastra la carpeta `BodyChisp-App`** que está en tu **Escritorio** y suéltala en el recuadro de la página.
4. En 15 segundos estará en línea. Entra a *Site configuration → Change site name* y escribe `bodychisp` (o `bodychisp-app`).
5. ¡Listo! Ya tendrás:
   - **Link principal de tu App:** `https://bodychisp.netlify.app`
   - **Link oficial para bajar/instalar la App:** `https://bodychisp.netlify.app/descargar`

*(Alternativas también 100% gratuitas compatibles con tu carpeta: **Vercel** `bodychisp.vercel.app` y **Cloudflare Pages** `bodychisp.pages.dev`).*

---

## 2. Cómo ganar dinero con Publicidad, Proteínas, Suplementos y Medicamentos OTC

A diferencia de Google AdSense (que paga centavos por mil visitas y exige dominio `.com` de pago), **la venta directa de patrocinios contextuales y afiliados funciona desde el día 1 en tu dominio gratuito** y el **100% del dinero entra directo a tu cuenta**.

### A) Configura tu WhatsApp y Correo Comercial en la App
Abre el archivo `js/data/monetization.js` (con Bloc de Notas o tu editor) y pon tus datos reales arriba:
```js
whatsappNumber: '521TU_NUMERO_AQUI', // Ej. '5215512345678' (sin signo +)
contactEmail: 'tucorreo@gmail.com',
```
Así, cada vez que una tienda de suplementos, marca de proteínas, farmacia o fisioterapeuta pulse **"💼 Anúnciate / Contacto"** dentro de BodyChisp, el mensaje llegará directo a tu WhatsApp y correo.

### B) Las 4 formas más rentables de monetizar BodyChisp
1. **Patrocinio en `Fortalecer` (Proteínas, Creatina y Gimnasios):**
   - Cobra una renta mensual fija (ej. `$500 a $2,500 MXN/mes`) a una tienda de suplementos o marca de proteína Whey para aparecer debajo de todos los ejercicios de fortalecimiento.
2. **Patrocinio en `Rehabilitar` (Colágeno, Suplementos Articulares, Farmacias / OTC y Ortopedia):**
   - Justo debajo de la recomendación de suplementos aparece la tarjeta patrocinada. Ideal para marcas de colágeno hidrolizado, omega-3, geles tópicos de libre venta (OTC), rodilleras/tobilleras o clínicas de fisioterapia.
   - *Nota regulatoria recomendable:* Para medicamentos, anuncia únicamente **productos de libre venta (OTC)** o farmacias autorizadas evitando prometer curas médicas, manteniendo siempre el aviso de consultar al médico especialista que ya está incluido en la app.
3. **Links de Afiliado Inmediatos (Mercado Libre Afiliados / Amazon Afiliados):**
   - Incluso antes de conseguir tu primer anunciante directo, puedes registrarte gratis en *Mercado Libre Afiliados* o *Amazon Afiliados*, copiar tu link de afiliado de una **Proteína Whey** y de un **Colágeno Hidrolizado + Magnesio**, pegarlo en `externalUrl` dentro de `js/data/monetization.js` (`isPlaceholder: false`) y ganar comisión por cada bote que compren tus usuarios.
4. **Directorio de Médicos Especialistas y Fisioterapeutas por Ciudad:**
   - Cobra una suscripción mensual a fisioterapeutas o traumatólogos locales para aparecer como *"Especialista Recomendado en tu Zona"*.

### C) Cómo activar un anuncio pagado en 30 segundos
En `js/data/monetization.js`, cambia `isPlaceholder: true` a `false`:
```js
strengthProduct: {
  isPlaceholder: false,
  badge: 'Patrocinador Oficial',
  brand: 'Nombre de la Marca',
  title: 'Proteína Whey Isolate 100% — 15% OFF código BODYCHISP',
  description: 'Recupera y fortalece tus músculos más rápido. Envío a domicilio.',
  ctaText: '🛒 Comprar con descuento →',
  externalUrl: 'https://wa.me/521XXXXXXXXXX?text=Quiero%20la%20proteina%20de%20BodyChisp'
}
```
Luego vuelve a arrastrar tu carpeta a Netlify y el anuncio quedará publicado en todos los teléfonos al instante.
