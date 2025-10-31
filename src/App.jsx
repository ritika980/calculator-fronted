import React, { useEffect, useState, useRef } from 'react'
import './App.css'
import { Parser } from 'expr-eval'
import api from './services/api'

const BUTTONS = [
  'C', '⌫', '(', ')',
  '7','8','9','/',
  '4','5','6','*',
  '1','2','3','-',
  '0','.','=','+',
]
function App() {
  const [expr, setExpr] = useState('')
  const [result, setResult] = useState('')
  const [history, setHistory] = useState([])
  const [saveHistory, setSaveHistory] = useState(true)
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('calc_theme') || 'light' } catch { return 'light' }
  })
  const inputRef = useRef(null)

  useEffect(() => { fetchHistory() }, [])

  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'Enter') evaluate()
      else if (e.key === 'Backspace') setExpr((s) => s.slice(0, -1))
      else if (/^[0-9.+\-*/()%]$/.test(e.key)) setExpr((s) => s + e.key)
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  async function fetchHistory() {
    try {
      console.log('Fetching history from API...')
      const res = await api.get('/history')
      console.log('History response:', res.data)
      setHistory(res.data || [])
    } catch (err) {
      console.error('Error fetching history:', err)
      setHistory([])
    }
  }

  function onButton(b) {
    if (b === 'C') { setExpr(''); setResult('') }
    else if (b === '⌫') setExpr((s) => s.slice(0, -1))
    else if (b === '=') evaluate()
    else setExpr((s) => s + b)
    inputRef.current?.focus()
  }

  function evaluate() {
    if (!expr) return
    try {
      const parsed = Parser.parse(expr)
      const val = parsed.evaluate()
      setResult(String(val))
      console.log('Save history is:', saveHistory)
      if (saveHistory) {
        console.log('Attempting to save calculation...')
        saveCalc(expr, String(val))
      } else {
        console.log('Save history is disabled')
      }
    } catch (err) {
      setResult('Error')
      console.error('Evaluation error:', err)
    }
  }

  async function saveCalc(expression, res) {
    try {
      console.log('Saving calculation:', expression, '=', res)
      const response = await api.post('/calculation', { expression, result: res })
      console.log('Save response:', response.data)
      setHistory((h) => [response.data, ...h])
    } catch (err) {
      console.error('Error saving calculation:', err)
    }
  }

  async function deleteItem(id) {
    try {
      await api.delete(`/history/${id}`)
      setHistory((h) => h.filter((x) => x._id !== id))
    } catch (err) {}
  }

  return (
    <div className={`app ${theme}`}>
      <header>
        <h1>Full-Stack Calculator</h1>
        <div className="controls">
          <label>
            <input type="checkbox" checked={saveHistory} onChange={e=>setSaveHistory(e.target.checked)} /> Save history
          </label>
          <button onClick={()=>setTheme(t=>{
            const next = t==='light' ? 'dark' : 'light'
            try { localStorage.setItem('calc_theme', next) } catch {}
            return next
          })}>{theme==='light' ? 'Dark' : 'Light'} mode</button>
        </div>
      </header>

      <main>
        <div className="calc">
          <div className="display">
            <input ref={inputRef} value={expr} onChange={e=>setExpr(e.target.value)} placeholder="0" />
            <div className="result">{result}</div>
          </div>
          <div className="buttons">
            {BUTTONS.map((b)=> (
              <button key={b} onClick={()=>onButton(b)} className={b==='='? 'equals':''}>{b}</button>
            ))}
          </div>
        </div>

        <aside className="history">
          <h2>History</h2>
          <div className="history-list">
            {history.length===0? <div className="empty">No history</div> : history.map(item=> (
              <div className="hist-item" key={item._id}>
                <div className="expr">{item.expression}</div>
                <div className="res">= {item.result}</div>
                <button className="del" onClick={()=>deleteItem(item._id)}>Delete</button>
              </div>
            ))}
          </div>
        </aside>
      </main>

      <footer>
        <small>Frontend demo — uses safe expression parser (expr-eval)</small>
      </footer>
    </div>
  )
}

export default App
