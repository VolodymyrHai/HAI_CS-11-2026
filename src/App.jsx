import { useEffect } from 'react';
import { useState } from 'react';
import './App.css';
import Header from "./components/Header/Header.jsx";
import TimerForm from "./components/TimerForm/TimerForm.jsx";
import TimerList from "./components/TimerList/TimerList.jsx";

function App() {

  const [isFormOpen, setFormOpen] = useState(false)
  const [timers, setTimers] = useState([])

  function openForm() {setFormOpen(true)}
  function closeForm() {setFormOpen(false)}
  function addTimer(newTimer) {
    setTimers (prev => [...prev, newTimer])
    closeForm()
  }

  function toggleTimer(id) {

    setTimers(prev => prev.map(timer => {

    if (timer.id === id && timer.remaining > 0) {

      return {
        ...timer,
        isRunning: !timer.isRunning
      }

    }

    return timer
    
    }))
  }

  function resetTimer(id) {
    setTimers(prev => prev.map(timer => {
      if (timer.id === id) {
        return {
          ...timer,
          remaining: timer.duration,
          isRunning: false
        }
      }

      return timer
    }))
  }

  function deleteTimer(id) {
    setTimers(prev => prev.filter(timer => (timer.id !== id)))
  }

  function editTimer(id, newTitle) {
    setTimers(prev => prev.map(timer => {
      if (timer.id === id) {
        return {
          ...timer,
          title: newTitle
        }
      }

      return timer

    }))
  }

  useEffect (() => {
      const interval = setInterval(() => {

        setTimers(prev => prev.map(timer => {

          if (timer.remaining > 0 && timer.isRunning === true) {
            return {
              ...timer,
              remaining: timer.remaining - 1,
              isRunning: (timer.remaining - 1) > 0
          }}

          return timer

  }))
  }, 1000)

      return () => {
        clearInterval(interval)
      }

    }, [])

  return (
    <>
      <Header onOpen = {openForm}/>
      {isFormOpen && <TimerForm onClose = {closeForm} onAdd = {addTimer} />}
      <TimerList timers = {timers} onToggle = {toggleTimer} onReset = {resetTimer} onDelete = {deleteTimer} onEdit={editTimer}/>
    </>
  )
}

export default App
