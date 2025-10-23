# Recurso H5P: Video Interactivo sobre ChatGPT (Introducción a la IA)

Este paquete `.h5p` contiene un Video Interactivo con 3 preguntas relacionadas con ChatGPT. Está pensado para subirse a Moodle (H5P) con las bibliotecas estándar ya instaladas.

## Contenido
- Video de YouTube (editable): "Introducción a ChatGPT".
- Interacciones:
  1. Elección única: ¿Qué es ChatGPT? (00:30)
  2. Verdadero/Falso: Generación de texto a partir de un prompt (01:35)
  3. Elección múltiple: Usos educativos (02:30)

## Cómo usar en Moodle
1. En Moodle como administrador/profesor, vaya a: Banco de contenido → Agregar → Subir un archivo H5P.
2. Suba el archivo: `Interactive-Video-ChatGPT.h5p` (lo generamos en esta carpeta).
3. Verifique que existan las bibliotecas:
   - H5P.InteractiveVideo
   - H5P.Video
   - H5P.SingleChoiceSet
   - H5P.TrueFalse
   - H5P.MultiChoice
   Si falta alguna, instálela desde h5p.org o permita que Moodle la instale al subir otro contenido que la incluya.
4. Edite el recurso si desea cambiar el video (YouTube o MP4) o los tiempos/posiciones de las preguntas.

## Cambiar el video
- Edite el contenido en Moodle y reemplace la URL de YouTube.
- Ajuste los tiempos de aparición de las preguntas según la nueva duración.

## Nota
Este `.h5p` no incluye la carpeta `libraries` para mantenerlo ligero; asume que las bibliotecas H5P anteriores ya están instaladas en su Moodle.
