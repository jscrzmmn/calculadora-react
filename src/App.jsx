import { useState } from 'react'
import './App.css'

function App() {
  const [display, setDisplay] = useState('0')
  const [operacion, setOperacion] = useState(null)
  const [valorAnterior, setValorAnterior] = useState(null)
  const [esperandoOperando, setEsperandoOperando] = useState(false)

  const ingresarNumero = (numero) => {
    if (esperandoOperando) {
      setDisplay(String(numero))
      setEsperandoOperando(false)
    } else {
      setDisplay(display === '0' ? String(numero) : display + numero)
    }
  }

  const ingresarDecimal = () => {
    if (esperandoOperando) {
      setDisplay('0.')
      setEsperandoOperando(false)
      return
    }
    if (!display.includes('.')) {
      setDisplay(display + '.')
    }
  }

  const limpiar = () => {
    setDisplay('0')
    setOperacion(null)
    setValorAnterior(null)
    setEsperandoOperando(false)
  }

  const realizarOperacion = (siguienteOperacion) => {
    const valorActual = parseFloat(display)

    if (valorAnterior === null) {
      setValorAnterior(valorActual)
    } else if (operacion) {
      const resultado = calcular(valorAnterior, valorActual, operacion)
      setDisplay(String(resultado))
      setValorAnterior(resultado)
    }

    setEsperandoOperando(true)
    setOperacion(siguienteOperacion)
  }

  const calcular = (anterior, actual, operacion) => {
    switch (operacion) {
      case '+': return anterior + actual
      case '-': return anterior - actual
      case '×': return anterior * actual
      case '÷': return actual !== 0 ? anterior / actual : 'Error'
      default: return actual
    }
  }

  const igual = () => {
    if (operacion === null || valorAnterior === null) return

    const valorActual = parseFloat(display)
    const resultado = calcular(valorAnterior, valorActual, operacion)

    setDisplay(String(resultado))
    setOperacion(null)
    setValorAnterior(null)
    setEsperandoOperando(true)
  }

  return (
    <div className="calculadora">
      <div className="display">{display}</div>
      
      <div className="botones">
        <button className="boton funcion" onClick={limpiar}>C</button>
        <button className="boton funcion" onClick={() => setDisplay(display.slice(0, -1) || '0')}>⌫</button>
        <button className="boton operador" onClick={() => realizarOperacion('÷')}>÷</button>
        <button className="boton operador" onClick={() => realizarOperacion('×')}>×</button>

        <button className="boton" onClick={() => ingresarNumero(7)}>7</button>
        <button className="boton" onClick={() => ingresarNumero(8)}>8</button>
        <button className="boton" onClick={() => ingresarNumero(9)}>9</button>
        <button className="boton operador" onClick={() => realizarOperacion('-')}>−</button>

        <button className="boton" onClick={() => ingresarNumero(4)}>4</button>
        <button className="boton" onClick={() => ingresarNumero(5)}>5</button>
        <button className="boton" onClick={() => ingresarNumero(6)}>6</button>
        <button className="boton operador" onClick={() => realizarOperacion('+')}>+</button>

        <button className="boton" onClick={() => ingresarNumero(1)}>1</button>
        <button className="boton" onClick={() => ingresarNumero(2)}>2</button>
        <button className="boton" onClick={() => ingresarNumero(3)}>3</button>
        <button className="boton igual" onClick={igual}>=</button>

        <button className="boton cero" onClick={() => ingresarNumero(0)}>0</button>
        <button className="boton" onClick={ingresarDecimal}>.</button>
      </div>
    </div>
  )
}

export default App