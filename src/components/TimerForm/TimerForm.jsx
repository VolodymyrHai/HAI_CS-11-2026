import './TimerForm.css'
import {useState} from 'react'

function TimerForm ({onClose, onAdd}) {

    const hours = Array.from({length: 24}, (_, i) => i)
    const minutes = Array.from ({length: 60}, (_, i) => i)
    const seconds = Array.from ({length: 60}, (_, i) => i)

    const [selectedHours, setSelectedHours] = useState(0)
    const[selectedMinutes, setSelectedMinutes] = useState(0)
    const [selectedSeconds, setSelectedSeconds] = useState(0)
    const [title, setTitle] = useState('')

    function handleStart () {
        const totalSeconds = selectedHours * 3600 + selectedMinutes * 60 + selectedSeconds
        
        if (totalSeconds === 0) {
            alert("Choose the duration of the timer")
            return
        }
        else if (title.trim() === '') {
            alert("Add title to your timer")
            return
        }
        
        const newTimer = {
            "id" : crypto.randomUUID(),
            "title" : title.trim(),
            "duration" : totalSeconds,
            "remaining" : totalSeconds,
            "isRunning" : true
        }

        onAdd(newTimer)
}

    return (
        <div>
            <div className='top_section'>
                <div className='menu_heading'>
                    Add Timer
                </div>
                <button className='cross_button' onClick={onClose}>
                    X
                </button>
            </div>

            <div className='input_section'>
                <div className='time_block'>
                    <label htmlFor='hours'>Hours</label>
                    <div className='time_selector'>
                        <button onClick={() => setSelectedHours (prev => prev === 0 ? 23 : prev - 1)}>
                            ‹
                        </button>
                        <select id='hours' className='time_select' value={selectedHours} onChange={(event) => setSelectedHours(Number(event.target.value))}>
                            {hours.map(hour => <option key={hour} value={hour}>{String(hour).padStart(2, '0')}</option>)}
                        </select>
                        <button onClick={() => setSelectedHours (prev => prev === 23 ? 0 : prev + 1)}>
                            ›
                        </button>
                    </div>
                </div>

                <div className='time_block'>
                    <label htmlFor='minutes'>Minutes</label>
                    <div className='time_selector'>
                        <button onClick={() => setSelectedMinutes (prev => prev === 0 ? 59 : prev -1)}>
                            ‹
                        </button>
                        <select id='minutes' className='time_select' value={selectedMinutes} onChange={(event) => setSelectedMinutes(Number(event.target.value))}>
                            {minutes.map(minute => <option key={minute} value={minute}>{String(minute).padStart(2, '0')}</option>)}
                        </select>
                        <button onClick={() => setSelectedMinutes (prev => prev === 59 ? 0 : prev + 1)}>
                            ›
                        </button>
                    </div>
                </div>

                <div className='time_block'>
                    <label htmlFor='seconds'>Seconds</label>
                    <div className='time_selector'>
                        <button onClick={() => setSelectedSeconds (prev => prev === 0 ? 59 : prev - 1)}>
                            ‹
                        </button>
                        <select id='seconds' className='time_select' value={selectedSeconds} onChange={(event) => setSelectedSeconds(Number(event.target.value))}>
                            {seconds.map(second => <option key={second} value={second}>{String(second).padStart(2, '0')}</option>)}
                        </select>
                        <button onClick={() => setSelectedSeconds (prev => prev === 59 ? 0 : prev + 1)}>
                            ›
                        </button>
                    </div>
                </div>

                <div className='title_for_the_timer'>
                    <div>
                        Title
                    </div>
                    <input type='text' placeholder='Enter timer title' value={title} onChange={(event) => setTitle(String(event.target.value))}/>
                </div>
            </div>

            <div className='buttons'>
                <button className='button_cancel' onClick={onClose}>
                    Cancel
                </button>
                <button className='button_start' onClick={handleStart}>
                    Start
                </button>
            </div>
        </div>
    )
}

export default TimerForm