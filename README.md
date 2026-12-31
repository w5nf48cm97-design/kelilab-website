# KeliLab

Catálogo web de We're Out!, GeoBlock y Kidsamelshine para kelilab.es.

## Contenido

Portada, fichas de las tres apps, imágenes de producto, búsqueda, filtros, galería de capturas y centro de privacidad.

La web es estática. No incorpora cuentas, formulario, publicidad, analítica ni fuentes externas. Las imágenes se sirven desde el propio sitio.

Los enlaces a Google Play se activan al configurar las URL oficiales de las fichas. GeoBlock tiene política propia en /privacidad/geoblock/, Kidsamelshine en /privacidad/kidsamelshine/ y el sitio en /privacidad/web/. El centro muestra el estado de cada documento. La política de GeoBlock describe la candidata actual: compras y ranking mundial pendientes; debe actualizarse al habilitar esas funciones.

La portada presenta a KeliLab como estudio de aplicaciones y juegos e incluye datos estructurados Organization y WebSite. Los perfiles sociales oficiales se añadirán cuando existan y se hayan confirmado; no se publican cuentas supuestas.

La política de Kidsamelshine no certifica el cumplimiento técnico del juego. Antes de publicarlo hay que enlazarla desde la app, revisar el manifiesto Android y los permisos/identificadores del SDK, resolver los requisitos de consentimiento aplicables y completar Seguridad de los datos. Los anuncios reales siguen pendientes de validación. No se incluye el identificador fiscal personal en este repositorio público.

## Construcción

    python3 scripts/build.py
    python3 scripts/check_site.py

No requiere paquetes externos. El resultado se genera en dist.

## Publicación

La rama main conserva las fuentes. La rama gh-pages contiene el resultado listo para servir.

En Settings → Pages, seleccionar Deploy from a branch, la rama gh-pages y la carpeta /(root).

Después de modificar las fuentes, regenerar dist y actualizar gh-pages con su contenido.

## Catálogo

Editar site.config.json para añadir las URL oficiales de Google Play. El constructor valida que sean fichas de play.google.com.

El archivo app-ads.txt solo se genera si se introduce la línea real que facilita AdMob. Nunca se publica un identificador de ejemplo.

## Imágenes

La imagen de GeoBlock fue aportada por su propietario. Los recursos de We're Out! proceden de sus repositorios. La marca gráfica de KeliLab se creó para esta web.

