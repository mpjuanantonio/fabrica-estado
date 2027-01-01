# language: es
Característica: Estado de un proyecto desplegado

  Escenario: está desplegada la última versión
    Dado un proyecto con la versión "1.2.0" desplegada
    Y cuya última versión es "1.2.0"
    Cuando pido su estado
    Entonces el estado es "al día"

  Escenario: hay una versión más nueva sin desplegar
    Dado un proyecto con la versión "1.1.0" desplegada
    Y cuya última versión es "1.2.0"
    Cuando pido su estado
    Entonces el estado es "atrasado"

  Escenario: nunca se ha desplegado
    Dado un proyecto sin ninguna versión desplegada
    Y cuya última versión es "1.2.0"
    Cuando pido su estado
    Entonces el estado es "sin desplegar"
