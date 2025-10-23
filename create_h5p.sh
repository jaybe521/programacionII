#!/bin/bash

# Script para crear el archivo .h5p
echo "Creando archivo H5P para curso de Inteligencia Artificial..."

# Crear directorio temporal
mkdir -p temp_h5p

# Copiar archivos necesarios
cp h5p.json temp_h5p/
cp -r content temp_h5p/
cp -r libraries temp_h5p/

# Crear archivo ZIP
cd temp_h5p
zip -r ../introduccion_ia.h5p *
cd ..

# Limpiar directorio temporal
rm -rf temp_h5p

echo "Archivo introduccion_ia.h5p creado exitosamente!"
echo "Puedes subir este archivo a tu curso de Moodle."