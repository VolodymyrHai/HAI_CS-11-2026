import './Timer.css';
import ProgressBar from '../ProgressBar/ProgressBar.jsx';
import { useState } from 'react';

function Timer ({timer, onToggle, onReset, onDelete, onEdit}) {

    const [isEditing, setIsEditing] = useState(false)
    const [newTitle, setNewTitle] = useState(timer.title)

    function formatTime (totalSeconds) {

        const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, '0')
        const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0')
        const seconds = String(totalSeconds % 60).padStart(2, '0')

        const time = `${hours}:${minutes}:${seconds}`

        return time
    }

    function startEditing() {
        setNewTitle(timer.title)
        setIsEditing(true)
    }

    function saveEditing() {

        if (newTitle.trim() === '') {
            alert("Enter a title")
            return
        }

        onEdit(timer.id, newTitle.trim())
        setIsEditing(false)
    }

    function cancelEditing() {
        setNewTitle(timer.title)
        setIsEditing(false)
    }

    return (
        <div className='timer_card'>

            <div className='timer_top'>

                <div className='timer_time'>
                    {formatTime(timer.remaining)}
                </div>

                <div className='timer_buttons'>

                    <button
                        className='toggle_button'
                        onClick={() => onToggle(timer.id)}
                        disabled={timer.remaining === 0}
                    >
                        {timer.isRunning ? "Pause" : "Resume"}
                    </button>

                    <button
                        className='reset_button'
                        onClick={() => onReset(timer.id)}
                    >
                        Reset
                    </button>

                    <button
                        className='delete_button'
                        onClick={() => onDelete(timer.id)}
                    >
                        Delete
                    </button>

                </div>

            </div>

            <div className='timer_title'>

                {isEditing ? (

                    <div className='editing_section'>

                        <input
                            className='edit_input'
                            type='text'
                            placeholder='New title'
                            value={newTitle}
                            onChange={(event) => setNewTitle(event.target.value)}
                        />

                        <button
                            className='save_button'
                            onClick={saveEditing}
                        >
                            Save
                        </button>

                        <button
                            className='cancel_button'
                            onClick={cancelEditing}
                        >
                            Cancel
                        </button>

                    </div>

                ) : (

                    <div className='title_section'>

                        {timer.title}

                        <span className='general_duration'>
                            ({formatTime(timer.duration)})
                        </span>

                        <button
                            className='edit_button'
                            onClick={startEditing}
                        >
                            Edit
                        </button>

                    </div>

                )}

            </div>

            <ProgressBar
                duration={timer.duration}
                remaining={timer.remaining}
            />

        </div>
    )
}

export default Timer