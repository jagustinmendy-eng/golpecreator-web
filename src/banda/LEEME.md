Generan los fotogramas de la banda animada de la portada (assets/banda/*.webp) a partir de las ilustraciones
"Portada_Facebook_mostaza_1702x630.png" y "Portada_YouTube_2048x1152.png" (carpeta en la variable ILUSTRACIONES).
`mkdir -p out && python3 anim2.py` recorta a cada músico, mueve cabeza, brazos y cuerpo, y guarda 12 fotogramas en fila por músico en `out/`.
Necesita numpy, scipy, opencv-python-headless y pillow. No hace falta ejecutarlo para compilar la web.
