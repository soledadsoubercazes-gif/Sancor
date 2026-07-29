var PRODUCTOS = {
    "crema": {
        nombre: "Crema de Leche",
        presentaciones: "Disponible en 200 ml y 360 ml",
        porcion: "15 ml (1½ cuchara sopera)",
        nota: "",
        filas: [
            ["Valor energético", "43 kcal (182 kJ)", "2%"],
            ["Carbohidratos", "0,5 g", "0%"],
            ["Proteínas", "0,3 g", "0%"],
            ["Grasas totales", "4,5 g", "8%"],
            ["Grasas saturadas", "2,9 g", "13%"],
            ["Grasas trans", "0 g", "—"],
            ["Fibra alimentaria", "0 g", "0%"],
            ["Sodio", "6,5 mg", "0%"]
        ]
    },
    "manteca": {
        nombre: "Manteca",
        presentaciones: "Disponible en 10 g, 100 g, 200 g y 500 g",
        porcion: "10 g (1 cuchara sopera)",
        nota: "No aporta cantidades significativas de hidratos de carbono.",
        filas: [
            ["Valor energético", "74 kcal (311 kJ)", "4%"],
            ["Grasas totales", "8,2 g", "15%"],
            ["Grasas saturadas", "5,1 g", "24%"],
            ["Grasas trans", "0,3 g", "—"],
            ["Sodio", "14 mg", "1%"]
        ]
    },
    "ddl-tradicional": {
        nombre: "Dulce de Leche Tradicional",
        presentaciones: "Disponible en 250 g, 400 g y 1 kg",
        porcion: "20 g (1 cucharada sopera)",
        nota: "No aporta cantidades significativas de fibra alimentaria.",
        filas: [
            ["Valor energético", "61 kcal (256 kJ)", "3%"],
            ["Carbohidratos", "11 g", "4%"],
            ["Proteínas", "1,2 g", "2%"],
            ["Grasas totales", "1,3 g", "2%"],
            ["Grasas saturadas", "0,8 g", "4%"],
            ["Grasas trans", "0 g", "—"],
            ["Sodio", "27 mg", "1%"]
        ]
    },
    "ddl-repostero": {
        nombre: "Dulce de Leche Repostero",
        presentaciones: "Disponible en 400 g",
        porcion: "20 g (1 cucharada sopera)",
        nota: "No aporta cantidades significativas de fibra alimentaria.",
        filas: [
            ["Valor energético", "62 kcal (260 kJ)", "3%"],
            ["Carbohidratos", "9,8 g", "3%"],
            ["Proteínas", "1,7 g", "2%"],
            ["Grasas totales", "1,8 g", "3%"],
            ["Grasas saturadas", "1,1 g", "5%"],
            ["Grasas trans", "0 g", "—"],
            ["Sodio", "33 mg", "1%"]
        ]
    },
    "leche-polvo-entera": {
        nombre: "Leche en polvo entera",
        presentaciones: "Disponible en 400 g y 800 g",
        porcion: "26 g (2 cdas.) = 200 ml reconstituida · 15 porciones/envase",
        nota: "No aporta cantidades significativas de fibra alimentaria.",
        filas: [
            ["Valor energético", "127 kcal (533 kJ)", "6%"],
            ["Carbohidratos", "9,9 g", "3%"],
            ["Proteínas", "6,8 g", "9%"],
            ["Grasas totales", "6,8 g", "12%"],
            ["Grasas saturadas", "4,2 g", "19%"],
            ["Grasas trans", "0 g", "—"],
            ["Sodio", "107 mg", "4%"],
            ["Calcio", "247 mg", "25%"],
            ["Fósforo", "203 mg", "29%"],
            ["Vitamina A", "128 mcg", "21%"],
            ["Vitamina D", "2 mcg", "40%"]
        ]
    },
    "leche-polvo-descremada": {
        nombre: "Leche en polvo descremada",
        presentaciones: "Disponible en 400 g",
        porcion: "20 g (2 cdas.) = 200 ml reconstituida · 20 porciones/envase",
        nota: "No aporta cantidades significativas de fibra alimentaria.",
        filas: [
            ["Valor energético", "72 kcal (304 kJ)", "4%"],
            ["Carbohidratos", "10 g", "3%"],
            ["Proteínas", "7,2 g", "10%"],
            ["Grasas totales", "0 g", "0%"],
            ["Grasas saturadas", "0 g", "0%"],
            ["Grasas trans", "0 g", "—"],
            ["Sodio", "112 mg", "5%"],
            ["Calcio", "248 mg", "25%"],
            ["Fósforo", "200 mg", "29%"],
            ["Vitamina A", "128 mcg", "21%"],
            ["Vitamina D", "2 mcg", "40%"]
        ]
    },
    "leche-entera-uat": {
        nombre: "Leche UAT entera con vitaminas",
        presentaciones: "Envase Tetra Brik con tapa · 1 L",
        porcion: "200 ml (1 vaso)",
        nota: "No aporta cantidades significativas de fibra alimentaria.",
        filas: [
            ["Valor energético", "116 kcal (489 kJ)", "6%"],
            ["Carbohidratos", "9,6 g", "3%"],
            ["Proteínas", "6 g", "8%"],
            ["Grasas totales", "6 g", "11%"],
            ["Grasas saturadas", "3,9 g", "18%"],
            ["Grasas trans", "0 g", "—"],
            ["Sodio", "118 mg", "5%"],
            ["Calcio", "220 mg", "22%"],
            ["Fósforo", "170 mg", "24%"],
            ["Vitamina A", "150 mcg", "25%"],
            ["Vitamina D", "1,5 mcg", "30%"]
        ]
    },
    "leche-descremada-uat": {
        nombre: "Leche parcialmente descremada",
        presentaciones: "Envase Tetra Brik con tapa · 1 L",
        porcion: "200 ml (1 vaso)",
        nota: "No aporta cantidades significativas de fibra alimentaria.",
        filas: [
            ["Valor energético", "73 kcal (307 kJ)", "4%"],
            ["Carbohidratos", "9,6 g", "3%"],
            ["Proteínas", "6,0 g", "8%"],
            ["Grasas totales", "1,2 g", "2%"],
            ["Grasas saturadas", "0,7 g", "3%"],
            ["Grasas trans", "0 g", "—"],
            ["Sodio", "124 mg", "5%"],
            ["Calcio", "220 mg", "22%"],
            ["Fósforo", "190 mg", "27%"],
            ["Vitamina A", "150 mcg", "25%"],
            ["Vitamina D", "1,5 mcg", "30%"]
        ]
    },
    "leche-facil-digestion-uat": {
        nombre: "Leche 0% Lactosa Fácil Digestión",
        presentaciones: "Envase Tetra Brik con tapa · 1 L",
        porcion: "200 ml (1 vaso)",
        nota: "No aporta cantidades significativas de fibra alimentaria.",
        filas: [
            ["Valor energético", "89 kcal (375 kJ)", "4%"],
            ["Carbohidratos", "9,6 g", "3%"],
            ["Proteínas", "6,0 g", "8%"],
            ["Grasas totales", "3,0 g", "5%"],
            ["Grasas saturadas", "1,9 g", "9%"],
            ["Grasas trans", "0 g", "—"],
            ["Sodio", "124 mg", "5%"],
            ["Calcio", "220 mg", "22%"],
            ["Fósforo", "190 mg", "27%"],
            ["Vitamina A", "150 mcg", "25%"],
            ["Vitamina D", "1,5 mcg", "30%"]
        ]
    },
    "leche-saborizada": {
        nombre: "Chocolatada",
        presentaciones: "Disponible en 250 ml y 1 L",
        porcion: "200 ml (1 vaso)",
        nota: "",
        filas: [
            ["Valor energético", "136 kcal (573 kJ)", "7%"],
            ["Carbohidratos", "22 g", "7%"],
            ["Proteínas", "5,8 g", "8%"],
            ["Grasas totales", "2,8 g", "5%"],
            ["Grasas saturadas", "1,8 g", "8%"],
            ["Grasas trans", "0 g", "—"],
            ["Fibra alimentaria", "0,6 g", "—"],
            ["Sodio", "130 mg", "5%"],
            ["Calcio", "200 mg", "20%"],
            ["Fósforo", "170 mg", "24%"],
            ["Vitamina A", "150 mcg", "25%"],
            ["Vitamina D", "2 mcg", "40%"]
        ]
    },
    "cremosisimo": {
        nombre: "Queso Cremosísimo",
        presentaciones: "Disponible en horma, ½ horma y ⅛ horma",
        porcion: "30 g (1 rebanada)",
        nota: "No aporta cantidades significativas de carbohidratos y fibra alimentaria.",
        filas: [
            ["Valor energético", "98 kcal (412 kJ)", "5%"],
            ["Proteínas", "5,7 g", "8%"],
            ["Grasas totales", "8,4 g", "14%"],
            ["Grasas saturadas", "5,4 g", "25%"],
            ["Grasas trans", "0,3 g", "—"],
            ["Sodio", "120 mg", "5%"],
            ["Calcio", "210 mg", "21%"],
            ["Vitamina A", "78 mcg", "13%"]
        ]
    },
    "porsalut": {
        nombre: "Queso Por Salut",
        presentaciones: "Disponible en horma, ½ horma y ⅛ horma",
        porcion: "30 g (1 rebanada)",
        nota: "No aporta cantidades significativas de carbohidratos y fibra alimentaria.",
        filas: [
            ["Valor energético", "93 kcal (391 kJ) 5%", "—"],
            ["Proteínas", "6,3 g 8%", "—"],
            ["Grasas totales", "7,5 g 14%", "—"],
            ["Grasas saturadas", "4,8 g 22%", "—"],
            ["Grasas trans", "0,3 g —", "—"],
            ["Sodio", "120 mg 5%", "—"],
            ["Calcio", "210 mg 21%", "—"],
            ["Vitamina A", "72 mcg 12%", "—"]
        ]
    },
    "cremoso": {
        nombre: "Queso Cremoso",
        presentaciones: "Disponible en horma, ½ horma y ⅛ horma",
        porcion: "30 g (1 rebanada)",
        nota: "No aporta cantidades significativas de carbohidratos ni fibra alimentaria.",
        filas: [
            ["Valor energético", "93 kcal = 391 kJ", "5%"],
            ["Proteínas", "6,3 g", "8%"],
            ["Grasas totales", "7,5 g", "14%"],
            ["Grasas saturadas", "4,8 g", "22%"],
            ["Grasas trans", "0,3 g", "—"],
            ["Sodio", "120 mg", "5%"],
            ["Calcio", "210 mg", "21%"],
            ["Vitamina A", "72 mcg", "12%"]
        ]
    },
    "mozzarella": {
        nombre: "Queso Mozzarella",
        presentaciones: "Única presentación: barra",
        porcion: "30 g (1½ rebanada)",
        nota: "No aporta cantidades significativas de carbohidratos y fibra alimentaria.",
        filas: [
            ["Valor energético", "98 kcal (412 kJ)", "5%"],
            ["Proteínas", "7,5 g", "10%"],
            ["Grasas totales", "7,5 g", "14%"],
            ["Grasas saturadas", "4,8 g", "22%"],
            ["Grasas trans", "0,3 g", "—"],
            ["Sodio", "108 mg", "5%"],
            ["Calcio", "201 mg", "20%"],
            ["Vitamina A", "72 mcg", "12%"]
        ]
    },
    "fontina": {
        nombre: "Queso Fontina",
        presentaciones: "Única presentación: horma",
        porcion: "30 g (1 rebanada)",
        nota: "No aporta cantidades significativas de carbohidratos y fibra alimentaria.",
        filas: [
            ["Valor energético", "111 kcal (466 kJ)", "6%"],
            ["Proteínas", "8,1 g", "11%"],
            ["Grasas totales", "8,7 g", "16%"],
            ["Grasas saturadas", "5,6 g", "25%"],
            ["Grasas trans", "0,3 g", "—"],
            ["Sodio", "144 mg", "6%"],
            ["Calcio", "264 mg", "26%"],
            ["Vitamina A", "78 mcg", "13%"]
        ]
    },
    "fynbo": {
        nombre: "Queso Fynbo",
        presentaciones: "Única presentación: horma",
        porcion: "30 g (1 rebanada)",
        nota: "No aporta cantidades significativas de carbohidratos y fibra alimentaria.",
        filas: [
            ["Valor energético", "107 kcal (449 kJ)", "5%"],
            ["Proteínas", "7,2 g", "10%"],
            ["Grasas totales", "8,7 g", "16%"],
            ["Grasas saturadas", "5,6 g", "25%"],
            ["Grasas trans", "0,3 g", "—"],
            ["Sodio", "144 mg", "6%"],
            ["Calcio", "234 mg", "23%"],
            ["Vitamina A", "90 mcg", "15%"]
        ]
    },
    "pategras": {
        nombre: "Queso Pategrás",
        presentaciones: "Única presentación: horma",
        porcion: "30 g (1 rebanada)",
        nota: "No aporta cantidades significativas de carbohidratos y fibra alimentaria.",
        filas: [
            ["Valor energético", "111 kcal (466 kJ)", "6%"],
            ["Proteínas", "8,1 g", "11%"],
            ["Grasas totales", "8,7 g", "16%"],
            ["Grasas saturadas", "5,6 g", "25%"],
            ["Grasas trans", "0,3 g", "—"],
            ["Sodio", "144 mg", "6%"],
            ["Calcio", "264 mg", "26%"],
            ["Vitamina A", "78 mcg", "13%"]
        ]
    },
    "sardo": {
        nombre: "Queso Sardo",
        presentaciones: "Única presentación: horma",
        porcion: "30 g (1 rebanada)",
        nota: "No aporta cantidades significativas de carbohidratos y fibra alimentaria.",
        filas: [
            ["Valor energético", "113 kcal (462 kJ)", "5%"],
            ["Proteínas", "10 g", "13%"],
            ["Grasas totales", "8,1 g", "15%"],
            ["Grasas saturadas", "5,2 g", "24%"],
            ["Grasas trans", "0,3 g", "—"],
            ["Sodio", "246 mg", "10%"],
            ["Calcio", "270 mg", "27%"],
            ["Vitamina A", "81 mcg", "14%"]
        ]
    },
    "reggianito": {
        nombre: "Queso Reggianito",
        presentaciones: "Única presentación: horma",
        porcion: "30 g (1 rebanada)",
        nota: "No aporta cantidades significativas de carbohidratos y fibra alimentaria.",
        filas: [
            ["Valor energético", "110 kcal (462 kJ)", "5%"],
            ["Proteínas", "11 g", "15%"],
            ["Grasas totales", "7,5 g", "14%"],
            ["Grasas saturadas", "4,8 g", "22%"],
            ["Grasas trans", "0,3 g", "—"],
            ["Sodio", "246 mg", "10%"],
            ["Calcio", "270 mg", "27%"],
            ["Vitamina A", "81 mcg", "14%"]
        ]
    },
    "gouda-ch": {
        nombre: "Corazón de Horma Gouda",
        presentaciones: "Única presentación: bolsa de 280 g",
        porcion: "30 g (1 rebanada)",
        nota: "No aporta cantidades significativas de carbohidratos y fibra alimentaria.",
        filas: [
            ["Valor energético", "111 kcal (466 kJ)", "6%"],
            ["Proteínas", "8,1 g", "11%"],
            ["Grasas totales", "8,7 g", "16%"],
            ["Grasas saturadas", "5,6 g", "25%"],
            ["Grasas trans", "0,3 g", "—"],
            ["Sodio", "144 mg", "6%"],
            ["Calcio", "264 mg", "26%"],
            ["Vitamina A", "78 mcg", "13%"]
        ]
    },
    "reggianito-ch": {
        nombre: "Corazón de Horma Reggianito",
        presentaciones: "Única presentación: bolsa de 240 g",
        porcion: "30 g (1 rebanada)",
        nota: "No aporta cantidades significativas de carbohidratos y fibra alimentaria.",
        filas: [
            ["Valor energético", "110 kcal (462 kJ)", "5%"],
            ["Proteínas", "11 g", "15%"],
            ["Grasas totales", "7,5 g", "14%"],
            ["Grasas saturadas", "4,8 g", "22%"],
            ["Grasas trans", "0,3 g", "—"],
            ["Sodio", "246 mg", "10%"],
            ["Calcio", "270 mg", "27%"],
            ["Vitamina A", "81 mcg", "14%"]
        ]
    },
    "pategras-ch": {
        nombre: "Corazón de Horma Pategrás",
        presentaciones: "Única presentación: bolsa de 240 g",
        porcion: "30 g (1 rebanada)",
        nota: "No aporta cantidades significativas de carbohidratos y fibra alimentaria.",
        filas: [
            ["Valor energético", "111 kcal (466 kJ)", "6%"],
            ["Proteínas", "8,1 g", "11%"],
            ["Grasas totales", "8,7 g", "16%"],
            ["Grasas saturadas", "5,6 g", "25%"],
            ["Grasas trans", "0,3 g", "—"],
            ["Sodio", "144 mg", "6%"],
            ["Calcio", "264 mg", "26%"],
            ["Vitamina A", "78 mcg", "13%"]
        ]
    },
    "cheddar-fetas": {
        nombre: "Quesabores Cheddar en fetas",
        presentaciones: "Presentación de 160 g · 10 fetas",
        porcion: "30 g (1½ rebanada)",
        nota: "No aporta cantidades significativas de fibra alimentaria.",
        filas: [
            ["Valor energético", "79 kcal = 340 kJ", "4%"],
            ["Carbohidratos", "3,0 g", "1%"],
            ["Proteínas", "4,5 g", "6%"],
            ["Grasas totales", "5,4 g", "10%"],
            ["Grasas saturadas", "3,5 g", "16%"],
            ["Grasas trans", "0,3 g", "—"],
            ["Sodio", "240 mg", "10%"],
            ["Calcio", "252 mg", "25%"],
            ["Vitamina A", "120 mcg", "20%"],
            ["Vitamina D", "1 mcg", "20%"]
        ]
    },
    "danbo-fetas": {
        nombre: "Quesabores Danbo en fetas",
        presentaciones: "Presentación de 160 g · 10 fetas",
        porcion: "30 g (1½ rebanada)",
        nota: "No aporta cantidades significativas de carbohidratos ni fibra alimentaria.",
        filas: [
            ["Valor energético", "111 kcal = 466 kJ", "6%"],
            ["Proteínas", "8,1 g", "11%"],
            ["Grasas totales", "8,7 g", "16%"],
            ["Grasas saturadas", "5,6 g", "25%"],
            ["Grasas trans", "0,3 g", "—"],
            ["Sodio", "144 mg", "6%"],
            ["Calcio", "264 mg", "26%"],
            ["Vitamina A", "78 mcg", "13%"]
        ]
    },
    "pategras-fetas": {
        nombre: "Quesabores Pategrás en fetas",
        presentaciones: "Presentación de 160 g · 10 fetas",
        porcion: "30 g (1½ rebanada)",
        nota: "No aporta cantidades significativas de carbohidratos ni fibra alimentaria.",
        filas: [
            ["Valor energético", "111 kcal = 466 kJ", "6%"],
            ["Proteínas", "8,1 g", "11%"],
            ["Grasas totales", "8,7 g", "16%"],
            ["Grasas saturadas", "5,6 g", "25%"],
            ["Grasas trans", "0,3 g", "—"],
            ["Sodio", "144 mg", "6%"],
            ["Calcio", "264 mg", "26%"],
            ["Vitamina A", "78 mcg", "13%"]
        ]
    },
    "cuatro-quesos": {
        nombre: "Quesabores 4 Quesos en hebras",
        presentaciones: "Única presentación: sachet de 150 g",
        porcion: "10 g (1 cucharada sopera)",
        nota: "No aporta cantidades significativas de carbohidratos y fibra alimentaria.",
        filas: [
            ["Valor energético", "36 kcal (151 kJ)", "2%"],
            ["Proteínas", "2,9 g", "4%"],
            ["Grasas totales", "2,7 g", "5%"],
            ["Grasas saturadas", "1,7 g", "8%"],
            ["Grasas trans", "0", "—"],
            ["Sodio", "48 mg", "2%"],
            ["Calcio", "80 mg", "8%"],
            ["Vitamina A", "27 mcg", "5%"]
        ]
    },
    "cuatro-quesos-light": {
        nombre: "Quesabores 4 Quesos Light",
        presentaciones: "Única presentación: sachet de 150 g",
        porcion: "10 g (1 cucharada sopera)",
        nota: "No aporta cantidades significativas de carbohidratos, grasas trans y fibra alimentaria.",
        filas: [
            ["Valor energético", "29 kcal (122 kJ)", "1%"],
            ["Proteínas", "3,2 g", "4%"],
            ["Grasas totales", "1,8 g", "3%"],
            ["Grasas saturadas", "1,2 g", "5%"],
            ["Colesterol", "5 mg", "—"],
            ["Sodio", "40 mg", "[el sitio dice \"40 mcg\" — es typo]"],
            ["Calcio", "70 mg", "7%"]
        ]
    },
    "provolone-pategras": {
        nombre: "Quesabores Provolone y Pategrás",
        presentaciones: "Única presentación: sachet de 150 g",
        porcion: "10 g (1 cucharada sopera)",
        nota: "No aporta cantidades significativas de carbohidratos y fibra alimentaria.",
        filas: [
            ["Valor energético", "36 kcal (151 kJ)", "2%"],
            ["Proteínas", "2,9 g", "4%"],
            ["Grasas totales", "2,7 g", "5%"],
            ["Grasas saturadas", "1,7 g", "8%"],
            ["Grasas trans", "0", "—"],
            ["Sodio", "66 mg", "3%"],
            ["Calcio", "80 mg", "8%"],
            ["Vitamina A", "27 mcg", "5%"]
        ]
    },
    "provolone-pategras-light": {
        nombre: "Quesabores Provolone y Pategrás Light",
        presentaciones: "Única presentación: sachet de 150 g",
        porcion: "10 g (1 cucharada sopera)",
        nota: "No aporta cantidades significativas de carbohidratos, grasas trans y fibra alimentaria.",
        filas: [
            ["Valor energético", "31 kcal (130 kJ)", "2%"],
            ["Proteínas", "3,3 g", "4%"],
            ["Grasas totales", "2,0 g", "4%"],
            ["Grasas saturadas", "1,3 g", "6%"],
            ["Colesterol", "6 mg", "—"],
            ["Sodio", "66 mg", "[el sitio dice \"66 mcg\" — es typo]"],
            ["Calcio", "80 mg", "8%"]
        ]
    },
    "fontina-fundido": {
        nombre: "Queso Fundido Fontina",
        presentaciones: "Caja de 100 g en porciones triangulares",
        porcion: "30 g (2 rebanadas)",
        nota: "No aporta cantidades significativas de carbohidratos y fibra alimentaria.",
        filas: [
            ["Valor energético", "77 kcal (323 kJ)", "4%"],
            ["Proteínas", "3,6 g", "5%"],
            ["Grasas totales", "6,6 g", "12%"],
            ["Grasas saturadas", "4,2 g", "19%"],
            ["Grasas trans", "0 g", "—"],
            ["Sodio", "300 mg", "13%"],
            ["Calcio", "111 mg", "11%"],
            ["Vitamina A", "60 mcg", "10%"]
        ]
    },
    "jamon-fundido": {
        nombre: "Queso Fundido Jamón",
        presentaciones: "Caja de 100 g en porciones triangulares",
        porcion: "30 g (2 rebanadas)",
        nota: "No aporta cantidades significativas de carbohidratos y fibra alimentaria.",
        filas: [
            ["Valor energético", "77 kcal (323 kJ)", "4%"],
            ["Proteínas", "3,6 g", "5%"],
            ["Grasas totales", "6,6 g", "12%"],
            ["Grasas saturadas", "4,2 g", "19%"],
            ["Grasas trans", "0 g", "—"],
            ["Sodio", "300 mg", "13%"],
            ["Calcio", "111 mg", "11%"],
            ["Vitamina A", "60 mcg", "10%"]
        ]
    },
    "reggianito-rallado": {
        nombre: "Queso Rallado Reggianito",
        presentaciones: "Disponible en 8 g, 40 g, 100 g, 190 g y 500 g",
        porcion: "10 g (1 cucharada sopera)",
        nota: "No aporta cantidades significativas de carbohidratos y fibra alimentaria.",
        filas: [
            ["Valor energético", "47 kcal (197 kJ)", "2%"],
            ["Proteínas", "4,5 g", "6%"],
            ["Grasas totales", "3,2 g", "6%"],
            ["Grasas saturadas", "2,1 g", "9%"],
            ["Grasas trans", "0", "—"],
            ["Sodio", "140 mg", "6%"],
            ["Calcio", "130 mg", "13%"],
            ["Vitamina A", "33 mcg", "6%"]
        ]
    },
    "azul": {
        nombre: "Queso Azul",
        presentaciones: "Única presentación: horma",
        porcion: "30 g (1 rebanada)",
        nota: "No aporta cantidades significativas de carbohidratos y fibra alimentaria.",
        filas: [
            ["Valor energético", "106 kcal (445 kJ)", "5%"],
            ["Proteínas", "6,3 g", "8%"],
            ["Grasas totales", "9,0 g", "16%"],
            ["Grasas saturadas", "5,8 g", "26%"],
            ["Grasas trans", "0 g", "—"],
            ["Sodio", "300 mg", "13%"],
            ["Calcio", "153 mg", "15%"],
            ["Vitamina A", "72 mcg", "12%"]
        ]
    },
    "mendicrim-original": {
        nombre: "Mendicrim Original",
        presentaciones: "Pote de 300 g",
        porcion: "30 g (1 cucharada sopera)",
        nota: "",
        filas: [
            ["Valor energético", "65 kcal = 273 kJ", "3%"],
            ["Carbohidratos", "1,3 g", "0%"],
            ["Proteínas", "1,5 g", "2%"],
            ["Grasas totales", "6 g", "11%"],
            ["Grasas saturadas", "3,6 g", "16%"],
            ["Grasas trans", "0,2 g", "—"],
            ["Fibra alimentaria", "0 g", "0%"],
            ["Sodio", "15 mg", "1%"]
        ]
    },
    "mendicrim-cremoso": {
        nombre: "Mendicrim Cremoso",
        presentaciones: "Pote de 300 g",
        porcion: "30 g (1 cucharada sopera)",
        nota: "",
        filas: [
            ["Valor energético", "65 kcal = 273 kJ", "3%"],
            ["Carbohidratos", "1,4 g", "0%"],
            ["Proteínas", "2 g", "3%"],
            ["Grasas totales", "5,7 g", "10%"],
            ["Grasas saturadas", "3,5 g", "16%"],
            ["Grasas trans", "0,2 g", "—"],
            ["Fibra alimentaria", "0 g", "0%"],
            ["Sodio", "63 mg", "3%"]
        ]
    },
    "mendicrim-light": {
        nombre: "Mendicrim Cremoso Light",
        presentaciones: "Pote de 300 g",
        porcion: "30 g (1 cucharada sopera)",
        nota: "",
        filas: [
            ["Valor energético", "40 kcal = 168 kJ", "2%"],
            ["Carbohidratos", "2,3 g", "1%"],
            ["Proteínas", "2,4 g", "3%"],
            ["Grasas totales", "2,4 g", "4%"],
            ["Grasas saturadas", "1,5 g", "7%"],
            ["Grasas monoinsaturadas", "0,6 g", "—"],
            ["Grasas poliinsaturadas", "0,1 g", "—"],
            ["Colesterol", "7,2 mg", "—"],
            ["Grasas trans", "0,1 g", "—"],
            ["Fibra alimentaria", "0 g", "0%"],
            ["Sodio", "71 mg", "3%"],
            ["Calcio", "57 mg", "6%"]
        ]
    },
    "tholem-clasico": {
        nombre: "Tholem Clásico",
        presentaciones: "Pote de 190 g",
        porcion: "30 g (3 cucharadas)",
        nota: "No aporta cantidades significativas de grasas trans ni fibra alimentaria.",
        filas: [
            ["Valor energético", "45 kcal = 185 kJ", "2%"],
            ["Carbohidratos", "0,6 g", "0%"],
            ["Proteínas", "3,3 g", "4%"],
            ["Grasas totales", "3,3 g", "6%"],
            ["Grasas saturadas", "2,1 g", "10%"],
            ["Sodio", "240 mg", "10%"],
            ["Calcio", "96 mg", "10%"],
            ["Vitamina A", "42 mcg", "7%"]
        ]
    },
    "tholem-light": {
        nombre: "Tholem Clásico Light",
        presentaciones: "Pote de 190 g",
        porcion: "50 g (5 cucharadas)",
        nota: "No aporta cantidades significativas de grasas trans ni fibra alimentaria.",
        filas: [
            ["Valor energético", "64 kcal = 269 kJ", "2%"],
            ["Carbohidratos", "1,0 g", "0%"],
            ["Proteínas", "5,5 g", "7%"],
            ["Grasas totales", "4,2 g", "8%"],
            ["Grasas saturadas", "2,7 g", "12%"],
            ["Grasas monoinsaturadas", "1,0 g", "—"],
            ["Grasas poliinsaturadas", "0,1 g", "—"],
            ["Colesterol", "13 mg", "—"],
            ["Sodio", "400 mg", "17%"],
            ["Calcio", "188 mg", "19%"],
            ["Vitamina A", "50 mcg", "8%"]
        ]
    },
    "tholem-jamon": {
        nombre: "Tholem Jamón de la Sierra",
        presentaciones: "Pote de 190 g",
        porcion: "30 g (3 cucharadas)",
        nota: "No aporta cantidades significativas de grasas trans ni fibra alimentaria.",
        filas: [
            ["Valor energético", "45 kcal = 185 kJ", "2%"],
            ["Carbohidratos", "0,6 g", "0%"],
            ["Proteínas", "3,3 g", "4%"],
            ["Grasas totales", "3,3 g", "6%"],
            ["Grasas saturadas", "2,1 g", "10%"],
            ["Sodio", "240 mg", "10%"],
            ["Calcio", "96 mg", "10%"],
            ["Vitamina A", "42 mcg", "7%"]
        ]
    },
    "tholem-salame": {
        nombre: "Tholem Salame de Milán",
        presentaciones: "Pote de 190 g",
        porcion: "30 g (3 cucharadas)",
        nota: "No aporta cantidades significativas de grasas trans ni fibra alimentaria.",
        filas: [
            ["Valor energético", "45 kcal = 185 kJ", "2%"],
            ["Carbohidratos", "0,6 g", "0%"],
            ["Proteínas", "3,3 g", "4%"],
            ["Grasas totales", "3,3 g", "6%"],
            ["Grasas saturadas", "2,1 g", "10%"],
            ["Sodio", "240 mg", "10%"],
            ["Calcio", "96 mg", "10%"],
            ["Vitamina A", "42 mcg", "7%"]
        ]
    },
    "tholem-cheddar": {
        nombre: "Tholem Cheddar",
        presentaciones: "Pote de 190 g",
        porcion: "30 g (3 cucharadas)",
        nota: "No aporta cantidades significativas de grasas trans ni fibra alimentaria.",
        filas: [
            ["Valor energético", "45 kcal = 185 kJ", "2%"],
            ["Carbohidratos", "0,6 g", "0%"],
            ["Proteínas", "3,3 g", "4%"],
            ["Grasas totales", "3,3 g", "6%"],
            ["Grasas saturadas", "2,1 g", "10%"],
            ["Sodio", "240 mg", "10%"],
            ["Calcio", "96 mg", "10%"],
            ["Vitamina A", "42 mcg", "7%"]
        ]
    }
};

document.addEventListener("DOMContentLoaded", function () {

    var ficha = document.getElementById("ficha");
    if (!ficha) {
        return;
    }

    var titulo = document.getElementById("ficha-titulo");
    var presentaciones = document.getElementById("ficha-presentaciones");
    var porcion = document.getElementById("ficha-porcion");
    var cuerpo = document.getElementById("ficha-filas");
    var nota = document.getElementById("ficha-nota");

    ficha.addEventListener("show.bs.modal", function (evento) {

        var boton = evento.relatedTarget;
        if (!boton) {
            return;
        }

        var producto = PRODUCTOS[boton.getAttribute("data-producto")];
        if (!producto) {
            return;
        }

        titulo.textContent = producto.nombre;
        presentaciones.textContent = producto.presentaciones;
        porcion.textContent = "Porción: " + producto.porcion;

        cuerpo.textContent = "";

        producto.filas.forEach(function (fila) {
            var tr = document.createElement("tr");

            var th = document.createElement("th");
            th.setAttribute("scope", "row");
            th.textContent = fila[0];
            tr.appendChild(th);

            var cantidad = document.createElement("td");
            cantidad.textContent = fila[1];
            tr.appendChild(cantidad);

            var vd = document.createElement("td");
            vd.textContent = fila[2];
            tr.appendChild(vd);

            cuerpo.appendChild(tr);
        });

        nota.textContent = producto.nota;
        nota.hidden = (producto.nota === "");
    });

});

document.addEventListener("DOMContentLoaded", function () {

    var buscador = document.querySelector(".buscador");
    var campo = document.getElementById("buscar");
    var resultados = document.getElementById("buscador-resultados");

    if (!buscador || !campo || !resultados) {
        return;
    }

    buscador.classList.add("activo");

    var indice = [];

    document.querySelectorAll(".producto").forEach(function (tarjeta) {
        var titulo = tarjeta.querySelector("h3");
        var seccion = tarjeta.closest("section");

        if (titulo && tarjeta.id) {
            indice.push({
                nombre: titulo.textContent.trim(),
                categoria: seccion ? seccion.querySelector("h2").textContent.trim() : "",
                destino: "#" + tarjeta.id
            });
        }
    });

    function normalizar(texto) {
        return texto
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "");
    }

    function cerrar() {
        resultados.hidden = true;
        resultados.textContent = "";
    }

    function buscar() {
        var texto = normalizar(campo.value.trim());

        if (texto.length < 2) {
            cerrar();
            return;
        }

        var encontrados = indice.filter(function (producto) {
            return normalizar(producto.nombre).indexOf(texto) !== -1;
        }).slice(0, 8);

        resultados.textContent = "";

        if (encontrados.length === 0) {
            var vacio = document.createElement("li");
            vacio.className = "buscador-vacio";
            vacio.textContent = "No encontramos productos con ese nombre.";
            resultados.appendChild(vacio);
        } else {
            encontrados.forEach(function (producto) {
                var item = document.createElement("li");
                var enlace = document.createElement("a");

                enlace.href = producto.destino;
                enlace.textContent = producto.nombre;

                var categoria = document.createElement("span");
                categoria.textContent = producto.categoria;
                enlace.appendChild(categoria);

                item.appendChild(enlace);
                resultados.appendChild(item);
            });
        }

        resultados.hidden = false;
    }

    campo.addEventListener("input", buscar);

    resultados.addEventListener("click", function (evento) {
        if (evento.target.closest("a")) {
            campo.value = "";
            cerrar();
        }
    });

    campo.addEventListener("keydown", function (evento) {
        if (evento.key === "Escape") {
            campo.value = "";
            cerrar();
        }
    });

    document.addEventListener("click", function (evento) {
        if (!buscador.contains(evento.target)) {
            cerrar();
        }
    });

});
