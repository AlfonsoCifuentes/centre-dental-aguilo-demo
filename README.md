# ops/demos/centre-dental-aguilo/README.md

## Centre Dental Aguiló — Demo de Venta

**Estado:** ✔ BUILD COMPLETO — pendiente de deploy Vercel
**Creada:** 2026-04-27
**Tiempo de build:** ~20 min

---

### Datos del negocio

| Campo | Valor |
|-------|-------|
| Nombre | Centre Dental Aguiló |
| Dirección | Carrer Marià Aguiló, 127 Bajo — El Poblenou, Barcelona |
| Teléfono | 932 216 766 / 932 218 629 |
| Fundada | 1998 (+25 años) |
| Rating |  4.8/5 (61 reseñas) |
| Web actual | ❌ Sin web propia — oportunidad perfecta |

---

### Decisiones de diseño

- **Paleta:** `#1565C0` (azul institucional) + `#FFFFFF` + `#26A69A` (teal acento)
- **Tipografía:** Montserrat Bold (headings) + Inter Regular (body)
- **Stack:** HTML/CSS/JS vanilla puro (sin dependencias, carga < 1.5s)
- **Mobile-first:** Sticky CTA de llamada en móvil, nav colapsable, grids responsivos
- **UX sanitaria:** Forms accesibles, contact info visible, horario claro

### Secciones implementadas

1. **Nav fija** — scroll-aware + mobile menu + CTA llamada
2. **Hero** — pantalla completa, foto dental Unsplash, overlay azul, badge de rating
3. **Trust Bar** — 4 KPIs: 25 años, 4.8, especialistas, Poblenou
4. **Servicios** — grid 3×2 (6 tratamientos), card featured para estética dental
5. **Nosotros** — split 50/50 con foto, badge "25 años", bullet list de credenciales
6. **Galería** — grid asimétrico de 4 imágenes, hover zoom
7. **Opiniones** — 3 reviews con avatares, rating summary 4.8/5
8. **CTA Strip** — fondo teal, "revisión gratuita"
9. **Contacto** — form + dirección + horario + metro
10. **Mapa** — Google Maps embed Marià Aguiló 127
11. **Footer** — brand + links + contacto
12. **Sticky CTA móvil** — aparece al salir del hero en mobile

---

### Deploy Vercel

```bash
cd ops/demos/centre-dental-aguilo
vercel --prod
```

URL objetivo: `https://centre-dental-aguilo.vercel.app`

---

### Outreach

- Contactar por: teléfono directo (932 216 766) o presencia física (sin email público)
- Pitch: "Hemos visto que no tenéis web. En 25 años de experiencia y 4.8 merecéis mucho más. Os hemos preparado una demo."
- Tier estimado: **1500–3000€** (clínica dental establecida, sin web, alto rating)

