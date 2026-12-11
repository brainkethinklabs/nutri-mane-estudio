# NUTRI MANE ESTUDIO

Página estática de estudio para preparar un examen de nutrición clínica en cuatro días, ahora convertida en una experiencia de juego con una nutria nutricionista como mascota.

## Contenido

- Resumen organizado por 6 bloques temáticos.
- 48 flashcards con calificación y repaso local en el navegador.
- 24 preguntas de opción múltiple con explicación.
- 8 ejercicios de recuperación escrita para memorizar rutas y algoritmos.
- 4 modos arcade: Racha relámpago, Parejas nutritivas, Semáforo exprés y Caso clínico.
- Logo/mascota `assets/nutria-nutricionista.png` con fondo transparente.
- Plan de 4 días y temporizador de 25 minutos.
- Funciona sin backend y guarda el progreso en `localStorage`.

## Publicar en GitHub Pages

1. Crea un repositorio público, por ejemplo `nutri-mane-estudio`.
2. Descomprime el ZIP y sube todo su contenido a la raíz: HTML, CSS, JavaScript y la carpeta `assets`.
3. En GitHub abre `Settings → Pages`.
4. Selecciona `Deploy from a branch`, rama `main` y carpeta `/root`.
5. Guarda y espera a que GitHub muestre la URL pública.

El sitio es estático; no necesita Node, build ni variables de entorno.

## Uso en iPad

### Tu nutria, compañera virtual

La nutria aparece sobre todas las secciones y muestra mensajes de ánimo durante la práctica. Tócala para recibir otro mensaje, arrástrala para moverla o usa ⇄ para cambiarla de lado. El botón − la reduce y + la amplía. Se recuerdan su tamaño y posición en ese navegador. Los globos se retiran después de 12 segundos; la nutria sigue visible. Ofrece ánimo de forma espaciada y celebra las sesiones completadas. Respeta la preferencia de reducir movimiento.

- Diseño adaptable a vertical, horizontal y ventanas estrechas de Split View.
- Controles táctiles grandes, navegación inferior y márgenes para las zonas seguras.
- En tarjetas, toca para revelar y desliza lateralmente para cambiar.
- Modo oscuro, animaciones suaves y compatibilidad con la preferencia de reducir movimiento.
- En el arcade puedes activar “Racha sin límite de tiempo”.
- Las notas y el plan se guardan automáticamente en el navegador. “Guardar avance” descarga una copia JSON de respaldo.
- La racha cuenta días de práctica; los puntos cuentan respuestas y actividad.
- Con el sitio publicado, Safari permite usar Compartir → Añadir a pantalla de inicio.
- El progreso permanece en cada navegador/dispositivo; no hay sincronización entre equipos.

Esta revisión conserva la materia de la versión anterior. Es una mejora de interfaz y funcionamiento, sin una nueva validación académica de las transcripciones.

## Verificación de esta revisión

Se probaron las colas de tarjetas, la protección de calificar antes de revelar, la racha por fecha, las notas guardadas, el resultado del quiz y la finalización de los cuatro juegos. Se comprobó la vista en navegador a tamaños 820×1180, 1180×820, 768×1024 y 600×900; sin desbordamiento horizontal en los tamaños comprobados de 768 y 600 px. También se revisaron modo oscuro, búsqueda sin tildes y feedback del arcade. La prueba en Safari sobre un iPad físico está pendiente.

## Nota de uso

El contenido fue transcrito y ordenado desde fotografías manuscritas. Las cifras y protocolos pueden depender de la guía de la asignatura o del contexto clínico: confirma los valores exactos con la cátedra antes de usarlos fuera del estudio.

La mascota no tiene nombre propio: Nutri Mane Estudio es el nombre de la aplicación. Incluye seis ilustraciones PNG transparentes en assets/mascota: saludo, animo, pensando, apoyo, celebracion y descanso. Cada mensaje selecciona la pose correspondiente. Tocar a la nutria recorre mensajes con los seis gestos.

